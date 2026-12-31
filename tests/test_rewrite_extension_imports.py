import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def _load():
    path = ROOT / "scripts" / "rewrite_extension_imports.py"
    spec = importlib.util.spec_from_file_location("rewrite_extension_imports", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

def test_rewrites_jsx_runtime_to_vendor():
    mod = _load()
    src = 'import { jsx as a } from "react/jsx-runtime";\nimport { useState } from "react";\n'
    out = mod.rewrite_text(src)
    assert 'from "/assets/react-vendor.js"' in out
    assert "react/jsx-runtime" not in out
    assert mod.bare_specifiers(out) == []

def test_unknown_bare_specifier_is_reported(tmp_path):
    mod = _load()
    path = tmp_path / "module.js"
    path.write_text('import x from "some-lib";\n', encoding="utf-8")
    leftover = mod.rewrite_file(path)
    assert leftover == ["some-lib"]

def test_shipped_prebuilt_bundles_have_no_bare_imports():
    mod = _load()
    bundles = list(ROOT.glob("packages_src/*/frontend/dist/module.js"))
    assert bundles
    bad = []
    for bundle in bundles:
        leftover = mod.bare_specifiers(bundle.read_text(encoding="utf-8"))
        if leftover:
            bad.append((bundle.parent.parent.parent.name, leftover))
    assert bad == []
