"""Filename discovery and safe saving for Download Manager."""
from __future__ import annotations

import importlib.util
import io
import json
import sys
import threading
import types
from email.message import Message
from pathlib import Path
from urllib.parse import quote, urlparse

import pytest

MODULE_DIR = Path(__file__).resolve().parents[1]
FID = "1eRFSfHxh9tH9Hff0MyXVAexNR6un73Dn"
VIEW = f"https://drive.google.com/file/d/{FID}/view?usp=drive_link"
NAME = "VB 3924-EVN-KDMBD (07-07-2026) Pho bien trien khai ND 243-2026.pdf"
INITIAL = f"https://drive.google.com/uc?export=download&id={FID}"
USERCONTENT = f"https://drive.usercontent.google.com/download?id={FID}&export=download"


def _load():
    name = "dm_filenames_under_test"
    if name in sys.modules:
        return sys.modules[name]
    pkg = types.ModuleType(name)
    pkg.__path__ = [str(MODULE_DIR / "backend")]
    sys.modules[name] = pkg
    for child in ("aria2_engine", "google_oauth", "filenames", "logic"):
        full = f"{name}.{child}"
        path = MODULE_DIR / "backend" / f"{child}.py"
        spec = importlib.util.spec_from_file_location(full, path)
        mod = importlib.util.module_from_spec(spec)
        sys.modules[full] = mod
        source = path.read_text(encoding="utf-8")
        if child == "logic":
            # Do not start the background worker when importing for tests.
            head, sep, tail = source.rpartition("\nensure_worker()")
            assert sep
            source = head + tail
        exec(compile(source, str(path), "exec"), mod.__dict__)
    return pkg


class Response(io.BytesIO):
    def __init__(self, body=b"content", headers=None, url=""):
        super().__init__(body)
        self.headers = Message()
        for k, v in (headers or {}).items():
            self.headers[k] = v
        self.url = url

    def geturl(self):
        return self.url


def file_response(name=None, ctype="application/octet-stream", body=b"content", disposition=None):
    headers = {"Content-Type": ctype, "Content-Length": str(len(body))}
    if disposition is not None:
        headers["Content-Disposition"] = disposition
    elif name is not None:
        headers["Content-Disposition"] = f'attachment; filename="{name}"'
    return ("file", headers, body)


def html_response(body):
    return ("html", {"Content-Type": "text/html; charset=utf-8"}, body.encode("utf-8"))


class FakeEngine:
    def __init__(self):
        self.added = []

    def is_available(self):
        return True

    def add_uri(self, uris, options):
        self.added.append((uris[0], dict(options)))
        return f"gid{len(self.added)}"


@pytest.fixture
def env(tmp_path, monkeypatch):
    pkg = _load()
    mod_prefix = pkg.__name__
    logic = sys.modules[mod_prefix + ".logic"]
    fn = sys.modules[mod_prefix + ".filenames"]
    cfg = tmp_path / "cfg"
    dest = tmp_path / "dest"
    dest.mkdir()
    monkeypatch.setattr(logic, "CONFIG_DIR", cfg)
    monkeypatch.setattr(logic, "DB_PATH", cfg / "db.sqlite")
    monkeypatch.setattr(logic, "ensure_worker", lambda: None)
    monkeypatch.setattr(logic.GoogleOAuthService, "get_access_token", staticmethod(lambda: None))
    monkeypatch.setattr(
        logic,
        "get_settings",
        lambda *a, **k: {"destination_folder": str(dest), "temp_folder": str(tmp_path / "tmp")},
    )
    logic._init_db()

    routes = {}
    calls = []
    engine = FakeEngine()
    state = types.SimpleNamespace(logic=logic, fn=fn, dest=dest, routes=routes, calls=calls, engine=engine, aria2=True)

    def respond(url):
        calls.append(url)
        route = routes.get(url)
        if route is None:
            raise OSError(f"No mocked response for {url}")
        if isinstance(route, Exception):
            raise route
        if len(route) == 4 and route[0] == "redirect":
            final, target = route[1], route[2]
            _, headers, body = target
            return Response(body, headers, final)
        _, headers, body = route
        return Response(body, headers, url)

    class Opener:
        def open(self, req, timeout=None):
            return respond(req.full_url)

    def session():
        s = fn.ProbeSession.__new__(fn.ProbeSession)
        from http.cookiejar import CookieJar

        s.cookies = CookieJar()
        s.opener = Opener()
        return s

    monkeypatch.setattr(fn, "_new_session", session)
    monkeypatch.setattr(logic, "_http_open", lambda url, headers=None, timeout=600: respond(url))
    monkeypatch.setattr(logic, "_get_aria2", lambda: engine if state.aria2 else None)

    def run(url, **kwargs):
        task = logic.create_task({"url": url, "destination": str(dest), **kwargs})
        logic._run_download(task["id"])
        return logic.get_task(task["id"])

    state.run = run
    return state


