"""Managed yt-dlp binary, media probing, and download option mapping."""
from __future__ import annotations

import hashlib
import json
import os
import platform
import re
import shutil
import subprocess
import threading
import time
from pathlib import Path
from typing import Any, Dict, List, Optional
from urllib.parse import urlparse
from urllib.request import Request, urlopen

RELEASE_BASE = "https://github.com/yt-dlp/yt-dlp/releases/latest/download"
LATEST_API = "https://api.github.com/repos/yt-dlp/yt-dlp/releases/latest"
USER_AGENT = "CoPanel-Download-Manager"

VIDEO_QUALITIES = ("best", "1080", "720", "480", "360")
AUDIO_BITRATES = ("128", "192", "320")
QUALITY_HEIGHTS = (1080, 720, 480, 360)

_YOUTUBE_HOSTS = {
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "music.youtube.com",
    "youtu.be",
    "www.youtu.be",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
}
_MEDIA_HOSTS = _YOUTUBE_HOSTS | {
    "tiktok.com",
    "www.tiktok.com",
    "vm.tiktok.com",
    "facebook.com",
    "www.facebook.com",
    "m.facebook.com",
    "fb.watch",
    "twitter.com",
    "www.twitter.com",
    "mobile.twitter.com",
    "x.com",
    "www.x.com",
    "instagram.com",
    "www.instagram.com",
}

_install_lock = threading.Lock()
_update_lock = threading.Lock()
_update_state: Dict[str, Any] = {
    "running": False,
    "ok": None,
    "message": "",
    "installed_version": "",
    "latest_version": "",
    "finished_at": None,
}
_ffmpeg_lock = threading.Lock()
_ffmpeg_state: Dict[str, Any] = {
    "running": False,
    "ok": None,
    "message": "",
    "finished_at": None,
}


def bin_dir(config_dir: Path) -> Path:
    return Path(config_dir) / "bin"


def binary_path(config_dir: Path) -> Path:
    return bin_dir(config_dir) / "yt-dlp"


def asset_name() -> str:
    machine = platform.machine().lower()
    if machine in ("x86_64", "amd64"):
        return "yt-dlp_linux"
    if machine in ("aarch64", "arm64"):
        return "yt-dlp_linux_aarch64"
    if machine in ("armv7l", "armv7", "armhf"):
        return "yt-dlp_linux_armv7l"
    raise RuntimeError(f"Unsupported CPU architecture for the yt-dlp standalone binary: {machine}")


def validate_http_url(url: str) -> str:
    raw = (url or "").strip()
    if not raw or len(raw) > 2048 or any(ord(ch) < 32 for ch in raw):
        raise ValueError("URL is required")
    parsed = urlparse(raw)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        raise ValueError("Only http and https URLs are supported")
    if parsed.username or parsed.password:
        raise ValueError("URLs with embedded credentials are not supported")
    return raw


def is_media_url(url: str) -> bool:
    try:
        parsed = urlparse((url or "").strip())
    except ValueError:
        return False
    if parsed.scheme not in ("http", "https"):
        return False
    host = (parsed.hostname or "").lower().rstrip(".")
    return host in _MEDIA_HOSTS


def is_youtube_url(url: str) -> bool:
    try:
        host = (urlparse((url or "").strip()).hostname or "").lower().rstrip(".")
    except ValueError:
        return False
    return host in _YOUTUBE_HOSTS


def _http_get(url: str, timeout: int = 60, accept: str = "*/*") -> bytes:
    req = Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept})
    with urlopen(req, timeout=timeout) as resp:
        return resp.read()


def _parse_sums(text: str, asset: str) -> str:
    for line in text.splitlines():
        parts = line.strip().split()
        if len(parts) >= 2 and parts[-1].lstrip("*") == asset and re.fullmatch(r"[0-9a-fA-F]{64}", parts[0]):
            return parts[0].lower()
    raise RuntimeError(f"Checksum for {asset} was not published")


def installed_version(config_dir: Path) -> str:
    path = binary_path(config_dir)
    if not path.is_file() or not os.access(path, os.X_OK):
        return ""
    try:
        proc = subprocess.run(
            [str(path), "--version"],
            capture_output=True,
            text=True,
            timeout=20,
        )
    except (OSError, subprocess.TimeoutExpired):
        return ""
    if proc.returncode != 0:
        return ""
    line = (proc.stdout or "").strip().splitlines()
    return line[0].strip() if line else ""


