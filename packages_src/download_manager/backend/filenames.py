"""Discover and sanitize names of downloaded files."""
from __future__ import annotations

import codecs
import html
import json
import os
import re
import unicodedata
from email.header import decode_header
from html.parser import HTMLParser
from http.cookiejar import CookieJar
from typing import Any, Dict, List, Optional, Tuple
from urllib.error import HTTPError
from urllib.parse import parse_qsl, parse_qs, quote, unquote, unquote_to_bytes, urlencode, urljoin, urlparse, urlsplit, urlunsplit
from urllib.request import HTTPCookieProcessor, HTTPRedirectHandler, Request, build_opener

MAX_NAME_BYTES = 200
MAX_HTML_BYTES = 512 * 1024
PROBE_TIMEOUT = 10

_CONTENT_TYPES = {
    "application/pdf": ".pdf",
    "application/zip": ".zip",
    "application/x-zip-compressed": ".zip",
    "application/gzip": ".gz",
    "application/x-gzip": ".gz",
    "application/x-tar": ".tar",
    "application/x-bzip2": ".bz2",
    "application/x-xz": ".xz",
    "application/x-7z-compressed": ".7z",
    "application/vnd.rar": ".rar",
    "application/x-rar-compressed": ".rar",
    "application/json": ".json",
    "application/vnd.debian.binary-package": ".deb",
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/gif": ".gif",
    "image/webp": ".webp",
    "image/svg+xml": ".svg",
    "audio/mpeg": ".mp3",
    "audio/wav": ".wav",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "text/plain": ".txt",
    "text/csv": ".csv",
    "text/html": ".html",
}
_COMPOUND = (".tar.gz", ".tar.bz2", ".tar.xz", ".tar.zst", ".tar.lz", ".tar.lzma")


def split_name(name: str) -> Tuple[str, str]:
    lower = name.lower()
    for ext in _COMPOUND:
        if lower.endswith(ext) and len(name) > len(ext):
            return name[: -len(ext)], name[-len(ext) :]
    stem, ext = os.path.splitext(name)
    if len(ext.encode("utf-8", "replace")) > 20:
        return name, ""
    return stem, ext


def _limit(name: str, extra: str = "") -> str:
    budget = MAX_NAME_BYTES - len(extra.encode("utf-8"))
    if len(name.encode("utf-8")) <= budget:
        return name + extra
    stem, ext = split_name(name)
    budget -= len(ext.encode("utf-8"))
    stem = stem.encode("utf-8")[: max(budget, 0)].decode("utf-8", "ignore").rstrip(" .")
    return (stem or "download") + ext + extra


def sanitize_filename(name: Any) -> str:
    if not isinstance(name, str) or not name:
        return ""
    name = unicodedata.normalize("NFC", name)
    name = name.replace("/", "_").replace("\\", "_")
    out = []
    for ch in name:
        cat = unicodedata.category(ch)
        if cat in ("Cc", "Cs") or ch in "\u202a\u202b\u202c\u202d\u202e\u2066\u2067\u2068\u2069\u2028\u2029\ufeff":
            continue
        out.append(ch)
    name = "".join(out).strip()
    if not name or not name.strip(". "):
        return ""
    return _limit(name) if name else ""


def numbered_name(name: str, index: int) -> str:
    if index <= 0:
        return name
    stem, ext = split_name(name)
    suffix = f" ({index})"
    budget = MAX_NAME_BYTES - len((suffix + ext).encode("utf-8"))
    stem = stem.encode("utf-8")[: max(budget, 0)].decode("utf-8", "ignore").rstrip()
    return stem + suffix + ext


def _fix_header_encoding(value: str) -> str:
    """HTTP headers are read as latin-1; many servers actually send UTF-8."""
    try:
        return value.encode("latin-1").decode("utf-8")
    except (UnicodeEncodeError, UnicodeDecodeError):
        return value