@pytest.fixture(params=[True, False], ids=["aria2", "fallback"])
def both(env, request):
    env.aria2 = request.param
    return env


def assert_saved(env, task, expected):
    assert task["status"] in ("downloading", "completed"), task
    assert task["name"] == expected
    if env.aria2:
        url, opts = env.engine.added[-1]
        assert opts["out"] == expected
        assert opts["allow-overwrite"] == "false"
    else:
        assert task["status"] == "completed"
        assert (env.dest / expected).read_bytes() == b"content"


def test_drive_link_uses_real_filename(both):
    both.routes[INITIAL] = ("redirect", USERCONTENT, file_response(NAME), None)
    task = both.run(VIEW)
    assert_saved(both, task, NAME)


@pytest.mark.parametrize(
    "url",
    [
        f"https://drive.google.com/uc?id={FID}",
        f"https://drive.google.com/open?id={FID}",
        f"https://drive.google.com/uc?export=download&id={FID}",
        f"https://drive.google.com/file/u/0/d/{FID}/view",
        USERCONTENT,
    ],
)
def test_drive_url_variants(env, url):
    env.routes[INITIAL] = file_response(NAME)
    assert_saved(env, env.run(url), NAME)


@pytest.mark.parametrize(
    "header, expected",
    [
        (f"attachment; filename=\"fallback.pdf\"; filename*=UTF-8''{quote('Báo cáo điện lực.pdf')}", "Báo cáo điện lực.pdf"),
        (f"attachment; filename*=UTF-8''{quote('Tài liệu.docx')}; filename=other.docx", "Tài liệu.docx"),
        ("attachment; filename*=bogus''abc; filename=\"ok.zip\"", "ok.zip"),
        ('attachment; filename="report; final.pdf"', "report; final.pdf"),
        ("attachment; filename=plain.txt", "plain.txt"),
        ("attachment; filename=\"Tiếng Việt.txt\"".encode("utf-8").decode("latin-1"), "Tiếng Việt.txt"),
        ("attachment; filename*=iso-8859-1''caf%E9.txt", "café.txt"),
        ("attachment", ""),
        ("", ""),
    ],
)
def test_content_disposition(env, header, expected):
    assert env.fn.parse_content_disposition(header) == expected


@pytest.mark.parametrize(
    "raw, expected",
    [
        ("../../etc/passwd", ".._.._etc_passwd"),
        (r"..\..\Windows\file.txt", ".._.._Windows_file.txt"),
        ("..", ""),
        (".", ""),
        ("", ""),
        ("  /absolute/file  ", "_absolute_file"),
        ("a\x00b\r\nc.pdf", "abc.pdf"),
        ("Bảng kê.xlsx", "Bảng kê.xlsx"),
    ],
)
def test_sanitize(env, raw, expected):
    assert env.fn.sanitize_filename(raw) == expected


def test_long_unicode_names_keep_extension(env):
    name = env.fn.sanitize_filename("Điện" * 100 + ".tar.gz")
    assert name.endswith(".tar.gz")
    assert len(name.encode("utf-8")) <= 200
    duplicate = env.fn.numbered_name(name, 12)
    assert duplicate.endswith(" (12).tar.gz")
    assert len(duplicate.encode("utf-8")) <= 200
    duplicate.encode("utf-8").decode("utf-8")


def test_drive_confirmation_form(both):
    confirmation = (
        '<html><form id="download-form" action="https://drive.usercontent.google.com/download" method="get">'
        '<input type="submit" value="Download anyway">'
        f'<input type="hidden" name="id" value="{FID}">'
        '<input type="hidden" name="export" value="download">'
        '<input type="hidden" name="confirm" value="t">'
        '<input type="hidden" name="uuid" value="abc-123">'
        "</form></html>"
    )
    confirmed = f"https://drive.usercontent.google.com/download?id={FID}&export=download&confirm=t&uuid=abc-123"
    both.routes[INITIAL] = html_response(confirmation)
    both.routes[confirmed] = file_response("large-backup.zip")
    task = both.run(VIEW)
    assert_saved(both, task, "large-backup.zip")
    if both.aria2:
        assert both.engine.added[-1][0] == confirmed
    else:
        assert both.calls[-1] == confirmed


def test_drive_legacy_confirmation_link(env):
    link = f"/uc?export=download&amp;confirm=xyz&amp;id={FID}"
    env.routes[INITIAL] = html_response(f'<a id="uc-download-link" href="{link}">Download anyway</a>')
    confirmed = f"https://drive.google.com/uc?export=download&confirm=xyz&id={FID}"
    env.routes[confirmed] = file_response("old.zip")
    assert_saved(env, env.run(VIEW), "old.zip")
    assert env.engine.added[-1][0] == confirmed


