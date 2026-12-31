"""yt-dlp support: detection, formats, progress, updater, missing ffmpeg."""
from __future__ import annotations

import json
import sys
import types
from pathlib import Path

import pytest

MODULE_DIR = Path(__file__).resolve().parents[1]


def _load():
    name = "dm_ytdlp_under_test"
    if name in sys.modules:
        return sys.modules[name]
    pkg = types.ModuleType(name)
    pkg.__path__ = [str(MODULE_DIR / "backend")]
    sys.modules[name] = pkg
    import importlib.util

    for child in ("aria2_engine", "google_oauth", "filenames", "ytdlp_tool", "logic"):
        full = f"{name}.{child}"
        path = MODULE_DIR / "backend" / f"{child}.py"
        spec = importlib.util.spec_from_file_location(full, path)
        mod = importlib.util.module_from_spec(spec)
        sys.modules[full] = mod
        source = path.read_text(encoding="utf-8")
        if child == "logic":
            head, sep, tail = source.rpartition("\nensure_worker()")
            assert sep
            source = head + tail
        exec(compile(source, str(path), "exec"), mod.__dict__)
    return pkg


@pytest.fixture
def mods(tmp_path, monkeypatch):
    pkg = _load()
    logic = sys.modules[pkg.__name__ + ".logic"]
    tool = sys.modules[pkg.__name__ + ".ytdlp_tool"]
    cfg = tmp_path / "cfg"
    dest = tmp_path / "dest"
    dest.mkdir()
    monkeypatch.setattr(logic, "CONFIG_DIR", cfg)
    monkeypatch.setattr(logic, "DB_PATH", cfg / "db.sqlite")
    monkeypatch.setattr(logic, "ensure_worker", lambda: None)
    monkeypatch.setattr(
        logic,
        "get_settings",
        lambda *a, **k: {"destination_folder": str(dest), "temp_folder": str(tmp_path / "tmp")},
    )
    logic._init_db()
    return types.SimpleNamespace(logic=logic, tool=tool, cfg=cfg, dest=dest, tmp=tmp_path)


@pytest.mark.parametrize(
    "url, media",
    [
        ("https://www.youtube.com/watch?v=GJVwbyAY4Sk", True),
        ("https://youtu.be/GJVwbyAY4Sk", True),
        ("https://www.youtube.com/shorts/GJVwbyAY4Sk", True),
        ("https://music.youtube.com/watch?v=GJVwbyAY4Sk", True),
        ("https://m.youtube.com/watch?v=GJVwbyAY4Sk", True),
        ("https://example.com/video.mp4", False),
        ("https://fox.com/watch", False),
        ("ftp://youtube.com/watch?v=abc", False),
    ],
)
def test_media_url_detection(mods, url, media):
    assert mods.tool.is_media_url(url) is media
    if media:
        assert mods.logic.detect_url(url)["source_type"] == "yt_dlp"
    elif url.startswith("http"):
        assert mods.logic.detect_url(url)["source_type"] == "direct"


def test_rejects_non_http(mods):
    with pytest.raises(ValueError):
        mods.tool.validate_http_url("file:///etc/passwd")
    with pytest.raises(ValueError):
        mods.tool.validate_http_url("https://user:pass@youtube.com/watch?v=abc")


def test_format_selection_mapping(mods):
    merged = mods.tool.format_selector("video", "720", True)
    assert "height<=720" in merged
    assert "bv*" in merged
    assert "ext=mp4" in merged
    progressive = mods.tool.format_selector("video", "360", False)
    assert progressive.startswith("b[height<=360]")
    assert "+ba" not in progressive
    assert mods.tool.format_selector("audio", "best", True) == "bestaudio/best"
    assert mods.tool.normalize_media_options("audio", None, "320")["audio_bitrate"] == "320"
    with pytest.raises(ValueError):
        mods.tool.normalize_media_options("video", "144", None)
    with pytest.raises(ValueError):
        mods.tool.normalize_media_options("video", "best", None) and mods.tool.normalize_media_options("other", None, None)


def test_available_qualities(mods):
    assert mods.tool.available_qualities([360, 720, 1080]) == ["best", "1080", "720", "480", "360"]
    assert mods.tool.available_qualities([240, 360]) == ["best", "360"]
    assert "1080" not in mods.tool.available_qualities([720])


def test_progress_parsing(mods):
    line = "COPANEL|downloading|512|1024|NA|256|8"
    parsed = mods.tool.parse_progress_line(line)
    assert parsed["downloaded_bytes"] == 512
    assert parsed["total_bytes"] == 1024
    assert parsed["download_speed"] == 256
    assert parsed["eta"] == 8
    assert parsed["progress"] == 50.0
    assert mods.tool.parse_progress_line("[download] 10%") is None
    done = mods.tool.parse_progress_line("COPANEL|finished|1024|1024|NA|0|0")
    assert done["progress"] == 100.0


