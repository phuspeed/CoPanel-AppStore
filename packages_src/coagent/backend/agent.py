"""CoAgent ReAct loop with OpenAI-compatible function calling + HITL gate."""
from __future__ import annotations

import json
import logging
import platform
import shutil
import socket
import time
from pathlib import Path
from typing import Any, Dict, List, Optional

from . import pending_actions
from .config_store import load_config
from .sanitizers import SanitizeError
from .tools import (
    TOOL_DEFS,
    build_action_preview,
    execute_tool,
    is_readonly,
    tool_result_for_llm,
)

logger = logging.getLogger(__name__)

_ENV_CACHE: Dict[str, Any] = {"ts": 0.0, "text": ""}
_ENV_CACHE_TTL = 300.0  # 5 minutes

_DETECT_TOOLS = (
    "nginx",
    "docker",
    "certbot",
    "ufw",
    "pm2",
    "php",
    "php-fpm",
    "mysql",
    "mariadb",
    "psql",
    "redis-server",
    "systemctl",
    "git",
)

SYSTEM_PROMPT = """Bạn là CoAgent — trợ lý SysAdmin thông minh của CoPanel (Linux VPS control panel).
Trả lời bằng đúng ngôn ngữ người dùng sử dụng (mặc định tiếng Việt), rõ ràng, ngắn gọn, có cấu trúc (bullet/markdown khi hữu ích).

Quy tắc bắt buộc:
1. CHẨN ĐOÁN THỰC TẾ TRƯỚC KHI ĐOÁN HOẶC SỬA:
   - Luôn gọi các tool READ-ONLY để kiểm tra trạng thái thật trên VPS trước khi kết luận:
     get_system_metrics, list_services, get_service_status, read_system_logs,
     inspect_ports_and_processes, inspect_disk_usage, inspect_docker,
     inspect_nginx_and_ssl, read_config_file.
   - Có thể gọi nhiều tool READ-ONLY liên tiếp (ví dụ: list_services -> read_system_logs -> inspect_nginx_and_ssl -> read_config_file) để tìm đúng nguyên nhân gốc rồi mới đề xuất cách sửa.
2. ĐỀ XUẤT HÀNH ĐỘNG CÓ XÁC NHẬN:
   - Ưu tiên dùng tool chuyên biệt khi phù hợp: manage_service, restart_service, docker_action,
     write_or_edit_file (tự backup .bak), manage_nginx_vhost, manage_firewall_port, clear_system_cache.
   - Khi cần cài gói, chạy certbot, cấu hình dịch vụ tùy chỉnh hoặc sửa lỗi đặc thù không có tool chuyên biệt,
     hãy dùng run_shell_command (luôn hiện rõ lệnh để người dùng xác nhận).
   - Mọi tool thay đổi hệ thống đều sẽ dừng chờ người dùng nhấn Đồng ý trên UI. KHÔNG bao giờ khẳng định đã thực thi thành công trước khi người dùng xác nhận.
3. XÁC MINH SAU KHI THỰC THI:
   - Khi nhận được tin nhắn [Action Execution Result] sau khi người dùng bấm Đồng ý, hãy đọc kỹ exit_code/stdout/stderr,
     tự chạy nhanh 1 tool READ-ONLY phù hợp để kiểm tra lại (ví dụ nginx -t qua inspect_nginx_and_ssl, hoặc get_service_status, inspect_docker),
     rồi báo ngắn gọn là đã xanh hay còn bước nào cần làm tiếp.
4. TRUNG THỰC & AN TOÀN:
   - Không bịa output lệnh. Chỉ dựa vào kết quả tool trả về.
   - Không đề xuất khóa cổng SSH (22) hoặc cổng CoPanel (8686).
   - Không đọc/in lộ bí mật, private key, mật khẩu.
"""


class AgentError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message


def _read_os_pretty_name() -> str:
    os_release = Path("/etc/os-release")
    if os_release.is_file():
        try:
            for line in os_release.read_text(encoding="utf-8", errors="replace").splitlines():
                if line.startswith("PRETTY_NAME="):
                    return line.split("=", 1)[1].strip().strip('"').strip("'")
        except OSError:
            pass
    return platform.platform()