def _decode_extended(value: str) -> str:
    parts = value.split("'", 2)
    if len(parts) != 3:
        return ""
    charset, _, encoded = parts
    charset = charset or "utf-8"
    try:
        codecs.lookup(charset)
        return unquote_to_bytes(encoded).decode(charset)
    except (LookupError, UnicodeError, ValueError):
        return ""


def _decode_plain(value: str) -> str:
    if re.fullmatch(r"=\?.+\?[bBqQ]\?.+\?=", value):
        try:
            return "".join(
                part.decode(enc or "ascii") if isinstance(part, bytes) else part
                for part, enc in decode_header(value)
            )
        except (LookupError, UnicodeError, ValueError):
            return value
    # Some servers percent-encode the plain filename parameter as well.
    if re.search(r"%[0-9A-Fa-f]{2}", value):
        try:
            return unquote_to_bytes(value).decode("utf-8")
        except UnicodeDecodeError:
            return value
    return value


def parse_content_disposition(value: Optional[str]) -> str:
    if not value:
        return ""
    value = _fix_header_encoding(str(value))
    parts: List[str] = []
    buf: List[str] = []
    quoted = False
    escaped = False
    for ch in value:
        if escaped:
            buf.append(ch)
            escaped = False
            continue
        if quoted and ch == "\\":
            # Keep Windows path separators usable; only undo escaped quotes.
            buf.append(ch)
            escaped = True
            continue
        if ch == '"':
            quoted = not quoted
        if ch == ";" and not quoted:
            parts.append("".join(buf))
            buf = []
        else:
            buf.append(ch)
    parts.append("".join(buf))

    params: Dict[str, str] = {}
    for part in parts[1:] if ";" in value else []:
        if "=" not in part:
            continue
        key, val = part.split("=", 1)
        key = key.strip().lower()
        val = val.strip()
        if len(val) >= 2 and val[0] == '"' and val[-1] == '"':
            val = val[1:-1]
        val = val.replace('\\"', '"').replace("\\\\", "\\")
        if key not in params:
            params[key] = val

    extended = params.get("filename*")
    if extended:
        decoded = sanitize_filename(_decode_extended(extended))
        if decoded:
            return decoded
    return sanitize_filename(_decode_plain(params.get("filename", "")))


def filename_from_url(url: str) -> str:
    try:
        path = urlparse(url).path
    except ValueError:
        return ""
    return sanitize_filename(unquote(path.rstrip("/").rsplit("/", 1)[-1]))


def add_extension(name: str, content_type: str) -> str:
    if not name or split_name(name)[1]:
        return name
    ctype = (content_type or "").split(";", 1)[0].strip().lower()
    ext = _CONTENT_TYPES.get(ctype, "")
    if ctype == "text/html":
        # Don't turn arbitrary web endpoints into .html files.
        return name
    return sanitize_filename(name + ext) if ext else name


def google_file_id(url: str) -> Optional[str]:
    """Recognize Drive file links, including the usercontent download endpoint."""
    try:
        p = urlparse(url)
        host = (p.hostname or "").lower()
    except ValueError:
        return None
    if p.scheme not in ("http", "https"):
        return None
    qs = parse_qs(p.query)
    candidate = ""
    if host in ("drive.google.com", "docs.google.com"):
        m = re.match(r"^/file/(?:u/\d+/)?d/([A-Za-z0-9_-]+)(?:/|$)", p.path)
        if m:
            candidate = m.group(1)
        elif p.path in ("/uc", "/open", "/download"):
            candidate = (qs.get("id") or [""])[0]
    elif host == "drive.usercontent.google.com" and p.path == "/download":
        candidate = (qs.get("id") or [""])[0]
    return candidate if re.fullmatch(r"[A-Za-z0-9_-]+", candidate or "") else None