def test_download_command_is_argument_list(mods, tmp_path):
    cmd = mods.tool.download_command(
        Path("/opt/yt-dlp"),
        "https://www.youtube.com/watch?v=GJVwbyAY4Sk",
        tmp_path,
        "video",
        "720",
        "192",
        True,
    )
    assert cmd[0] == "/opt/yt-dlp"
    assert "--" in cmd
    assert cmd[-2] == "--"
    assert cmd[-1].startswith("https://")
    assert "--no-playlist" in cmd
    assert "-f" in cmd
    assert all(isinstance(x, str) for x in cmd)
    audio = mods.tool.download_command(
        Path("/opt/yt-dlp"),
        "https://youtu.be/GJVwbyAY4Sk",
        tmp_path,
        "audio",
        "best",
        "128",
        True,
    )
    assert "-x" in audio and "mp3" in audio and "128K" in audio
    with pytest.raises(RuntimeError):
        mods.tool.download_command(Path("/opt/yt-dlp"), "https://youtu.be/x", tmp_path, "audio", "best", "192", False)


def test_updater_verifies_checksum(mods, monkeypatch):
    tool = mods.tool
    payload = b"#!/bin/sh\necho 2026.01.01\n"
    import hashlib

    digest = hashlib.sha256(payload).hexdigest()

    def fake_get(url, timeout=60):
        if url.endswith("SHA2-256SUMS"):
            return f"{digest}  {tool.asset_name()}\n".encode()
        return payload

    monkeypatch.setattr(tool, "_http_get", fake_get)
    monkeypatch.setattr(tool, "installed_version", lambda cfg: "2026.01.01" if tool.binary_path(cfg).exists() else "")
    version = tool.install_binary(mods.cfg)
    assert version == "2026.01.01"
    assert tool.binary_path(mods.cfg).is_file()

    def bad_get(url, timeout=60):
        if url.endswith("SHA2-256SUMS"):
            return f"{'0'*64}  {tool.asset_name()}\n".encode()
        return payload

    monkeypatch.setattr(tool, "_http_get", bad_get)
    with pytest.raises(RuntimeError, match="checksum"):
        tool.install_binary(mods.cfg)


def test_update_runs_in_background(mods, monkeypatch):
    tool = mods.tool
    monkeypatch.setattr(tool, "install_binary", lambda cfg: "2026.12.12")
    monkeypatch.setattr(tool, "latest_version", lambda: "2026.12.12")
    monkeypatch.setattr(tool, "installed_version", lambda cfg: "2026.12.12")
    state = tool.start_update(mods.cfg)
    assert state["running"] in (True, False)
    import time

    for _ in range(50):
        if not tool._update_state["running"]:
            break
        time.sleep(0.05)
    assert tool._update_state["ok"] is True
    assert "2026.12.12" in tool._update_state["message"]


def test_missing_ffmpeg_blocks_mp3(mods, monkeypatch):
    logic = mods.logic
    monkeypatch.setattr(mods.tool, "ensure_binary", lambda cfg: Path("/bin/true"))
    monkeypatch.setattr(mods.tool, "ffmpeg_path", lambda: "")
    task = logic.create_task(
        {
            "url": "https://www.youtube.com/watch?v=GJVwbyAY4Sk",
            "media_mode": "audio",
            "audio_bitrate": "192",
            "destination": str(mods.dest),
        }
    )
    logic._run_download(task["id"])
    result = logic.get_task(task["id"])
    assert result["status"] == "error"
    assert "ffmpeg" in (result["error_message"] or "")


def test_probe_uses_json_and_hides_formats(mods, monkeypatch):
    tool = mods.tool
    monkeypatch.setattr(tool, "ensure_binary", lambda cfg: Path("/usr/bin/yt-dlp"))
    info = {
        "title": "Big Buck Bunny",
        "duration": 33,
        "thumbnail": "https://i.ytimg.com/vi/x/hqdefault.jpg",
        "formats": [{"height": 360}, {"height": 720}],
        "extractor": "youtube",
    }

    class Proc:
        returncode = 0
        stdout = json.dumps(info)
        stderr = ""

    def fake_run(cmd, **kwargs):
        assert cmd[1] == "-J"
        assert "--no-playlist" in cmd
        assert cmd[-2] == "--"
        return Proc()

    monkeypatch.setattr(tool.subprocess, "run", fake_run)
    result = tool.probe(mods.cfg, "https://www.youtube.com/watch?v=GJVwbyAY4Sk")
    assert result["title"] == "Big Buck Bunny"
    assert result["duration"] == 33
    assert "720" in result["qualities"]
    assert "formats" not in result