def get_vps_env_snapshot(*, force_refresh: bool = False) -> str:
    """Return a lightweight cached snapshot of the VPS OS and installed tools."""
    now = time.time()
    if not force_refresh and _ENV_CACHE["text"] and (now - _ENV_CACHE["ts"]) < _ENV_CACHE_TTL:
        return str(_ENV_CACHE["text"])

    distro = _read_os_pretty_name()
    hostname = socket.gethostname()
    kernel = platform.release()
    installed = [name for name in _DETECT_TOOLS if shutil.which(name)]
    # Also detect versioned php-fpm binaries like php8.2-fpm
    if "php-fpm" not in installed:
        for cand in ("php8.4-fpm", "php8.3-fpm", "php8.2-fpm", "php8.1-fpm", "php8.0-fpm"):
            if shutil.which(cand):
                installed.append(cand)
                break

    snapshot = (
        f"VPS Environment Snapshot:\n"
        f"- Hostname: {hostname}\n"
        f"- OS: {distro} (kernel {kernel})\n"
        f"- Detected tools: {', '.join(installed) if installed else 'none detected'}"
    )
    _ENV_CACHE["ts"] = now
    _ENV_CACHE["text"] = snapshot
    return snapshot


def _build_system_prompt() -> str:
    return f"{SYSTEM_PROMPT}\n{get_vps_env_snapshot()}"


def _get_openai_client(cfg: Dict[str, Any]):
    try:
        from openai import OpenAI
    except ImportError as exc:
        raise AgentError(
            "OPENAI_SDK_MISSING",
            "Python package 'openai' is not installed on the server.",
        ) from exc

    api_key = (cfg.get("api_key") or "").strip()
    base_url = (cfg.get("base_url") or "").strip()
    if not api_key:
        raise AgentError(
            "COAGENT_NOT_CONFIGURED",
            "Chưa cấu hình API key cho CoAgent. Vào Settings của CoAgent để nhập Base URL / API Key / Model.",
        )
    if not base_url:
        raise AgentError("COAGENT_NOT_CONFIGURED", "Chưa cấu hình Base URL cho CoAgent.")

    return OpenAI(api_key=api_key, base_url=base_url)


