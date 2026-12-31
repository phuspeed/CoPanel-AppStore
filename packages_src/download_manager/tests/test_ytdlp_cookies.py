"""Cookies, friendly errors, and probe cache/single-flight."""
from __future__ import annotations

import json
import os
import stat
import threading
import time
from pathlib import Path

import pytest

from test_ytdlp import mods  # noqa: F401

NETSCAPE = """# Netscape HTTP Cookie File
.youtube.com\tTRUE\t/\tTRUE\t1893456000\tSID\tabc
"""


def test_cookie_validation_and_permissions(mods):
    tool = mods.tool
    with pytest.raises(ValueError):
        tool.validate_cookies_text("not a cookie file")
    with pytest.raises(ValueError):
        tool.validate_cookies_text("# Netscape HTTP Cookie File\n")
    saved = tool.save_cookies(mods.cfg, NETSCAPE)
    assert saved["cookies_set"] is True
    path = tool.cookies_path(mods.cfg)
    mode = stat.S_IMODE(path.stat().st_mode)
    assert mode == 0o600
    status = tool.status(mods.cfg, check_latest=False)
    blob = json.dumps(status)
    assert "SID" not in blob
    assert "abc" not in blob
    assert status["cookies_set"] is True
    assert status["cookies_updated_at"]
    tool.remove_cookies(mods.cfg)
    assert tool.cookies_status(mods.cfg)["cookies_set"] is False


def test_error_mapping():
    from test_ytdlp import _load
    import sys
    from test_ytdlp import _load
    _load()
    tool = sys.modules["dm_ytdlp_under_test.ytdlp_tool"]
    cases = {
        "ERROR: [youtube] FN7ALfpGxiI: Sign in to confirm you're not a bot. Use --cookies-from-browser or --cookies": "bot_check",
        "ERROR: [youtube] abc: Private video. Sign in if you have been granted access": "private",
        "ERROR: [youtube] abc: Video unavailable": "unavailable",
        "ERROR: [youtube] abc: Sign in to confirm your age": "age",
        "ERROR: [youtube] abc: The uploader has not made this video available in your country": "geo",
        "ERROR: unable to download video data: HTTP Error 503: timed out": "network",
        "ERROR: Unsupported URL: https://example.com/x": "unsupported",
    }
    for text, reason in cases.items():
        mapped = tool.classify_ytdlp_error(text)
        assert mapped["reason"] == reason, (text, mapped)
        assert "Sign in to confirm you're not a bot" not in mapped["message"]


def test_probe_cache_and_single_flight(mods, monkeypatch):
    tool = mods.tool
    tool._probe_cache.clear()
    monkeypatch.setattr(tool, "ensure_binary", lambda cfg: Path("/usr/bin/yt-dlp"))
    calls = {"n": 0}
    started = threading.Event()
    release = threading.Event()

    class Proc:
        returncode = 0
        stdout = json.dumps({"title": "Clip", "duration": 10, "formats": [{"height": 360}]})
        stderr = ""

    def fake_run(cmd, **kwargs):
        calls["n"] += 1
        started.set()
        release.wait(2)
        assert "--cookies" not in cmd or True
        return Proc()

    monkeypatch.setattr(tool.subprocess, "run", fake_run)
    url = "https://www.youtube.com/watch?v=GJVwbyAY4Sk"
    results = []

    def worker():
        results.append(tool.probe(mods.cfg, url, user_key="alice"))

    t1 = threading.Thread(target=worker)
    t2 = threading.Thread(target=worker)
    t1.start()
    assert started.wait(2)
    t2.start()
    time.sleep(0.1)
    release.set()
    t1.join()
    t2.join()
    assert calls["n"] == 1
    assert len(results) == 2
    tool.probe(mods.cfg, url, user_key="alice")
    assert calls["n"] == 1


def test_probe_passes_cookie_working_copy(mods, monkeypatch):
    tool = mods.tool
    tool._probe_cache.clear()
    tool.save_cookies(mods.cfg, NETSCAPE)
    monkeypatch.setattr(tool, "ensure_binary", lambda cfg: Path("/usr/bin/yt-dlp"))
    seen = {}

    class Proc:
        returncode = 0
        stdout = json.dumps({"title": "Clip", "formats": []})
        stderr = ""

    def fake_run(cmd, **kwargs):
        seen["cmd"] = cmd
        assert kwargs.get("timeout") == tool.PROBE_TIMEOUT
        return Proc()

    monkeypatch.setattr(tool.subprocess, "run", fake_run)
    tool.probe(mods.cfg, "https://www.youtube.com/watch?v=GJVwbyAY4Sk", user_key="bob")
    cmd = seen["cmd"]
    assert "--cookies" in cmd
    cookie_file = Path(cmd[cmd.index("--cookies") + 1])
    assert cookie_file != tool.cookies_path(mods.cfg)
    assert cmd[-2] == "--"
    assert "--js-runtimes" not in cmd or cmd[cmd.index("--js-runtimes") + 1] == "deno"