def resource_key(url: str) -> str:
    try:
        value = (parse_qs(urlparse(url).query).get("resourcekey") or [""])[0]
    except ValueError:
        return ""
    return value if re.fullmatch(r"[A-Za-z0-9_-]+", value) else ""


def with_params(url: str, params: Dict[str, str]) -> str:
    p = urlsplit(url)
    query = [(k, v) for k, v in parse_qsl(p.query, keep_blank_values=True) if k not in params]
    query.extend(params.items())
    return urlunsplit((p.scheme, p.netloc, p.path, urlencode(query), p.fragment))


def drive_usercontent_url(file_id: str, key: str = "", confirm: bool = False) -> str:
    params = {"id": file_id, "export": "download"}
    if confirm:
        params["confirm"] = "t"
    if key:
        params["resourcekey"] = key
    return "https://drive.usercontent.google.com/download?" + urlencode(params)


def _is_google_download_url(url: str) -> bool:
    try:
        p = urlparse(url)
        host = (p.hostname or "").lower()
        port = p.port
    except ValueError:
        return False
    if p.scheme != "https" or p.username or p.password or port not in (None, 443):
        return False
    return host in ("drive.google.com", "docs.google.com", "drive.usercontent.google.com") or host.endswith(
        ".googleusercontent.com"
    )


_GENERIC_TITLES = {
    "google drive",
    "google docs",
    "google sheets",
    "google slides",
    "google",
    "meet google drive",
    "page not found",
    "error",
    "error 404 (not found)!!1",
    "404 not found",
    "access denied",
    "untitled",
    "google drive - virus scan warning",
    "virus scan warning",
}


class _DrivePage(HTMLParser):
    def __init__(self, base: str):
        super().__init__(convert_charrefs=True)
        self.base = base
        self.confirm_url = ""
        self.form: Optional[Dict[str, Any]] = None
        self.title = ""
        self.og_title = ""
        self.warning_name = ""
        self._in_title = False
        self._warning_depth = 0

    def handle_starttag(self, tag: str, attrs_list):
        attrs = {k: (v or "") for k, v in attrs_list}
        classes = attrs.get("class", "").split()
        if self._warning_depth:
            if tag not in ("br", "img", "input", "meta", "link", "hr"):
                self._warning_depth += 1
        elif "uc-name-size" in classes:
            self._warning_depth = 1

        if tag == "title":
            self._in_title = True
        elif tag == "meta" and (attrs.get("property") == "og:title" or attrs.get("name") == "og:title"):
            self.og_title = attrs.get("content", "")
        elif tag == "form":
            action = urljoin(self.base, attrs.get("action", "") or self.base)
            self.form = {
                "action": action,
                "method": (attrs.get("method") or "get").lower(),
                "id": attrs.get("id", ""),
                "fields": {},
            }
        elif tag == "input" and self.form is not None:
            name = attrs.get("name", "")
            if name and (attrs.get("type", "").lower() in ("hidden", "")):
                self.form["fields"][name] = attrs.get("value", "")
        elif tag == "a" and not self.confirm_url:
            href = urljoin(self.base, attrs.get("href", ""))
            q = parse_qs(urlparse(href).query)
            if attrs.get("href") and q.get("confirm") and _is_google_download_url(href):
                self.confirm_url = href

    def handle_endtag(self, tag: str):
        if tag == "title":
            self._in_title = False
        if self._warning_depth:
            self._warning_depth -= 1
        if tag == "form" and self.form is not None:
            form = self.form
            self.form = None
            fields = form["fields"]
            if (
                form["method"] == "get"
                and _is_google_download_url(form["action"])
                and (form["id"] == "download-form" or ("confirm" in fields and "id" in fields))
            ):
                self.confirm_url = with_params(form["action"], fields)

    def handle_data(self, data: str):
        if self._in_title:
            self.title += data
        if self._warning_depth:
            self.warning_name += data