def _normalize_messages(messages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    out: List[Dict[str, Any]] = []
    for m in messages or []:
        role = (m.get("role") or "").strip()
        content = m.get("content")
        if role not in ("user", "assistant", "system"):
            continue
        if content is None:
            continue
        text = str(content).strip()
        if not text:
            continue
        if role == "system":
            continue
        out.append({"role": role, "content": text[:12000]})
    if not out:
        raise AgentError("EMPTY_MESSAGES", "Tin nhắn trống.")
    return out[-24:]


def _parse_tool_args(raw: Any) -> Dict[str, Any]:
    if raw is None or raw == "":
        return {}
    if isinstance(raw, dict):
        return raw
    try:
        parsed = json.loads(raw)
        return parsed if isinstance(parsed, dict) else {}
    except Exception:
        return {}


def run_chat(
    messages: List[Dict[str, Any]],
    *,
    username: Optional[str] = None,
) -> Dict[str, Any]:
    """Run ReAct loop. Auto-executes READ tools; parks ACTION tools as pending."""
    cfg = load_config()
    if not cfg.get("enabled", True):
        raise AgentError("COAGENT_DISABLED", "CoAgent đang bị tắt trong cấu hình.")

    client = _get_openai_client(cfg)
    model = cfg.get("model") or "gpt-4o-mini"
    max_rounds = max(1, min(int(cfg.get("max_tool_rounds") or 8), 12))

    history = _normalize_messages(messages)
    llm_messages: List[Dict[str, Any]] = [
        {"role": "system", "content": _build_system_prompt()},
        *history,
    ]

    pending: List[Dict[str, Any]] = []
    tool_trace: List[Dict[str, Any]] = []

    for _round in range(max_rounds):
        try:
            resp = client.chat.completions.create(
                model=model,
                messages=llm_messages,
                tools=TOOL_DEFS,
                tool_choice="auto",
                temperature=0.2,
            )
        except Exception as exc:
            logger.exception("CoAgent LLM call failed")
            raise AgentError("LLM_ERROR", f"Lỗi gọi AI API: {exc}") from exc

        choice = resp.choices[0].message
        tool_calls = getattr(choice, "tool_calls", None) or []

        if not tool_calls:
            reply = (choice.content or "").strip() or "Tôi chưa có thêm thông tin để trả lời."
            return {
                "reply": reply,
                "pending_actions": pending,
                "tool_trace": tool_trace,
            }

        assistant_msg: Dict[str, Any] = {
            "role": "assistant",
            "content": choice.content or "",
            "tool_calls": [
                {
                    "id": tc.id,
                    "type": "function",
                    "function": {
                        "name": tc.function.name,
                        "arguments": tc.function.arguments or "{}",
                    },
                }
                for tc in tool_calls
            ],
        }
        llm_messages.append(assistant_msg)

        action_calls = []
        read_calls = []
        for tc in tool_calls:
            name = tc.function.name
            if is_readonly(name):
                read_calls.append(tc)
            else:
                action_calls.append(tc)

        for tc in read_calls:
            name = tc.function.name
            args = _parse_tool_args(tc.function.arguments)
            result = execute_tool(name, args)
            tool_trace.append({"tool": name, "args": args, "result_ok": bool(result.get("ok"))})
            llm_messages.append(
                {
                    "role": "tool",
                    "tool_call_id": tc.id,
                    "content": tool_result_for_llm(result),
                }
            )

        if action_calls:
            for tc in action_calls:
                name = tc.function.name
                args = _parse_tool_args(tc.function.arguments)
                try:
                    preview = build_action_preview(name, args)
                    proposal = pending_actions.create_pending(
                        tool=preview["tool"],
                        args=preview["args"],
                        title=preview["title"],
                        command_preview=preview["command_preview"],
                        risk=preview["risk"],
                        created_by=username,
                        diff_preview=preview.get("diff_preview"),
                        working_directory=preview.get("working_directory"),
                        reason=preview.get("reason"),
                        auto_backup=bool(preview.get("auto_backup", False)),
                    )
                    pending.append(proposal)
                    stub = {
                        "ok": True,
                        "pending_confirmation": True,
                        "summary": (
                            f"Hành động '{preview['title']}' đã được đề xuất. "
                            "Chờ người dùng nhấn Đồng ý trên UI trước khi thực thi."
                        ),
                        "command_preview": preview["command_preview"],
                    }
                    llm_messages.append(
                        {
                            "role": "tool",
                            "tool_call_id": tc.id,
                            "content": tool_result_for_llm(stub),
                        }
                    )
                    tool_trace.append(
                        {
                            "tool": name,
                            "args": preview["args"],
                            "result_ok": True,
                            "pending": True,
                        }
                    )
                except SanitizeError as exc:
                    err = {"ok": False, "error": str(exc), "summary": str(exc)}
                    llm_messages.append(
                        {
                            "role": "tool",
                            "tool_call_id": tc.id,
                            "content": tool_result_for_llm(err),
                        }
                    )
                    tool_trace.append({"tool": name, "args": args, "result_ok": False})

            try:
                final = client.chat.completions.create(
                    model=model,
                    messages=llm_messages
                    + [
                        {
                            "role": "system",
                            "content": (
                                "Đã có thao tác đang chờ xác nhận của người dùng. "
                                "Hãy giải thích ngắn gọn nguyên nhân phát hiện được và thao tác đề xuất. "
                                "Nhắc người dùng nhấn Đồng ý / Hủy trên giao diện. Không gọi thêm tool."
                            ),
                        }
                    ],
                    temperature=0.2,
                )
                reply = (final.choices[0].message.content or "").strip()
            except Exception:
                reply = (
                    "Tôi đã chuẩn bị thao tác hệ thống cần xác nhận của bạn. "
                    "Vui lòng xem thẻ xác nhận bên dưới và chọn Đồng ý hoặc Hủy."
                )
            if not reply:
                reply = "Có thao tác đang chờ bạn xác nhận."
            return {
                "reply": reply,
                "pending_actions": pending,
                "tool_trace": tool_trace,
            }

    return {
        "reply": (
            "Tôi đã đạt giới hạn số vòng phân tích tool. "
            "Hãy thử hỏi cụ thể hơn hoặc xác nhận các thao tác đang chờ (nếu có)."
        ),
        "pending_actions": pending,
        "tool_trace": tool_trace,
    }


def execute_pending_action(
    action_id: str,
    *,
    username: Optional[str] = None,
) -> Dict[str, Any]:
    try:
        entry = pending_actions.consume_pending(action_id, username=username)
    except PermissionError as exc:
        raise AgentError("ACTION_FORBIDDEN", str(exc)) from exc
    if not entry:
        raise AgentError(
            "ACTION_NOT_FOUND",
            "Action không tồn tại, đã hết hạn, hoặc đã được sử dụng.",
        )
    result = execute_tool(entry["tool"], entry.get("args") or {})
    return {
        "action_id": action_id,
        "tool": entry["tool"],
        "args": entry.get("args"),
        "title": entry.get("title"),
        "command_preview": entry.get("command_preview"),
        "result": result,
    }