def latest_version() -> str:
    try:
        raw = _http_get(LATEST_API, timeout=20, accept="application/vnd.github+json")
        data = json.loads(raw.decode("utf-8"))
        tag = str(data.get("tag_name") or "").strip()
        return tag.lstrip("v")
    except Exception:
        return ""


def install_binary(config_dir: Path) -> str:
    """Download the official standalone yt-dlp binary into the module data dir."""
    asset = asset_name()
    dest_dir = bin_dir(config_dir)
    dest_dir.mkdir(parents=True, exist_ok=True)
    sums = _http_get(f"{RELEASE_BASE}/SHA2-256SUMS", timeout=60).decode("utf-8", errors="replace")
    expected = _parse_sums(sums, asset)
    blob = _http_get(f"{RELEASE_BASE}/{asset}", timeout=180)
    digest = hashlib.sha256(blob).hexdigest()
    if digest != expected:
        raise RuntimeError("Downloaded yt-dlp did not match the published checksum")
    tmp = dest_dir / f".yt-dlp.{os.getpid()}.tmp"
    try:
        tmp.write_bytes(blob)
        tmp.chmod(0o755)
        tmp.replace(binary_path(config_dir))
    finally:
        if tmp.exists():
            tmp.unlink(missing_ok=True)
    version = installed_version(config_dir)
    if not version:
        raise RuntimeError("yt-dlp was downloaded but did not run")
    return version


def ensure_binary(config_dir: Path) -> Path:
    path = binary_path(config_dir)
    if path.is_file() and os.access(path, os.X_OK) and installed_version(config_dir):
        return path
    with _install_lock:
        if path.is_file() and os.access(path, os.X_OK) and installed_version(config_dir):
            return path
        install_binary(config_dir)
    return binary_path(config_dir)


def ffmpeg_path() -> str:
    return shutil.which("ffmpeg") or ""


def package_manager() -> str:
    if shutil.which("apt-get"):
        return "apt"
    if shutil.which("dnf"):
        return "dnf"
    if shutil.which("yum"):
        return "yum"
    return ""


def status(config_dir: Path, check_latest: bool = True) -> Dict[str, Any]:
    installed = installed_version(config_dir)
    latest = latest_version() if check_latest else ""
    ff = ffmpeg_path()
    with _update_lock:
        update = dict(_update_state)
    with _ffmpeg_lock:
        ffmpeg_job = dict(_ffmpeg_state)
    return {
        "installed": bool(installed),
        "installed_version": installed,
        "latest_version": latest,
        "update_available": bool(installed and latest and installed != latest),
        "binary_path": str(binary_path(config_dir)),
        "ffmpeg_available": bool(ff),
        "ffmpeg_path": ff,
        "package_manager": package_manager(),
        "update": update,
        "ffmpeg_install": ffmpeg_job,
    }


def _set_update(**fields: Any) -> None:
    with _update_lock:
        _update_state.update(fields)


def start_update(config_dir: Path) -> Dict[str, Any]:
    with _update_lock:
        if _update_state.get("running"):
            return dict(_update_state)
        _update_state.update({"running": True, "ok": None, "message": "Updating yt-dlp…", "finished_at": None})

    def run() -> None:
        try:
            version = install_binary(config_dir)
            latest = latest_version()
            _set_update(
                running=False,
                ok=True,
                message=f"yt-dlp {version} is installed",
                installed_version=version,
                latest_version=latest,
                finished_at=time.time(),
            )
        except Exception as exc:
            _set_update(
                running=False,
                ok=False,
                message=str(exc) or "yt-dlp update failed",
                installed_version=installed_version(config_dir),
                finished_at=time.time(),
            )

    threading.Thread(target=run, name="ytdlp-update", daemon=True).start()
    with _update_lock:
        return dict(_update_state)


def _set_ffmpeg(**fields: Any) -> None:
    with _ffmpeg_lock:
        _ffmpeg_state.update(fields)


