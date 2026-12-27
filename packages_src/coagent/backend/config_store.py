"""Persistent config storage for CoAgent (OpenAI-compatible endpoint)."""
from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any, Dict, Optional

STORE_PATH = Path(
    os.environ.get("COAGENT_CONFIG_PATH") or "/opt/copanel/config/coagent.json"
)

DEFAULT_CONFIG: Dict[str, Any] = {
    "base_url": "https://api.openai.com/v1",
    "api_key": "",
    "model": "gpt-4o-mini",
    "enabled": True,
    "max_tool_rounds": 8,
}


def _ensure_dir() -> None:
    STORE_PATH.parent.mkdir(parents=True, exist_ok=True)


def load_config() -> Dict[str, Any]:
    cfg = dict(DEFAULT_CONFIG)
    if STORE_PATH.is_file():
        try:
            raw = json.loads(STORE_PATH.read_text(encoding="utf-8"))
            if isinstance(raw, dict):
                cfg.update(raw)
        except Exception:
            pass
    if not cfg.get("api_key") and os.environ.get("COAGENT_API_KEY"):
        cfg["api_key"] = os.environ["COAGENT_API_KEY"]
    if not cfg.get("base_url") and os.environ.get("COAGENT_BASE_URL"):
        cfg["base_url"] = os.environ["COAGENT_BASE_URL"]
    if not cfg.get("model") and os.environ.get("COAGENT_MODEL"):
        cfg["model"] = os.environ["COAGENT_MODEL"]
    return cfg


def save_config(updates: Dict[str, Any]) -> Dict[str, Any]:
    current = load_config()
    if "base_url" in updates and updates["base_url"] is not None:
        current["base_url"] = str(updates["base_url"]).strip().rstrip("/")
    if "model" in updates and updates["model"] is not None:
        current["model"] = str(updates["model"]).strip() or "gpt-4o-mini"
    if "api_key" in updates and updates["api_key"] is not None:
        key = str(updates["api_key"]).strip()
        if key and not _looks_masked(key):
            current["api_key"] = key
    if "enabled" in updates and updates["enabled"] is not None:
        current["enabled"] = bool(updates["enabled"])
    if "max_tool_rounds" in updates and updates["max_tool_rounds"] is not None:
        current["max_tool_rounds"] = max(1, min(int(updates["max_tool_rounds"]), 12))

    _ensure_dir()
    payload = {
        "base_url": current["base_url"],
        "api_key": current["api_key"],
        "model": current["model"],
        "enabled": current["enabled"],
        "max_tool_rounds": current["max_tool_rounds"],
    }
    STORE_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    try:
        os.chmod(STORE_PATH, 0o600)
    except OSError:
        pass
    return current


def mask_api_key(key: str) -> str:
    key = key or ""
    if not key:
        return ""
    if len(key) <= 8:
        return "***"
    return f"{key[:4]}***{key[-4:]}"


def _looks_masked(key: str) -> bool:
    return "***" in key


def public_config(cfg: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    cfg = cfg or load_config()
    return {
        "base_url": cfg.get("base_url") or "",
        "api_key_masked": mask_api_key(cfg.get("api_key") or ""),
        "api_key_set": bool(cfg.get("api_key")),
        "model": cfg.get("model") or "",
        "enabled": bool(cfg.get("enabled", True)),
        "max_tool_rounds": int(cfg.get("max_tool_rounds") or 8),
    }