def _clean_title(title: str) -> str:
    title = html.unescape(title or "").strip()
    if title.lower() in _GENERIC_TITLES:
        return ""
    cleaned = re.sub(r"\s+[-–]\s+Google (?:Drive|Docs|Sheets|Slides)$", "", title, flags=re.I).strip()
    low = cleaned.lower()
    if (
        not cleaned
        or low in _GENERIC_TITLES
        or low.startswith(("sign in", "sign-in", "google accounts", "meet google drive", "page not found"))
        or "virus scan warning" in low
    ):
        return ""
    return sanitize_filename(cleaned)


def _parse_page(body: bytes, base: str) -> _DrivePage:
    parser = _DrivePage(base)
    try:
        parser.feed(body.decode("utf-8", errors="replace"))
        parser.close()
    except Exception:
        pass
    return parser


class _Redirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if urlparse(newurl).scheme not in ("http", "https"):
            raise HTTPError(newurl, code, "Unsupported redirect", headers, fp)
        new = super().redirect_request(req, fp, code, msg, headers, newurl)
        if new is not None:
            old, dest = urlparse(req.full_url), urlparse(newurl)
            if (old.scheme, old.netloc.lower()) != (dest.scheme, dest.netloc.lower()):
                for h in list(new.headers):
                    if h.lower() in ("authorization", "cookie", "proxy-authorization"):
                        del new.headers[h]
        return new


class ProbeSession:
    def __init__(self):
        self.cookies = CookieJar()
        self.opener = build_opener(_Redirects(), HTTPCookieProcessor(self.cookies))

    def get(self, url: str, headers: Optional[Dict[str, str]] = None, read_body: str = "") -> Dict[str, Any]:
        if urlparse(url).scheme not in ("http", "https"):
            raise ValueError("Unsupported URL")
        hdrs = {"User-Agent": "Mozilla/5.0 (compatible; CoPanel Download Manager)"}
        hdrs.update(headers or {})
        req = Request(url, headers=hdrs, method="GET")
        with self.opener.open(req, timeout=PROBE_TIMEOUT) as resp:
            h = resp.headers
            final = resp.geturl() or url
            result = {
                "url": final,
                "disposition": h.get("Content-Disposition") or "",
                "content_type": h.get("Content-Type") or "",
                "body": b"",
            }
            ctype = result["content_type"].split(";", 1)[0].strip().lower()
            if read_body == "json" or (
                read_body == "drive"
                and ctype in ("text/html", "application/xhtml+xml")
                and _is_html(result)
            ):
                result["body"] = resp.read(MAX_HTML_BYTES)
            return result

    def cookie_header(self, url: str) -> str:
        req = Request(url)
        self.cookies.add_cookie_header(req)
        return req.get_header("Cookie") or ""


def _new_session() -> ProbeSession:
    return ProbeSession()


def _is_html(info: Dict[str, Any]) -> bool:
    ctype = (info.get("content_type") or "").split(";", 1)[0].strip().lower()
    disposition = info.get("disposition") or ""
    return (
        ctype in ("text/html", "application/xhtml+xml")
        and not disposition.lower().lstrip().startswith("attachment")
        and not parse_content_disposition(disposition)
    )


def probe_direct(url: str, headers: Dict[str, str], fallback: str = "") -> str:
    original = filename_from_url(url)
    if urlparse(url).scheme not in ("http", "https"):
        return original or fallback
    try:
        info = _new_session().get(url, headers=headers)
    except Exception:
        return original or fallback
    detected = parse_content_disposition(info.get("disposition"))
    if detected:
        return detected
    redirected = filename_from_url(info.get("url") or url)
    name = original
    if redirected and (not original or (not split_name(original)[1] and split_name(redirected)[1])):
        name = redirected
    return add_extension(name or fallback, info.get("content_type", ""))


class DriveDownloadError(RuntimeError):
    pass