def start_ffmpeg_install() -> Dict[str, Any]:
    if ffmpeg_path():
        return {"running": False, "ok": True, "message": "ffmpeg is already installed", "finished_at": time.time()}
    manager = package_manager()
    if not manager:
        raise RuntimeError("No supported package manager found (apt or dnf)")
    if hasattr(os, "geteuid") and os.geteuid() != 0:
        raise RuntimeError("Installing ffmpeg requires the panel to run as root")
    with _ffmpeg_lock:
        if _ffmpeg_state.get("running"):
            return dict(_ffmpeg_state)
        _ffmpeg_state.update({"running": True, "ok": None, "message": "Installing ffmpeg…", "finished_at": None})

    def run() -> None:
        try:
            if manager == "apt":
                env = os.environ.copy()
                env["DEBIAN_FRONTEND"] = "noninteractive"
                proc = subprocess.run(
                    ["apt-get", "install", "-y", "ffmpeg"],
                    capture_output=True,
                    text=True,
                    timeout=600,
                    env=env,
                )
                if proc.returncode != 0:
                    subprocess.run(
                        ["apt-get", "update"],
                        capture_output=True,
                        text=True,
                        timeout=300,
                        env=env,
                    )
                    proc = subprocess.run(
                        ["apt-get", "install", "-y", "ffmpeg"],
                        capture_output=True,
                        text=True,
                        timeout=600,
                        env=env,
                    )
            else:
                proc = subprocess.run(
                    [manager, "install", "-y", "ffmpeg"],
                    capture_output=True,
                    text=True,
                    timeout=600,
                )
            if proc.returncode != 0 or not ffmpeg_path():
                detail = (proc.stderr or proc.stdout or "ffmpeg install failed").strip().splitlines()
                raise RuntimeError(detail[-1] if detail else "ffmpeg install failed")
            _set_ffmpeg(running=False, ok=True, message="ffmpeg is installed", finished_at=time.time())
        except Exception as exc:
            _set_ffmpeg(running=False, ok=False, message=str(exc) or "ffmpeg install failed", finished_at=time.time())

    threading.Thread(target=run, name="ffmpeg-install", daemon=True).start()
    with _ffmpeg_lock:
        return dict(_ffmpeg_state)


def normalize_media_options(mode: Optional[str], quality: Optional[str], bitrate: Optional[str]) -> Dict[str, str]:
    media_mode = (mode or "video").strip().lower()
    if media_mode not in ("video", "audio"):
        raise ValueError("media_mode must be video or audio")
    if media_mode == "audio":
        br = str(bitrate or "192").strip()
        if br not in AUDIO_BITRATES:
            raise ValueError("audio_bitrate must be 128, 192 or 320")
        return {"media_mode": "audio", "media_quality": "best", "audio_bitrate": br}
    q = str(quality or "best").strip().lower().rstrip("p")
    if q not in VIDEO_QUALITIES:
        raise ValueError("media_quality must be best, 1080, 720, 480 or 360")
    return {"media_mode": "video", "media_quality": q, "audio_bitrate": "192"}


def format_selector(mode: str, quality: str, ffmpeg_ok: bool) -> str:
    if mode == "audio":
        return "bestaudio/best"
    height = "" if quality == "best" else f"[height<={int(quality)}]"
    if ffmpeg_ok:
        return (
            f"bv*{height}[ext=mp4]+ba[ext=m4a]/"
            f"bv*{height}+ba/"
            f"b{height}[ext=mp4]/"
            f"b{height}/b"
        )
    return f"b{height}[ext=mp4]/b{height}/bv*{height}[ext=mp4]/b"


def available_qualities(heights: List[int]) -> List[str]:
    usable = [h for h in heights if isinstance(h, int) and h > 0]
    if not usable:
        return ["best"]
    max_h = max(usable)
    choices = ["best"]
    for h in QUALITY_HEIGHTS:
        if max_h >= h or any(abs(x - h) <= 16 for x in usable):
            choices.append(str(h))
    # Keep a lower choice only when the video can actually provide it or a nearby stream.
    filtered = ["best"]
    for h in QUALITY_HEIGHTS:
        if str(h) in choices and (max_h >= h - 16):
            filtered.append(str(h))
    return filtered


def _safe_thumbnail(url: Any) -> str:
    if not isinstance(url, str):
        return ""
    try:
        parsed = urlparse(url)
    except ValueError:
        return ""
    if parsed.scheme != "https" or not parsed.hostname:
        return ""
    return url


