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


_version_cache: Dict[str, Any] = {"key": None, "version": ""}


def installed_version(config_dir: Path) -> str:
    path = binary_path(config_dir)
    if not path.is_file() or not os.access(path, os.X_OK):
        return ""
    try:
        st = path.stat()
        key = (str(path), st.st_mtime_ns, st.st_size)
    except OSError:
        key = None
    if key is not None and _version_cache.get("key") == key and _version_cache.get("version"):
        return str(_version_cache["version"])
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
    version = line[0].strip() if line else ""
    if version and key is not None:
        _version_cache["key"] = key
        _version_cache["version"] = version
    return version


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
        **cookies_status(config_dir),
        **js_runtime_status(),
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


def probe(config_dir: Path, url: str, user_key: str = "") -> Dict[str, Any]:
    clean = validate_http_url(url)
    key = _cache_key(config_dir, clean)
    cached = _cache_get(key)
    if cached is not None:
        return cached
    lock = _user_lock(user_key or "shared")
    with lock:
        key = _cache_key(config_dir, clean)
        cached = _cache_get(key)
        if cached is not None:
            return cached
        result = _probe_uncached(config_dir, clean)
        _cache_put(key, result)
        return result


def _probe_uncached(config_dir: Path, clean: str) -> Dict[str, Any]:
    binary = ensure_binary(config_dir)
    cmd = [
        str(binary),
        "-J",
        "--no-playlist",
        "--no-progress",
    ]
    if shutil.which("deno"):
        cmd.extend(["--js-runtimes", "deno"])
    cookie_args, work = _cookie_args(config_dir)
    cmd.extend(cookie_args)
    cmd.extend(["--", clean])
    try:
        proc = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=PROBE_TIMEOUT,
            preexec_fn=_low_priority if os.name == "posix" else None,
        )
    except subprocess.TimeoutExpired as exc:
        _finish_cookie_copy(config_dir, work)
        raise ProbeError("timeout", _ERROR_MESSAGES["timeout"], "probe timed out") from exc
    _finish_cookie_copy(config_dir, work)
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "Could not read this link").strip()
        mapped = classify_ytdlp_error(err)
        raise ProbeError(mapped["reason"], mapped["message"], mapped["detail"])
    try:
        info = json.loads(proc.stdout)
    except json.JSONDecodeError as exc:
        raise ProbeError("unknown", "yt-dlp returned invalid metadata", "") from exc
    if info.get("_type") == "playlist":
        entries = [e for e in (info.get("entries") or []) if isinstance(e, dict)]
        if not entries:
            raise ProbeError("unavailable", "This playlist has no downloadable video", "")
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
    if shutil.which("deno"):
        cmd.extend(["--js-runtimes", "deno"])
    cmd.extend(["--", clean])
    return cmd

class ProbeError(RuntimeError):
    def __init__(self, reason: str, message: str, detail: str = ""):
        super().__init__(message)
        self.reason = reason
        self.message = message
        self.detail = detail


_ERROR_MESSAGES = {
    "bot_check": "YouTube is asking to confirm you are not a bot. Add YouTube cookies in Download Manager settings, then try again.",
    "private": "This video is private.",
    "unavailable": "This video is unavailable.",
    "age": "This video is age-restricted. Add cookies from an account that can watch it.",
    "geo": "This video is not available in the server's country.",
    "network": "The server could not reach the video site. Check the network and try again.",
    "unsupported": "This link is not supported.",
    "timeout": "Reading this link took too long and was stopped.",
    "cookies": "The saved cookies file was rejected. Export a fresh cookies.txt and save it again.",
    "unknown": "Could not read this link.",
}


def classify_ytdlp_error(text: str) -> Dict[str, str]:
    raw = (text or "").strip()
    low = raw.lower()
    reason = "unknown"
    if "age" in low and ("confirm" in low or "restrict" in low or "inappropriate" in low):
        reason = "age"
    elif "not a bot" in low or "sign in to confirm" in low or "cookies-from-browser" in low:
        reason = "bot_check"
    elif "private video" in low or "this video is private" in low:
        reason = "private"
    elif "not available in your country" in low or "available in your country" in low or ("geo" in low and "restrict" in low) or "blocked in your country" in low:
        reason = "geo"
    elif "video unavailable" in low or "has been removed" in low or "does not exist" in low or "unavailable" in low:
        reason = "unavailable"
    elif "unsupported url" in low:
        reason = "unsupported"
    elif "timed out" in low or "timeout" in low or "temporary failure" in low or "network is unreachable" in low or "failed to resolve" in low or "connection" in low:
        reason = "network"
    elif "cookie" in low and ("invalid" in low or "does not look like" in low or "netscape" in low or "rejected" in low):
        reason = "cookies"
    detail = raw[:800]
    return {"reason": reason, "message": _ERROR_MESSAGES[reason], "detail": detail}


def _linux() -> bool:
    return os.name == "posix" and platform.system() == "Linux"


def _low_priority() -> None:
    try:
        os.nice(10)
    except OSError:
        pass
    if not _linux():
        return
    try:
        import ctypes
        libc = ctypes.CDLL(None, use_errno=True)
        libc.syscall(251, 1, 0, 3 << 13)
    except Exception:
        pass


def cookies_path(config_dir: Path) -> Path:
    return Path(config_dir) / "cookies.txt"


