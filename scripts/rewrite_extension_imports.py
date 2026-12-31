#!/usr/bin/env python3
"""Point prebuilt AppStore bundles at the panel's stable vendor files.

Browsers reject bare specifiers such as ``react/jsx-runtime`` unless the
page import map defines them. A cached index.html, or a panel build that
omitted that map entry, then fails with:

    Failed to resolve module specifier "react/jsx-runtime"

The panel has shipped stable vendor filenames since the extension runtime
landed (/assets/react-vendor.js and friends). Absolute URLs do not need an
import map, and they resolve to the same module instance the import map
uses, so the host React is shared.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

VENDOR = {
    "react": "/assets/react-vendor.js",
    "react/jsx-runtime": "/assets/react-vendor.js",
    "react/jsx-dev-runtime": "/assets/react-vendor.js",
    "react-dom": "/assets/react-dom-vendor.js",
    "react-dom/client": "/assets/react-dom-vendor.js",
    "react-router-dom": "/assets/router-vendor.js",
    "lucide-react": "/assets/lucide-vendor.js",
}

IMPORT_RE = re.compile(
    r"""(?P<prefix>(?:^|[;\n])\s*(?:import|export)\s*(?:[^;"']*?\sfrom\s*)?)(?P<quote>["'])(?P<spec>[^"']+)(?P=quote)""",
    re.MULTILINE,
)


def bare_specifiers(text: str) -> list[str]:
    found = []
    for match in IMPORT_RE.finditer(text):
        spec = match.group("spec")
        if spec.startswith(("/", "./", "../")):
            continue
        found.append(spec)
    return found


def rewrite_text(text: str) -> str:
    def repl(match: re.Match[str]) -> str:
        spec = match.group("spec")
        target = VENDOR.get(spec)
        if not target:
            return match.group(0)
        return f"{match.group('prefix')}{match.group('quote')}{target}{match.group('quote')}"

    return IMPORT_RE.sub(repl, text)


def rewrite_file(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    updated = rewrite_text(text)
    if updated != text:
        path.write_text(updated, encoding="utf-8")
    leftover = bare_specifiers(updated)
    return leftover


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print("Usage: rewrite_extension_imports.py <module.js> [...]", file=sys.stderr)
        return 2
    failed = False
    for raw in argv[1:]:
        path = Path(raw)
        leftover = rewrite_file(path)
        if leftover:
            failed = True
            print(f"{path}: unresolved bare specifier(s): {', '.join(sorted(set(leftover)))}", file=sys.stderr)
        else:
            print(f"{path}: imports rewritten to panel vendor files")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