def probe_drive(
    file_id: str,
    url: str,
    headers: Dict[str, str],
    source_url: str = "",
) -> Dict[str, Any]:
    """Return detected name and the URL/headers that actually serve the file."""
    session = _new_session()
    result: Dict[str, Any] = {"name": "", "url": url, "headers": dict(headers)}
    key = resource_key(source_url) or resource_key(url)
    parsed_url = urlparse(url)
    authenticated = (parsed_url.hostname or "").lower() == "www.googleapis.com"

    if authenticated:
        meta_url = f"https://www.googleapis.com/drive/v3/files/{quote(file_id, safe='')}?fields=name,mimeType&supportsAllDrives=true"
        api_key = (parse_qs(parsed_url.query).get("key") or [""])[0]
        if api_key:
            meta_url += "&" + urlencode({"key": api_key})
        meta_headers = dict(headers)
        if key:
            meta_headers["X-Goog-Drive-Resource-Keys"] = f"{file_id}/{key}"
        try:
            info = session.get(meta_url, headers=meta_headers, read_body="json")
            data = json.loads(info["body"].decode("utf-8"))
            name = sanitize_filename(data.get("name"))
            if name:
                result["name"] = name
                return result
        except Exception:
            pass
        try:
            info = session.get(url, headers=headers)
            result["name"] = parse_content_disposition(info.get("disposition"))
        except Exception:
            pass
        return result

    initial = with_params(url, {"resourcekey": key}) if key else url
    result["url"] = initial
    queue = [initial]
    seen = set()
    hint = ""
    content_type = ""
    found = False
    exact_name = False
    html_seen = False
    confirmed = False

    while queue and len(seen) < 4:
        current = queue.pop(0)
        if current in seen:
            continue
        seen.add(current)
        try:
            info = session.get(current, read_body="drive")
        except Exception:
            if not queue:
                alt = drive_usercontent_url(file_id, key)
                if alt not in seen:
                    queue.append(alt)
            continue

        if not _is_html(info):
            result["name"] = parse_content_disposition(info.get("disposition"))
            exact_name = bool(result["name"])
            content_type = info.get("content_type", "")
            found = True
            if confirmed or current != url:
                result["url"] = current
            break

        html_seen = True
        page = _parse_page(info.get("body") or b"", info.get("url") or current)
        warning = re.sub(r"\s*\([\d.,]+\s*[KMGT]?B?\)\s*$", "", page.warning_name.strip(), flags=re.I)
        hint = hint or sanitize_filename(warning) or _clean_title(page.og_title) or _clean_title(page.title)
        confirm_url = page.confirm_url

        if not confirm_url:
            for cookie in session.cookies:
                if cookie.name.startswith("download_warning") and cookie.value:
                    confirm_url = drive_usercontent_url(file_id, key)
                    confirm_url = with_params(confirm_url, {"confirm": cookie.value})
                    break

        if confirm_url and confirm_url not in seen:
            queue.insert(0, confirm_url)
            confirmed = True
        else:
            alt = drive_usercontent_url(file_id, key, confirm=True)
            if alt not in seen:
                queue.append(alt)

    if confirmed and found:
        cookie = session.cookie_header(result["url"])
        if cookie:
            result["headers"]["Cookie"] = cookie

    if not result["name"]:
        result["name"] = hint
    if not result["name"]:
        view = f"https://drive.google.com/file/d/{quote(file_id, safe='')}/view"
        if key:
            view = with_params(view, {"resourcekey": key})
        try:
            info = session.get(view, read_body="drive")
            page = _parse_page(info.get("body") or b"", info.get("url") or view)
            result["name"] = _clean_title(page.og_title) or _clean_title(page.title)
        except Exception:
            pass

    if html_seen and not found:
        raise DriveDownloadError(
            "Google Drive returned a web page instead of the file. "
            "The file may be private, unavailable, or over its download quota."
        )
    if result["name"] and not exact_name:
        result["name"] = add_extension(result["name"], content_type)
    return result
