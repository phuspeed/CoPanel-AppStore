"""One-time pending ACTION store for human-in-the-loop confirmation."""
from __future__ import annotations

import secrets
import threading
import time
from typing import Any, Dict, List, Optional

_LOCK = threading.Lock()
_STORE: Dict[str, Dict[str, Any]] = {}
DEFAULT_TTL_SECONDS = 600  # 10 minutes


def create_pending(
    *,
    tool: str,
    args: Dict[str, Any],
    title: str,
    command_preview: str,
    risk: str = "medium",
    created_by: Optional[str] = None,
    ttl_seconds: int = DEFAULT_TTL_SECONDS,
    diff_preview: Optional[str] = None,
    working_directory: Optional[str] = None,
    reason: Optional[str] = None,
    auto_backup: bool = False,
) -> Dict[str, Any]:
    action_id = secrets.token_urlsafe(24)
    now = time.time()
    entry: Dict[str, Any] = {
        "action_id": action_id,
        "tool": tool,
        "args": args,
        "title": title,
        "command_preview": command_preview,
        "risk": risk,
        "created_by": created_by,
        "created_at": now,
        "expires_at": now + ttl_seconds,
        "diff_preview": diff_preview,
        "working_directory": working_directory,
        "reason": reason,
        "auto_backup": bool(auto_backup),
    }
    with _LOCK:
        _purge_expired_unlocked(now)
        _STORE[action_id] = entry
    public: Dict[str, Any] = {
        "action_id": action_id,
        "tool": tool,
        "args": args,
        "title": title,
        "command_preview": command_preview,
        "risk": risk,
    }
    if diff_preview is not None:
        public["diff_preview"] = diff_preview
    if working_directory:
        public["working_directory"] = working_directory
    if reason:
        public["reason"] = reason
    if auto_backup:
        public["auto_backup"] = True
    return public


def get_pending(action_id: str) -> Optional[Dict[str, Any]]:
    with _LOCK:
        _purge_expired_unlocked(time.time())
        entry = _STORE.get(action_id)
        return dict(entry) if entry else None


def consume_pending(
    action_id: str,
    *,
    username: Optional[str] = None,
) -> Optional[Dict[str, Any]]:
    """Return and remove a pending action (one-time use).

    If username is provided and the pending action was created by a
    different user, raises PermissionError without consuming the entry.
    """
    with _LOCK:
        _purge_expired_unlocked(time.time())
        entry = _STORE.get(action_id)
        if not entry:
            return None
        owner = entry.get("created_by")
        if username and owner and owner != username:
            raise PermissionError("Pending action belongs to another user.")
        _STORE.pop(action_id, None)
        return dict(entry)


def cancel_pending(
    action_id: str,
    *,
    username: Optional[str] = None,
) -> bool:
    with _LOCK:
        _purge_expired_unlocked(time.time())
        entry = _STORE.get(action_id)
        if not entry:
            return False
        owner = entry.get("created_by")
        if username and owner and owner != username:
            raise PermissionError("Pending action belongs to another user.")
        _STORE.pop(action_id, None)
        return True


def list_pending_for_user(username: Optional[str] = None) -> List[Dict[str, Any]]:
    with _LOCK:
        _purge_expired_unlocked(time.time())
        out = []
        for entry in _STORE.values():
            if username and entry.get("created_by") not in (None, username):
                continue
            item: Dict[str, Any] = {
                "action_id": entry["action_id"],
                "tool": entry["tool"],
                "args": entry["args"],
                "title": entry["title"],
                "command_preview": entry["command_preview"],
                "risk": entry["risk"],
                "expires_at": entry["expires_at"],
            }
            if entry.get("diff_preview") is not None:
                item["diff_preview"] = entry["diff_preview"]
            if entry.get("working_directory"):
                item["working_directory"] = entry["working_directory"]
            if entry.get("reason"):
                item["reason"] = entry["reason"]
            if entry.get("auto_backup"):
                item["auto_backup"] = True
            out.append(item)
        return out


def _purge_expired_unlocked(now: float) -> None:
    expired = [k for k, v in _STORE.items() if float(v.get("expires_at") or 0) < now]
    for k in expired:
        _STORE.pop(k, None)