def validate_cookies_text(text: str) -> str:
    if not isinstance(text, str):
        raise ValueError("Cookies file is empty")
    raw = text.replace("\r\n", "\n").replace("\r", "\n")
    if len(raw.encode("utf-8")) > 2_000_000:
        raise ValueError("Cookies file is too large")
    if "\x00" in raw:
        raise ValueError("Cookies file is not text")
    cookie_lines = 0
    for line in raw.split("\n"):
        stripped = line.strip()
        if not stripped:
            continue
        if stripped.startswith("#") and not stripped.startswith("#HttpOnly_"):
            continue
        body = line[len("#HttpOnly_"):] if line.startswith("#HttpOnly_") else line
        parts = body.split("\t")
        if len(parts) < 7:
            raise ValueError("Cookies file is not in Netscape cookies.txt format")
        if parts[1].upper() not in ("TRUE", "FALSE") or parts[3].upper() not in ("TRUE", "FALSE"):
            raise ValueError("Cookies file is not in Netscape cookies.txt format")
        cookie_lines += 1
    if cookie_lines == 0:
        raise ValueError("Cookies file has no cookie entries")
    if not raw.endswith("\n"):
        raw += "\n"
    return raw


def save_cookies(config_dir: Path, text: str) -> Dict[str, Any]:
    clean = validate_cookies_text(text)
    path = cookies_path(config_dir)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(f".cookies.{os.getpid()}.tmp")
    fd = os.open(str(tmp), os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(clean)
        os.chmod(tmp, 0o600)
        tmp.replace(path)
        os.chmod(path, 0o600)
    finally:
        if tmp.exists():
            tmp.unlink(missing_ok=True)
    with _probe_cache_lock:
        _probe_cache.clear()
    return cookies_status(config_dir)


def remove_cookies(config_dir: Path) -> Dict[str, Any]:
    path = cookies_path(config_dir)
    if path.exists():
        path.unlink()
    with _probe_cache_lock:
        _probe_cache.clear()
    return cookies_status(config_dir)


def cookies_status(config_dir: Path) -> Dict[str, Any]:
    path = cookies_path(config_dir)
    if not path.is_file():
        return {"cookies_set": False, "cookies_updated_at": None}
    try:
        mtime = path.stat().st_mtime
    except OSError:
        return {"cookies_set": False, "cookies_updated_at": None}
    return {"cookies_set": True, "cookies_updated_at": mtime}


def _cookie_args(config_dir: Path) -> tuple:
    import tempfile
    src = cookies_path(config_dir)
    if not src.is_file():
        return [], None
    work_dir = Path(config_dir) / "cookies-work"
    work_dir.mkdir(parents=True, exist_ok=True)
    try:
        os.chmod(work_dir, 0o700)
    except OSError:
        pass
    fd, name = tempfile.mkstemp(prefix="cookies-", suffix=".txt", dir=str(work_dir))
    os.close(fd)
    work = Path(name)
    shutil.copyfile(src, work)
    os.chmod(work, 0o600)
    return ["--cookies", str(work)], work


def _finish_cookie_copy(config_dir: Path, work: Optional[Path]) -> None:
    if work is None:
        return
    try:
        if work.is_file() and work.stat().st_size > 0:
            try:
                validate_cookies_text(work.read_text(encoding="utf-8", errors="replace"))
            except ValueError:
                return
            src = cookies_path(config_dir)
            if src.is_file():
                tmp = src.with_name(f".cookies.{os.getpid()}.rewrite")
                shutil.copyfile(work, tmp)
                os.chmod(tmp, 0o600)
                tmp.replace(src)
                os.chmod(src, 0o600)
    finally:
        try:
            work.unlink(missing_ok=True)
        except OSError:
            pass


def js_runtime_status() -> Dict[str, Any]:
    deno = shutil.which("deno") or ""
    node = shutil.which("node") or ""
    return {
        "js_runtime": "deno" if deno else ("node" if node else ""),
        "js_runtime_available": bool(deno or node),
        "deno_available": bool(deno),
        "node_available": bool(node),
        "js_runtime_used": "deno" if deno else "",
    }


_probe_cache: Dict[str, Any] = {}
_probe_cache_lock = threading.Lock()
_probe_user_locks: Dict[str, threading.Lock] = {}
_probe_user_guard = threading.Lock()
PROBE_CACHE_TTL = 300
PROBE_TIMEOUT = 60


def _user_lock(user_key: str) -> threading.Lock:
    with _probe_user_guard:
        lock = _probe_user_locks.get(user_key)
        if lock is None:
            lock = threading.Lock()
            _probe_user_locks[user_key] = lock
        return lock


def _cache_key(config_dir: Path, url: str) -> str:
    cookie = cookies_path(config_dir)
    stamp = ""
    if cookie.is_file():
        try:
            stamp = str(cookie.stat().st_mtime_ns)
        except OSError:
            stamp = "1"
    return url + "|" + stamp


def _cache_get(key: str) -> Optional[Dict[str, Any]]:
    with _probe_cache_lock:
        item = _probe_cache.get(key)
        if not item:
            return None
        if time.time() - item["at"] > PROBE_CACHE_TTL:
            _probe_cache.pop(key, None)
            return None
        return dict(item["value"])


def _cache_put(key: str, value: Dict[str, Any]) -> None:
    with _probe_cache_lock:
        _probe_cache[key] = {"at": time.time(), "value": dict(value)}
        if len(_probe_cache) > 64:
            oldest = sorted(_probe_cache.items(), key=lambda kv: kv[1]["at"])[:16]
            for old_key, _ in oldest:
                _probe_cache.pop(old_key, None)