def test_drive_alternate_endpoint(env):
    env.routes[INITIAL] = OSError("temporary failure")
    env.routes[USERCONTENT] = file_response(NAME)
    assert_saved(env, env.run(VIEW), NAME)
    assert env.engine.added[-1][0] == USERCONTENT


def test_drive_view_title_fallback(both):
    both.routes[INITIAL] = file_response()
    both.routes[f"https://drive.google.com/file/d/{FID}/view"] = html_response(
        "<html><head><title>Hồ sơ &amp; tài liệu.pdf - Google Drive</title></head></html>"
    )
    assert_saved(both, both.run(VIEW), "Hồ sơ & tài liệu.pdf")


def test_drive_view_og_title_fallback(env):
    env.routes[INITIAL] = file_response()
    env.routes[f"https://drive.google.com/file/d/{FID}/view"] = html_response(
        '<meta content="Ảnh.png" property="og:title"><title>Google Drive</title>'
    )
    assert_saved(env, env.run(VIEW), "Ảnh.png")


def test_drive_private_page_is_not_saved(env):
    env.routes[INITIAL] = html_response(
        '<title>Google Drive</title><form id="download-form" action="https://evil.example/download">'
        '<input type="hidden" name="confirm" value="t"></form>'
    )
    alt = USERCONTENT + "&confirm=t"
    env.routes[alt] = html_response("<title>Google Drive</title>")
    env.routes[f"https://drive.google.com/file/d/{FID}/view"] = html_response("<title>Google Drive</title>")
    task = env.run(VIEW)
    assert task["status"] == "error"
    assert "Google Drive" in task["error_message"]
    assert not env.engine.added
    assert all(urlparse(u).hostname != "evil.example" for u in env.calls)


@pytest.mark.parametrize("oauth", [True, False])
def test_drive_authenticated_metadata(env, monkeypatch, oauth):
    logic = env.logic
    if oauth:
        monkeypatch.setattr(logic.GoogleOAuthService, "get_access_token", staticmethod(lambda: "test-token"))
    else:
        logic._set_setting("google_api_key", "test-key")
    meta = f"https://www.googleapis.com/drive/v3/files/{FID}?fields=name,mimeType&supportsAllDrives=true"
    if not oauth:
        meta += "&key=test-key"
    body = json.dumps({"name": "Riêng tư.pdf", "mimeType": "application/pdf"}).encode()
    env.routes[meta] = ("json", {"Content-Type": "application/json"}, body)
    assert_saved(env, env.run(VIEW), "Riêng tư.pdf")


def test_direct_content_disposition(both):
    url = "https://example.com/download?id=42"
    both.routes[url] = file_response(disposition=f"attachment; filename*=UTF-8''{quote('dữ liệu.csv')}")
    assert_saved(both, both.run(url), "dữ liệu.csv")


@pytest.mark.parametrize(
    "url, response, expected",
    [
        ("https://example.com/files/h%C3%A0ng%20h%C3%B3a.zip?token=1", file_response(), "hàng hóa.zip"),
        ("https://example.com/get/1", ("redirect", "https://cdn.example.com/ubuntu.iso", file_response(), None), "ubuntu.iso"),
        ("https://example.com/report", file_response(ctype="application/pdf"), "report.pdf"),
        ("https://example.com/", file_response(ctype="application/zip"), "download.zip"),
    ],
)
def test_direct_url_redirect_and_type(both, url, response, expected):
    both.routes[url] = response
    task = both.run(url)
    if expected == "download.zip":
        assert task["name"].startswith("download_") and task["name"].endswith(".zip")
        expected = task["name"]
    assert_saved(both, task, expected)


def test_direct_probe_failure_keeps_url_name(env):
    url = "https://example.com/archive.zip"
    env.routes[url] = OSError("offline")
    assert_saved(env, env.run(url), "archive.zip")


def test_custom_filename_is_preserved(both):
    both.routes[INITIAL] = file_response(NAME)
    assert_saved(both, both.run(VIEW, filename="Tên của tôi.pdf"), "Tên của tôi.pdf")


def test_traversal_is_confined(both):
    url = "https://example.com/file"
    both.routes[url] = file_response(disposition="attachment; filename=\"../../outside.txt\"")
    task = both.run(url)
    assert_saved(both, task, ".._.._outside.txt")
    assert not (both.dest.parent / "outside.txt").exists()
    task = both.run(url, filename="/tmp/evil.txt")
    assert_saved(both, task, "_tmp_evil.txt")


def test_existing_files_and_concurrent_downloads_get_suffixes(both):
    both.routes[INITIAL] = file_response(NAME)
    stem = NAME[:-4]
    (both.dest / NAME).write_bytes(b"existing")
    first = both.run(VIEW)
    second = both.run(VIEW)
    assert first["name"] == f"{stem} (1).pdf"
    assert second["name"] == f"{stem} (2).pdf"
    assert (both.dest / NAME).read_bytes() == b"existing"
    if not both.aria2:
        assert (both.dest / first["name"]).read_bytes() == b"content"
        assert (both.dest / second["name"]).read_bytes() == b"content"


