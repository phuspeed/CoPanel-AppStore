#!/usr/bin/env python3
"""Fail when a catalog entry has no explicit frontend_install or its ZIP
layout does not match that mode.

Rules (see README "Panel install flow"):

* Every entry must set frontend_install explicitly to one of
  rebuild, prebuilt, extension, none.
* Core modules (is_core: true) are compiled into the panel's main bundle
  and must use rebuild. Their ZIP ships backend/ + frontend/ source.
* Standalone modules must use prebuilt: frontend/dist/manifest.json +
  frontend/dist/module.js plus the frontend/ source.
* extension: extension/manifest.json + extension/module.js.
* The ZIP named by download_url must exist, match version and match the
  catalog sha256.

    python3 scripts/check_frontend_install.py
"""
from __future__ import annotations

import hashlib
import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODES = {"rebuild", "prebuilt", "extension", "none"}


def _sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def check(root: Path = ROOT) -> list[str]:
    errors: list[str] = []
    catalog = json.loads((root / "packages.json").read_text(encoding="utf-8"))
    for e in catalog:
        mid = str(e.get("id") or "?")
        ver = str(e.get("version") or "")
        mode = e.get("frontend_install")
        core = bool(e.get("is_core"))
        if mode is None:
            errors.append(f"{mid}: missing explicit frontend_install")
            continue
        if mode not in MODES:
            errors.append(f"{mid}: invalid frontend_install {mode!r}")
            continue
        if core and mode != "rebuild":
            errors.append(f"{mid}: core module must use frontend_install=rebuild (got {mode})")
        if not core and mode != "prebuilt":
            errors.append(f"{mid}: standalone module must use frontend_install=prebuilt (got {mode})")

        name = str(e.get("download_url") or "").rsplit("/", 1)[-1]
        if name != f"{mid}.v{ver}.zip":
            errors.append(f"{mid}: download_url {name!r} does not match version {ver}")
        zp = root / "packages" / name
        if not zp.is_file():
            errors.append(f"{mid}: ZIP missing: packages/{name}")
            continue
        raw = zp.read_bytes()
        if e.get("sha256") and str(e["sha256"]).lower() != _sha(raw):
            errors.append(f"{mid}: catalog sha256 does not match packages/{name}")
        with zipfile.ZipFile(zp) as z:
            names = set(z.namelist())
            has_backend = any(n.startswith("backend/") for n in names)
            src = any(n.startswith("frontend/") and not n.startswith("frontend/dist/") for n in names)
            if not has_backend:
                errors.append(f"{mid}: ZIP has no backend/")
            if "backend/version.txt" in names:
                zv = z.read("backend/version.txt").decode("utf-8", "replace").strip()
                if zv != ver:
                    errors.append(f"{mid}: backend/version.txt {zv!r} != catalog version {ver}")
            if mode == "rebuild":
                if not src:
                    errors.append(f"{mid}: rebuild ZIP missing frontend/ source")
                if any(n.startswith("extension/") for n in names):
                    errors.append(f"{mid}: rebuild ZIP unexpectedly contains extension/")
            elif mode == "prebuilt":
                for req in ("frontend/dist/manifest.json", "frontend/dist/module.js"):
                    if req not in names:
                        errors.append(f"{mid}: prebuilt ZIP missing {req}")
                if not src:
                    errors.append(f"{mid}: prebuilt ZIP missing frontend/ source")
            elif mode == "extension":
                for req in ("extension/manifest.json", "extension/module.js"):
                    if req not in names:
                        errors.append(f"{mid}: extension ZIP missing {req}")
    return errors


def main() -> int:
    errors = check()
    if errors:
        for err in errors:
            print("ERROR:", err)
        print(f"{len(errors)} problem(s)")
        return 1
    n = len(json.loads((ROOT / "packages.json").read_text(encoding="utf-8")))
    print(f"OK: {n} packages have explicit frontend_install matching their ZIP layout")
    return 0


if __name__ == "__main__":
    sys.exit(main())