def probe(config_dir: Path, url: str) -> Dict[str, Any]:
    clean = validate_http_url(url)
    binary = ensure_binary(config_dir)
    cmd = [
        str(binary),
        "-J",
        "--no-playlist",
        "--no-warnings",
        "--no-progress",
    ]
    runtime = shutil.which("deno") or shutil.which("node")
    if runtime:
        cmd.extend(["--js-runtimes", "deno" if shutil.which("deno") else "node"])
    cmd.extend(["--", clean])
    proc = subprocess.run(
        cmd,
        capture_output=True,
        text=True,
        timeout=120,
    )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "Could not read this link").strip()
        err = err.splitlines()[-1] if err else "Could not read this link"
        raise RuntimeError(err[:400])
    try:
        info = json.loads(proc.stdout)
    except json.JSONDecodeError as exc:
        raise RuntimeError("yt-dlp returned invalid metadata") from exc
    if info.get("_type") == "playlist":
        entries = [e for e in (info.get("entries") or []) if isinstance(e, dict)]
        if not entries:
            raise RuntimeError("This playlist has no downloadable video")
        info = entries[0]
    heights = sorted({int(f["height"]) for f in (info.get("formats") or []) if isinstance(f, dict) and f.get("height")})
    duration = info.get("duration")
    try:
        duration_s = int(duration) if duration is not None else None
    except (TypeError, ValueError):
        duration_s = None
    title = str(info.get("title") or "").strip() or "video"
    return {
        "title": title,
        "duration": duration_s,
        "thumbnail": _safe_thumbnail(info.get("thumbnail")),
        "heights": heights,
        "qualities": available_qualities(heights),
        "extractor": str(info.get("extractor") or ""),
        "webpage_url": str(info.get("webpage_url") or clean),
        "ffmpeg_available": bool(ffmpeg_path()),
        "is_youtube": is_youtube_url(clean),
    }


_PROGRESS_RE = re.compile(
    r"COPANEL\|(?P<status>[^|]*)\|(?P<downloaded>[^|]*)\|(?P<total>[^|]*)\|(?P<estimate>[^|]*)\|(?P<speed>[^|]*)\|(?P<eta>[^|]*)"
)


def _num(value: str) -> Optional[float]:
    value = (value or "").strip()
    if not value or value.upper() in ("NA", "NONE", "UNKNOWN"):
        return None
    try:
        return float(value)
    except ValueError:
        return None


def parse_progress_line(line: str) -> Optional[Dict[str, Any]]:
    m = _PROGRESS_RE.search(line or "")
    if not m:
        return None
    downloaded = _num(m.group("downloaded")) or 0
    total = _num(m.group("total"))
    if total is None:
        total = _num(m.group("estimate")) or 0
    speed = _num(m.group("speed")) or 0
    eta = _num(m.group("eta"))
    progress = (downloaded / total * 100) if total else 0.0
    status = (m.group("status") or "").strip()
    if status == "finished" and total:
        progress = 100.0
        downloaded = total
    return {
        "status": status,
        "downloaded_bytes": int(downloaded),
        "total_bytes": int(total or 0),
        "download_speed": int(speed),
        "eta": int(eta) if eta is not None else None,
        "progress": round(min(progress, 100.0), 1),
    }


PROGRESS_TEMPLATE = (
    "download:COPANEL|%(progress.status)s|%(progress.downloaded_bytes)s|"
    "%(progress.total_bytes)s|%(progress.total_bytes_estimate)s|"
    "%(progress.speed)s|%(progress.eta)s"
)


def download_command(
    binary: Path,
    url: str,
    staging: Path,
    mode: str,
    quality: str,
    bitrate: str,
    ffmpeg_ok: bool,
) -> List[str]:
    clean = validate_http_url(url)
    cmd = [
        str(binary),
        "--no-playlist",
        "--newline",
        "--no-colors",
        "--no-mtime",
        "--progress",
        "--progress-template",
        PROGRESS_TEMPLATE,
        "--paths",
        str(staging),
        "-o",
        "media.%(ext)s",
        "-f",
        format_selector(mode, quality, ffmpeg_ok),
    ]
    if mode == "audio":
        if not ffmpeg_ok:
            raise RuntimeError("ffmpeg is required to save MP3 audio")
        cmd.extend(["-x", "--audio-format", "mp3", "--audio-quality", f"{bitrate}K"])
    elif ffmpeg_ok:
        cmd.extend(["--merge-output-format", "mp4"])
    runtime = shutil.which("deno") or shutil.which("node")
    if runtime:
        cmd.extend(["--js-runtimes", "deno" if shutil.which("deno") else "node"])
    cmd.extend(["--", clean])
    return cmd