def test_parallel_reservations_are_unique(env):
    tasks = [env.logic.create_task({"url": "https://example.com/a.zip"}) for _ in range(8)]
    env.routes["https://example.com/a.zip"] = file_response()

    def prepare(t):
        env.logic._update_task(t["id"], status="connecting")
        env.logic._prepare_download(t["id"], t, t["source_url"], {})

    threads = [threading.Thread(target=prepare, args=(t,)) for t in tasks]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    names = [env.logic.get_task(t["id"])["name"] for t in tasks]
    assert len(set(names)) == 8


def test_file_appearing_during_fallback_download(env, monkeypatch):
    env.aria2 = False
    url = "https://example.com/a.txt"
    env.routes[url] = file_response()
    original = env.logic._publish_download

    def race(temp, dest, tid, task):
        (dest / "a.txt").write_bytes(b"other")
        return original(temp, dest, tid, task)

    monkeypatch.setattr(env.logic, "_publish_download", race)
    task = env.run(url)
    assert task["name"] == "a (1).txt"
    assert (env.dest / "a.txt").read_bytes() == b"other"
    assert (env.dest / "a (1).txt").read_bytes() == b"content"
    assert sorted(p.name for p in env.dest.iterdir()) == ["a (1).txt", "a.txt"]


def test_broken_symlink_is_not_overwritten(env):
    env.aria2 = False
    url = "https://example.com/a.txt"
    env.routes[url] = file_response()
    target = env.dest.parent / "missing"
    (env.dest / "a.txt").symlink_to(target)
    task = env.run(url)
    assert task["name"] == "a (1).txt"
    assert not target.exists()


def test_hardlink_fallback(env, monkeypatch):
    env.aria2 = False
    url = "https://example.com/a.txt"
    env.routes[url] = file_response()

    def unsupported(*args, **kwargs):
        raise OSError("hard links unsupported")

    monkeypatch.setattr(env.logic.os, "link", unsupported)
    assert_saved(env, env.run(url), "a.txt")


def test_curl_hosting_does_not_overwrite(env, monkeypatch, tmp_path):
    env.aria2 = True
    local = tmp_path / "resolved.bin"
    local.write_bytes(b"content")
    monkeypatch.setattr(env.logic, "resolve_download", lambda task: (f"file://{local}", {}))
    (env.dest / "a.bin").write_bytes(b"existing")
    task = env.logic.create_task({"url": "https://example.com/a.bin", "filename": "a.bin"})
    env.logic._run_download(task["id"])
    result = env.logic.get_task(task["id"])
    assert result["status"] == "completed"
    assert result["name"] == "a (1).bin"
    assert (env.dest / "a.bin").read_bytes() == b"existing"
    assert (env.dest / "a (1).bin").read_bytes() == b"content"


def test_hosting_api_filename_field(env, monkeypatch):
    logic = env.logic
    profile = {"type": "api", "api_config": {
        "resolve_url": "https://api.example.com/resolve",
        "download_url_field": "url",
        "filename_field": "file.name",
    }}
    monkeypatch.setattr(logic, "get_hosting_profile", lambda _: profile)
    monkeypatch.setattr(logic, "_get_account", lambda *a: None)
    monkeypatch.setattr(logic, "_http_json_request", lambda *a, **k: {
        "url": "https://cdn.example.com/blob", "file": {"name": "hosted.zip"}
    })
    task = logic.create_task({"url": "https://host.example.com/x"})
    logic._update_task(task["id"], source_type="file_hosting", file_hosting_id="p")
    logic._run_download(task["id"])
    assert_saved(env, logic.get_task(task["id"]), "hosted.zip")


def test_legacy_queued_drive_task(env):
    logic = env.logic
    env.routes[INITIAL] = file_response(NAME)
    task = logic.create_task({"url": VIEW})
    logic._update_task(task["id"], name="google_google_drive_1798688303", meta=json.dumps({"file_id": FID}))
    logic._run_download(task["id"])
    assert_saved(env, logic.get_task(task["id"]), NAME)


def test_aria2_sync_keeps_actual_filename(env):
    env.routes[INITIAL] = file_response(NAME)
    task = env.run(VIEW)
    env.engine.tell_status = lambda gid: {
        "status": "complete",
        "totalLength": "7",
        "completedLength": "7",
        "files": [{"path": str(env.dest / NAME)}],
    }
    env.logic.sync_aria2_tasks()
    result = env.logic.get_task(task["id"])
    assert result["name"] == NAME
    assert result["status"] == "completed"
