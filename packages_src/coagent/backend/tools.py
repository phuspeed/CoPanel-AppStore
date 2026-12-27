"""Safe OS diagnostic and confirmed action tool wrappers for CoAgent."""
from __future__ import annotations

import difflib
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple

from .sanitizers import (
    SanitizeError,
    assert_firewall_port_safe,
    assert_path_readable,
    assert_path_writable,
    assert_shell_command_safe,
    classify_shell_risk,
    mask_inline_secrets,
    sanitize_abs_path,
    sanitize_container_name,
    sanitize_docker_inspect_action,
    sanitize_docker_write_action,
    sanitize_domain,
    sanitize_file_edit_mode,
    sanitize_firewall_action,
    sanitize_log_lines,
    sanitize_nginx_action,
    sanitize_port,
    sanitize_protocol,
    sanitize_service_action,
    sanitize_service_name,
    sanitize_service_state,
    truncate_text,
)

IS_WINDOWS = os.name == "nt"

# Tool metadata used by the agent + OpenAI function schemas
TOOL_DEFS: List[Dict[str, Any]] = [
    {
        "type": "function",
        "function": {
            "name": "get_system_metrics",
            "description": "Read current VPS CPU, RAM, SWAP, and disk usage percentages.",
            "parameters": {"type": "object", "properties": {}, "additionalProperties": False},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_service_status",
            "description": "Check systemd service status (e.g. nginx, mysql, docker).",
            "parameters": {
                "type": "object",
                "properties": {
                    "service_name": {
                        "type": "string",
                        "description": "Systemd unit name without .service suffix is OK.",
                    }
                },
                "required": ["service_name"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "read_system_logs",
            "description": "Read recent journalctl logs for a systemd service.",
            "parameters": {
                "type": "object",
                "properties": {
                    "service_name": {"type": "string"},
                    "lines": {
                        "type": "integer",
                        "description": "Number of log lines (default 50, max 200).",
                    },
                },
                "required": ["service_name"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "list_services",
            "description": "List systemd services filtered by state (failed, running, or all). Read-only.",
            "parameters": {
                "type": "object",
                "properties": {
                    "state": {
                        "type": "string",
                        "enum": ["failed", "running", "all"],
                        "description": "Filter services by state (default: failed).",
                    }
                },
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "inspect_ports_and_processes",
            "description": "Inspect listening TCP/UDP ports (ss -tulpn) and top CPU/RAM processes. Read-only.",
            "parameters": {
                "type": "object",
                "properties": {
                    "top_n": {
                        "type": "integer",
                        "description": "Number of top CPU/RAM processes to return (default 10, max 25).",
                    }
                },
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "inspect_disk_usage",
            "description": "Inspect disk usage (df -h), top largest directories (du -xh), and Docker disk usage (docker system df) if Docker is installed. Read-only.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {
                        "type": "string",
                        "description": "Absolute directory path to analyze (default '/').",
                    },
                    "max_depth": {
                        "type": "integer",
                        "description": "Directory depth for du (1 or 2, default 1).",
                    },
                },
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "inspect_docker",
            "description": "Inspect Docker containers (ps), container logs (logs), or Docker Compose projects (compose). Read-only.",
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": ["ps", "logs", "compose"],
                        "description": "ps: list all containers; logs: tail logs of a container; compose: list compose stacks.",
                    },
                    "container": {
                        "type": "string",
                        "description": "Container name or ID (required when action=logs).",
                    },
                    "lines": {
                        "type": "integer",
                        "description": "Number of log lines for action=logs (default 80, max 300).",
                    },
                },
                "required": ["action"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "inspect_nginx_and_ssl",
            "description": "Run nginx -t, list enabled Nginx vhosts, and inspect Certbot SSL certificates & expiry dates. Read-only.",
            "parameters": {"type": "object", "properties": {}, "additionalProperties": False},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "read_config_file",
            "description": "Read a text config or log file (e.g. Nginx vhost, systemd unit, docker-compose.yml). Sensitive credential files are blocked and inline secrets are masked. Read-only.",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {
                        "type": "string",
                        "description": "Absolute path of the file to read.",
                    },
                    "start_line": {
                        "type": "integer",
                        "description": "1-based start line (default 1).",
                    },
                    "max_lines": {
                        "type": "integer",
                        "description": "Maximum lines to return (default 150, max 300).",
                    },
                },
                "required": ["path"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "restart_service",
            "description": "Restart a systemd service. REQUIRES user confirmation before execution.",
            "parameters": {
                "type": "object",
                "properties": {"service_name": {"type": "string"}},
                "required": ["service_name"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "manage_service",
            "description": "Control a systemd service (start, stop, restart, reload, enable, disable). REQUIRES user confirmation.",
            "parameters": {
                "type": "object",
                "properties": {
                    "service_name": {"type": "string"},
                    "action": {
                        "type": "string",
                        "enum": ["start", "stop", "restart", "reload", "enable", "disable"],
                    },
                },
                "required": ["service_name", "action"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "docker_action",
            "description": (
                "Manage Docker containers, Compose stacks, or prune Build Cache / unused images "
                "(preserving stopped containers and volumes). REQUIRES user confirmation."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": [
                            "restart_container",
                            "start_container",
                            "stop_container",
                            "compose_up",
                            "compose_restart",
                            "prune_build_cache",
                            "prune_unused_images",
                        ],
                    },
                    "target": {
                        "type": "string",
                        "description": "Container name or ID (for restart/start/stop_container).",
                    },
                    "project_dir": {
                        "type": "string",
                        "description": "Absolute path to Docker Compose directory (for compose_up/compose_restart).",
                    },
                },
                "required": ["action"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "write_or_edit_file",
            "description": (
                "Create a new config/service/compose file or edit an existing one (replace or patch). "
                "Automatically creates a timestamped .bak backup before modifying an existing file. "
                "REQUIRES user confirmation with diff preview."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Absolute file path."},
                    "content": {
                        "type": "string",
                        "description": "Full file content (for mode=replace) or replacement snippet (for mode=patch).",
                    },
                    "mode": {
                        "type": "string",
                        "enum": ["replace", "patch"],
                        "description": "replace (create or overwrite full file) or patch (replace old_text with content).",
                    },
                    "old_text": {
                        "type": "string",
                        "description": "Exact existing text block to replace when mode=patch.",
                    },
                },
                "required": ["path", "content"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "run_shell_command",
            "description": (
                "Run a bash command on the VPS to install packages, configure services, run certbot, "
                "or perform custom repairs not covered by specialized tools. ALWAYS REQUIRES user confirmation."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {
                        "type": "string",
                        "description": "Exact bash command to execute.",
                    },
                    "working_directory": {
                        "type": "string",
                        "description": "Optional absolute working directory.",
                    },
                    "reason": {
                        "type": "string",
                        "description": "Short explanation of why this command is needed.",
                    },
                },
                "required": ["command"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "clear_system_cache",
            "description": "Drop Linux page cache / buffers to free RAM. REQUIRES user confirmation.",
            "parameters": {"type": "object", "properties": {}, "additionalProperties": False},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "manage_nginx_vhost",
            "description": (
                "Create/update/delete an Nginx reverse-proxy vhost for a domain pointing to a local port. "
                "Optionally issue Let's Encrypt SSL via certbot. REQUIRES user confirmation."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": ["create", "update", "delete"],
                        "description": "create|update|delete",
                    },
                    "domain": {"type": "string"},
                    "port": {
                        "type": "integer",
                        "description": "Upstream app port on 127.0.0.1 (e.g. 8000).",
                    },
                    "enable_ssl": {
                        "type": "boolean",
                        "description": "If true, attempt certbot SSL after create/update.",
                    },
                    "ssl_email": {
                        "type": "string",
                        "description": "Email for Let's Encrypt (required when enable_ssl=true).",
                    },
                },
                "required": ["action", "domain"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "manage_firewall_port",
            "description": (
                "Add or remove a UFW firewall rule for a port. "
                "REQUIRES user confirmation. Cannot deny/delete ports 22 or 8686."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "port": {"type": "integer"},
                    "protocol": {"type": "string", "enum": ["tcp", "udp"]},
                    "action": {"type": "string", "enum": ["allow", "deny", "delete"]},
                },
                "required": ["port", "action"],
                "additionalProperties": False,
            },
        },
    },
]

READ_ONLY_TOOLS = frozenset(
    {
        "get_system_metrics",
        "get_service_status",
        "read_system_logs",
        "list_services",
        "inspect_ports_and_processes",
        "inspect_disk_usage",
        "inspect_docker",
        "inspect_nginx_and_ssl",
        "read_config_file",
    }
)
ACTION_TOOLS = frozenset(
    {
        "restart_service",
        "manage_service",
        "docker_action",
        "write_or_edit_file",
        "run_shell_command",
        "clear_system_cache",
        "manage_nginx_vhost",
        "manage_firewall_port",
    }
)


def is_readonly(tool_name: str) -> bool:
    return tool_name in READ_ONLY_TOOLS


def _run(
    cmd: List[str],
    *,
    timeout: int = 60,
    cwd: Optional[str] = None,
) -> subprocess.CompletedProcess:
    return subprocess.run(
        cmd,
        shell=False,
        capture_output=True,
        text=True,
        timeout=timeout,
        cwd=cwd,
        check=False,
    )


def _run_privileged(
    cmd: List[str],
    *,
    timeout: int = 60,
    cwd: Optional[str] = None,
) -> subprocess.CompletedProcess:
    proc = _run(cmd, timeout=timeout, cwd=cwd)
    if proc.returncode == 0 or IS_WINDOWS:
        return proc
    sudo_bin = shutil.which("sudo")
    if sudo_bin:
        return _run([sudo_bin, "-n", *cmd], timeout=timeout, cwd=cwd)
    return proc


def _ok(summary: str, data: Any = None, **extra) -> Dict[str, Any]:
    out: Dict[str, Any] = {"ok": True, "summary": summary}
    if data is not None:
        out["data"] = data
    out.update(extra)
    return out


def _err(message: str, **extra) -> Dict[str, Any]:
    out: Dict[str, Any] = {"ok": False, "summary": message, "error": message}
    out.update(extra)
    return out


# ---------------------------------------------------------------------------
# READ tools
# ---------------------------------------------------------------------------


def get_system_metrics() -> Dict[str, Any]:
    try:
        from modules.system_monitor.logic import SystemMonitor

        cpu = SystemMonitor.get_cpu_usage()
        mem = SystemMonitor.get_memory_usage()
        disk = SystemMonitor.get_disk_usage()
        agg = disk.get("aggregate") or {}
        data = {
            "cpu_percent": cpu.get("percent"),
            "cpu_count": cpu.get("count"),
            "memory_percent": mem.get("percent"),
            "memory_used": mem.get("used"),
            "memory_total": mem.get("total"),
            "memory_available": mem.get("available"),
            "swap_percent": (mem.get("swap") or {}).get("percent"),
            "swap_used": (mem.get("swap") or {}).get("used"),
            "swap_total": (mem.get("swap") or {}).get("total"),
            "disk_percent": agg.get("percent"),
            "disk_used": agg.get("used"),
            "disk_total": agg.get("total"),
            "disk_free": agg.get("free"),
        }
        summary = (
            f"CPU {data.get('cpu_percent')}%, "
            f"RAM {data.get('memory_percent')}%, "
            f"SWAP {data.get('swap_percent')}%, "
            f"Disk {data.get('disk_percent')}%"
        )
        return _ok(summary, data)
    except Exception as exc:
        return _err(f"Failed to read system metrics: {exc}")


def get_service_status(service_name: str) -> Dict[str, Any]:
    try:
        svc = sanitize_service_name(service_name)
    except SanitizeError as exc:
        return _err(str(exc))

    if IS_WINDOWS:
        return _ok(
            f"Service {svc} appears active (mock)",
            {"service": svc, "active": "active", "status_text": f"mock status for {svc}"},
            command_preview=f"systemctl status {svc} --no-pager -l",
        )

    active = _run(["systemctl", "is-active", svc], timeout=15)
    status = _run(["systemctl", "status", svc, "--no-pager", "-l"], timeout=20)
    text = truncate_text((status.stdout or status.stderr or "").strip(), 6000)
    state = (active.stdout or "").strip() or "unknown"
    return _ok(
        f"Service {svc} is {state}",
        {"service": svc, "active": state, "status_text": text},
    )


def read_system_logs(service_name: str, lines: int = 50) -> Dict[str, Any]:
    try:
        svc = sanitize_service_name(service_name)
        n = sanitize_log_lines(lines)
    except SanitizeError as exc:
        return _err(str(exc))

    if IS_WINDOWS:
        return _ok(
            f"Mock logs for {svc}",
            {"service": svc, "lines": n, "logs": f"[mock] recent logs for {svc}"},
        )

    proc = _run(
        ["journalctl", "-u", svc, "-n", str(n), "--no-pager", "-o", "short-iso"],
        timeout=30,
    )
    text = truncate_text((proc.stdout or proc.stderr or "").strip(), 8000)
    if proc.returncode != 0 and not text:
        candidates = {
            "nginx": ["/var/log/nginx/error.log", "/var/log/nginx/access.log"],
            "apache2": ["/var/log/apache2/error.log"],
            "httpd": ["/var/log/httpd/error_log"],
        }
        for path in candidates.get(svc, []):
            p = Path(path)
            if p.is_file():
                try:
                    content = p.read_text(encoding="utf-8", errors="replace").splitlines()
                    text = truncate_text("\n".join(content[-n:]), 8000)
                    break
                except OSError:
                    continue
        if not text:
            return _err(f"Could not read logs for {svc}: {proc.stderr or 'unknown error'}")

    return _ok(f"Fetched last {n} log lines for {svc}", {"service": svc, "lines": n, "logs": text})


def list_services(state: str = "failed") -> Dict[str, Any]:
    try:
        st = sanitize_service_state(state)
    except SanitizeError as exc:
        return _err(str(exc))

    if IS_WINDOWS:
        return _ok(f"Found 0 {st} services (mock)", {"state": st, "count": 0, "services": []})

    if st == "failed":
        cmd = ["systemctl", "--failed", "--type=service", "--no-pager", "--no-legend", "--plain"]
    elif st == "running":
        cmd = ["systemctl", "list-units", "--type=service", "--state=running", "--no-pager", "--no-legend", "--plain"]
    else:
        cmd = ["systemctl", "list-units", "--type=service", "--all", "--no-pager", "--no-legend", "--plain"]

    try:
        proc = _run(cmd, timeout=20)
    except Exception as exc:
        return _err(f"Failed to list systemd services: {exc}")

    if proc.returncode != 0 and not (proc.stdout or "").strip():
        return _err(f"systemctl failed: {truncate_text(proc.stderr or proc.stdout, 1500)}")

    services: List[Dict[str, str]] = []
    for raw_line in (proc.stdout or "").splitlines():
        line = raw_line.strip()
        if not line:
            continue
        parts = line.split(None, 4)
        if len(parts) < 4:
            continue
        services.append(
            {
                "unit": parts[0],
                "load": parts[1],
                "active": parts[2],
                "sub": parts[3],
                "description": parts[4] if len(parts) > 4 else "",
            }
        )

    capped = services[:80]
    return _ok(
        f"Found {len(services)} {st} systemd service(s)",
        {
            "state": st,
            "count": len(services),
            "truncated": len(services) > len(capped),
            "services": capped,
        },
    )


def inspect_ports_and_processes(top_n: int = 10) -> Dict[str, Any]:
    try:
        n = max(1, min(int(top_n or 10), 25))
    except (TypeError, ValueError):
        n = 10

    if IS_WINDOWS:
        return _ok("Mock ports and processes", {"ports": "", "top_cpu": [], "top_mem": []})

    ports_out = ""
    ports_tool = "ss"
    if shutil.which("ss"):
        proc = _run_privileged(["ss", "-tulpn"], timeout=15)
        ports_out = truncate_text((proc.stdout or proc.stderr or "").strip(), 4000)
    elif shutil.which("netstat"):
        ports_tool = "netstat"
        proc = _run_privileged(["netstat", "-tulpn"], timeout=15)
        ports_out = truncate_text((proc.stdout or proc.stderr or "").strip(), 4000)
    else:
        ports_tool = "unavailable"
        ports_out = "Neither ss nor netstat is installed."

    def _top_ps(sort_key: str) -> List[str]:
        p = _run(
            ["ps", "-eo", "pid,ppid,user,%cpu,%mem,comm,args", f"--sort={sort_key}"],
            timeout=15,
        )
        lines = [ln.strip() for ln in (p.stdout or "").splitlines() if ln.strip()]
        return [ln[:220] for ln in lines[: n + 1]]

    top_cpu = _top_ps("-%cpu")
    top_mem = _top_ps("-%mem")
    listening_lines = max(0, len([ln for ln in ports_out.splitlines() if ln.strip()]) - 1)
    return _ok(
        f"Inspected {listening_lines} listening socket line(s) via {ports_tool} and top {n} CPU/RAM processes",
        {
            "ports_tool": ports_tool,
            "listening_ports": ports_out,
            "top_cpu": top_cpu,
            "top_mem": top_mem,
        },
    )


def inspect_disk_usage(path: str = "/", max_depth: int = 1) -> Dict[str, Any]:
    try:
        target = sanitize_abs_path(path or "/")
    except SanitizeError as exc:
        return _err(str(exc))

    try:
        depth = max(1, min(int(max_depth or 1), 2))
    except (TypeError, ValueError):
        depth = 1

    if IS_WINDOWS:
        return _ok("Mock disk usage", {"path": target, "df": "", "du": [], "docker": None})

    df_proc = _run(["df", "-h", "--output=source,fstype,size,used,avail,pcent,target"], timeout=15)
    if df_proc.returncode != 0:
        df_proc = _run(["df", "-h"], timeout=15)
    df_text = truncate_text((df_proc.stdout or df_proc.stderr or "").strip(), 3000)

    du_entries: List[Dict[str, str]] = []
    du_error = ""
    try:
        du_proc = _run(
            ["du", "-xh", f"--max-depth={depth}", target],
            timeout=25,
        )
        raw_rows: List[Tuple[float, str, str]] = []
        for ln in (du_proc.stdout or "").splitlines():
            parts = ln.split("\t", 1)
            if len(parts) != 2:
                continue
            size_str, dir_path = parts[0].strip(), parts[1].strip()
            raw_rows.append((_human_size_to_bytes(size_str), size_str, dir_path))
        raw_rows.sort(key=lambda item: item[0], reverse=True)
        for _, size_str, dir_path in raw_rows[:20]:
            du_entries.append({"size": size_str, "path": dir_path})
        if du_proc.returncode != 0 and not du_entries:
            du_error = truncate_text((du_proc.stderr or "").strip(), 400)
    except subprocess.TimeoutExpired:
        du_error = f"du timed out after 25s on {target}"
    except Exception as exc:
        du_error = str(exc)

    docker_info: Dict[str, Any] = {"available": False, "items": []}
    docker_bin = shutil.which("docker")
    if docker_bin:
        try:
            dproc = _run([docker_bin, "system", "df", "--format", "{{json .}}"], timeout=20)
            if dproc.returncode == 0:
                items = []
                for ln in (dproc.stdout or "").splitlines():
                    ln = ln.strip()
                    if not ln:
                        continue
                    try:
                        items.append(json.loads(ln))
                    except Exception:
                        continue
                docker_info = {"available": True, "items": items}
            else:
                docker_info = {
                    "available": False,
                    "error": truncate_text((dproc.stderr or dproc.stdout or "").strip(), 400),
                    "items": [],
                }
        except Exception as exc:
            docker_info = {"available": False, "error": str(exc), "items": []}

    summary_parts = [f"Analyzed disk usage at {target} ({len(du_entries)} top dirs)"]
    if docker_info.get("available"):
        summary_parts.append(f"Docker df: {len(docker_info['items'])} categories")
    return _ok(
        "; ".join(summary_parts),
        {
            "path": target,
            "df": df_text,
            "du": du_entries,
            "du_error": du_error or None,
            "docker": docker_info,
        },
    )


def _human_size_to_bytes(val: str) -> float:
    m = re.match(r"^([0-9]+(?:\.[0-9]+)?)\s*([KMGTP]?)(?:i?B)?$", (val or "").strip(), re.I)
    if not m:
        return 0.0
    num = float(m.group(1))
    unit = m.group(2).upper()
    mult = {"": 1, "K": 1024, "M": 1024**2, "G": 1024**3, "T": 1024**4, "P": 1024**5}.get(unit, 1)
    return num * mult


def inspect_docker(
    action: str = "ps",
    container: Optional[str] = None,
    lines: int = 80,
) -> Dict[str, Any]:
    try:
        act = sanitize_docker_inspect_action(action)
    except SanitizeError as exc:
        return _err(str(exc))

    docker_bin = shutil.which("docker")
    if not docker_bin:
        return _ok(
            "Docker is not installed on this VPS.",
            {"available": False, "action": act},
        )

    if act == "ps":
        proc = _run([docker_bin, "ps", "-a", "--format", "{{json .}}"], timeout=20)
        if proc.returncode != 0:
            return _err(
                f"docker ps failed (daemon stopped or permission denied): {truncate_text(proc.stderr or proc.stdout, 1000)}"
            )
        containers: List[Dict[str, Any]] = []
        unhealthy: List[str] = []
        for ln in (proc.stdout or "").splitlines():
            ln = ln.strip()
            if not ln:
                continue
            try:
                obj = json.loads(ln)
            except Exception:
                continue
            status_str = str(obj.get("Status") or "")
            state_str = str(obj.get("State") or "").lower()
            name = str(obj.get("Names") or obj.get("ID") or "")
            flagged = (
                state_str in ("exited", "restarting", "dead", "paused")
                or "unhealthy" in status_str.lower()
                or "restarting" in status_str.lower()
            )
            if flagged:
                unhealthy.append(f"{name} ({status_str or state_str})")
            containers.append(
                {
                    "id": obj.get("ID"),
                    "name": name,
                    "image": obj.get("Image"),
                    "state": obj.get("State"),
                    "status": status_str,
                    "ports": obj.get("Ports"),
                    "needs_attention": flagged,
                }
            )
        return _ok(
            f"Found {len(containers)} container(s), {len(unhealthy)} needing attention",
            {
                "available": True,
                "action": "ps",
                "count": len(containers),
                "attention": unhealthy,
                "containers": containers[:60],
            },
        )

    if act == "logs":
        if not container:
            return _err("container parameter is required when action=logs.")
        try:
            cname = sanitize_container_name(container)
        except SanitizeError as exc:
            return _err(str(exc))
        n = sanitize_log_lines(lines, default=80, max_lines=300)
        proc = _run([docker_bin, "logs", "--tail", str(n), cname], timeout=25)
        combined = "\n".join(p for p in ((proc.stdout or "").strip(), (proc.stderr or "").strip()) if p)
        if proc.returncode != 0 and not combined:
            return _err(f"docker logs failed for {cname}: {truncate_text(proc.stderr or proc.stdout, 1000)}")
        return _ok(
            f"Fetched last {n} log lines for container {cname}",
            {
                "available": True,
                "action": "logs",
                "container": cname,
                "lines": n,
                "logs": truncate_text(combined, 8000),
            },
        )

    # compose
    proc = _run([docker_bin, "compose", "ls", "--format", "json"], timeout=20)
    if proc.returncode == 0:
        raw = (proc.stdout or "").strip()
        try:
            projects = json.loads(raw) if raw else []
        except Exception:
            projects = raw
        return _ok(
            f"Listed Docker Compose projects ({len(projects) if isinstance(projects, list) else 'raw'})",
            {"available": True, "action": "compose", "projects": projects},
        )
    fallback = _run([docker_bin, "compose", "ls"], timeout=20)
    if fallback.returncode != 0:
        return _err(
            f"docker compose ls failed: {truncate_text(fallback.stderr or fallback.stdout, 1000)}"
        )
    return _ok(
        "Listed Docker Compose projects (text)",
        {"available": True, "action": "compose", "output": truncate_text(fallback.stdout, 4000)},
    )


def inspect_nginx_and_ssl() -> Dict[str, Any]:
    if IS_WINDOWS:
        return _ok("Mock nginx & SSL status", {"nginx_installed": False, "vhosts": [], "certificates": []})

    nginx_bin = shutil.which("nginx")
    nginx_ok = False
    nginx_test_output = ""
    if nginx_bin:
        proc = _run_privileged([nginx_bin, "-t"], timeout=20)
        nginx_ok = proc.returncode == 0
        nginx_test_output = truncate_text(
            "\n".join(p for p in ((proc.stdout or "").strip(), (proc.stderr or "").strip()) if p),
            3000,
        )

    vhosts: List[Dict[str, str]] = []
    for folder in (Path("/etc/nginx/sites-enabled"), Path("/etc/nginx/conf.d")):
        if folder.is_dir():
            try:
                for entry in sorted(folder.iterdir()):
                    if entry.name.startswith("."):
                        continue
                    target = ""
                    try:
                        if entry.is_symlink():
                            target = str(entry.resolve())
                    except OSError:
                        target = "broken-symlink"
                    vhosts.append(
                        {
                            "name": entry.name,
                            "path": str(entry),
                            "target": target,
                        }
                    )
            except OSError:
                pass

    certbot_bin = shutil.which("certbot")
    certs: List[Dict[str, Any]] = []
    certbot_raw = ""
    if certbot_bin:
        cproc = _run_privileged([certbot_bin, "certificates"], timeout=30)
        certbot_raw = truncate_text((cproc.stdout or cproc.stderr or "").strip(), 4000)
        certs = _parse_certbot_certificates(cproc.stdout or "")

    summary = (
        f"Nginx: {'OK' if nginx_ok else ('not installed' if not nginx_bin else 'CONFIG ERROR')}, "
        f"{len(vhosts)} vhost(s), {len(certs)} certbot cert(s)"
    )
    return _ok(
        summary,
        {
            "nginx_installed": bool(nginx_bin),
            "nginx_test_ok": nginx_ok,
            "nginx_test_output": nginx_test_output,
            "vhosts": vhosts[:80],
            "certbot_installed": bool(certbot_bin),
            "certificates": certs,
            "certbot_raw": certbot_raw if not certs else "",
        },
    )


def _parse_certbot_certificates(output: str) -> List[Dict[str, Any]]:
    certs: List[Dict[str, Any]] = []
    current: Optional[Dict[str, Any]] = None
    for raw_line in (output or "").splitlines():
        line = raw_line.strip()
        if line.startswith("Certificate Name:"):
            if current:
                certs.append(current)
            current = {"name": line.split(":", 1)[1].strip()}
        elif current is not None:
            if line.startswith("Domains:"):
                current["domains"] = line.split(":", 1)[1].strip().split()
            elif line.startswith("Expiry Date:"):
                val = line.split(":", 1)[1].strip()
                current["expiry"] = val
                m_days = re.search(r"VALID:\s*(\d+)\s*days?", val, re.I)
                if m_days:
                    current["days_remaining"] = int(m_days.group(1))
                    current["valid"] = True
                elif "INVALID" in val.upper() or "EXPIRED" in val.upper():
                    current["days_remaining"] = 0
                    current["valid"] = False
            elif line.startswith("Certificate Path:"):
                current["cert_path"] = line.split(":", 1)[1].strip()
    if current:
        certs.append(current)
    return certs


def read_config_file(path: str, start_line: int = 1, max_lines: int = 150) -> Dict[str, Any]:
    try:
        norm = assert_path_readable(path)
    except SanitizeError as exc:
        return _err(str(exc))

    try:
        start = max(1, int(start_line or 1))
    except (TypeError, ValueError):
        start = 1
    try:
        limit = max(1, min(int(max_lines or 150), 300))
    except (TypeError, ValueError):
        limit = 150

    p = Path(norm)
    if not p.exists():
        return _err(f"File not found: {norm}")
    if not p.is_file():
        return _err(f"Not a regular file: {norm}")

    try:
        with p.open("rb") as fh:
            head = fh.read(4096)
            if b"\x00" in head:
                return _err(f"Refusing to read binary file: {norm}")
        raw_text = p.read_text(encoding="utf-8", errors="replace")
    except PermissionError:
        # Fallback via privileged cat for root-owned configs like /etc/nginx
        proc = _run_privileged(["cat", norm], timeout=15)
        if proc.returncode != 0:
            return _err(f"Permission denied reading {norm}: {truncate_text(proc.stderr, 400)}")
        raw_text = proc.stdout or ""
        if "\x00" in raw_text[:4096]:
            return _err(f"Refusing to read binary file: {norm}")
    except OSError as exc:
        return _err(f"Failed to read {norm}: {exc}")

    all_lines = raw_text.splitlines()
    total_lines = len(all_lines)
    slice_lines = all_lines[start - 1 : start - 1 + limit]
    end_line = start - 1 + len(slice_lines)
    masked_text = mask_inline_secrets("\n".join(slice_lines))
    numbered = "\n".join(
        f"{idx}: {ln}" for idx, ln in enumerate(masked_text.splitlines(), start=start)
    )
    return _ok(
        f"Read lines {start}-{end_line} of {total_lines} from {norm}",
        {
            "path": norm,
            "start_line": start,
            "end_line": end_line,
            "total_lines": total_lines,
            "truncated": end_line < total_lines,
            "content": truncate_text(numbered, 10000),
        },
    )


# ---------------------------------------------------------------------------
# ACTION tools (execute only after HITL confirmation)
# ---------------------------------------------------------------------------


def preview_restart_service(service_name: str) -> Tuple[Dict[str, Any], str, str]:
    svc = sanitize_service_name(service_name)
    args = {"service_name": svc}
    preview = f"systemctl restart {svc}"
    title = f"Restart service '{svc}'"
    return args, title, preview


def restart_service(service_name: str) -> Dict[str, Any]:
    return manage_service(service_name, "restart")


def preview_manage_service(service_name: str, action: str) -> Tuple[Dict[str, Any], str, str]:
    svc = sanitize_service_name(service_name)
    act = sanitize_service_action(action)
    args = {"service_name": svc, "action": act}
    preview = f"systemctl {act} {svc}"
    title = f"{act.title()} service '{svc}'"
    return args, title, preview


def manage_service(service_name: str, action: str) -> Dict[str, Any]:
    try:
        svc = sanitize_service_name(service_name)
        act = sanitize_service_action(action)
    except SanitizeError as exc:
        return _err(str(exc))

    if IS_WINDOWS:
        return _ok(f"Executed systemctl {act} {svc} (mock)", {"service": svc, "action": act}, exit_code=0)

    proc = _run_privileged(["systemctl", act, svc], timeout=90)
    stdout = truncate_text((proc.stdout or "").strip(), 2000)
    stderr = truncate_text((proc.stderr or "").strip(), 2000)
    if proc.returncode != 0:
        return _err(
            f"Failed to {act} {svc}: {stderr or stdout or 'unknown error'}",
            exit_code=proc.returncode,
            stdout=stdout,
            stderr=stderr,
        )
    active = _run(["systemctl", "is-active", svc], timeout=15)
    state = (active.stdout or "").strip() or "unknown"
    return _ok(
        f"systemctl {act} {svc} succeeded; active={state}",
        {"service": svc, "action": act, "active": state},
        exit_code=0,
        stdout=stdout,
        stderr=stderr,
    )


def preview_docker_action(
    action: str,
    target: Optional[str] = None,
    project_dir: Optional[str] = None,
) -> Tuple[Dict[str, Any], str, str]:
    act = sanitize_docker_write_action(action)
    args: Dict[str, Any] = {"action": act}
    if act in ("restart_container", "start_container", "stop_container"):
        if not target:
            raise SanitizeError(f"target container is required for {act}.")
        cname = sanitize_container_name(target)
        args["target"] = cname
        verb = act.split("_")[0]
        return args, f"Docker {verb} container '{cname}'", f"docker {verb} {cname}"
    if act in ("compose_up", "compose_restart"):
        if not project_dir:
            raise SanitizeError(f"project_dir is required for {act}.")
        pdir = sanitize_abs_path(project_dir)
        args["project_dir"] = pdir
        if act == "compose_up":
            return args, f"Docker Compose up in '{pdir}'", f"cd {pdir} && docker compose up -d"
        return args, f"Docker Compose restart in '{pdir}'", f"cd {pdir} && docker compose restart"
    if act == "prune_build_cache":
        return args, "Prune Docker Build Cache", "docker builder prune -af"
    # prune_unused_images
    return (
        args,
        "Prune unused Docker images (keeps stopped containers & volumes)",
        "docker image prune -af  # preserves stopped containers and volumes",
    )


def docker_action(
    action: str,
    target: Optional[str] = None,
    project_dir: Optional[str] = None,
) -> Dict[str, Any]:
    try:
        args, _, _ = preview_docker_action(action, target=target, project_dir=project_dir)
    except SanitizeError as exc:
        return _err(str(exc))

    docker_bin = shutil.which("docker")
    if not docker_bin:
        return _err("Docker is not installed on this VPS.")

    act = args["action"]
    cwd: Optional[str] = None
    if act == "restart_container":
        cmd = [docker_bin, "restart", args["target"]]
    elif act == "start_container":
        cmd = [docker_bin, "start", args["target"]]
    elif act == "stop_container":
        cmd = [docker_bin, "stop", args["target"]]
    elif act == "compose_up":
        cwd = args["project_dir"]
        if not Path(cwd).is_dir():
            return _err(f"Compose project directory does not exist: {cwd}")
        cmd = [docker_bin, "compose", "up", "-d"]
    elif act == "compose_restart":
        cwd = args["project_dir"]
        if not Path(cwd).is_dir():
            return _err(f"Compose project directory does not exist: {cwd}")
        cmd = [docker_bin, "compose", "restart"]
    elif act == "prune_build_cache":
        cmd = [docker_bin, "builder", "prune", "-af"]
    else:
        cmd = [docker_bin, "image", "prune", "-af"]

    proc = _run(cmd, timeout=180, cwd=cwd)
    stdout = truncate_text((proc.stdout or "").strip(), 4000)
    stderr = truncate_text((proc.stderr or "").strip(), 2000)
    if proc.returncode != 0:
        return _err(
            f"Docker action '{act}' failed: {stderr or stdout or 'unknown error'}",
            exit_code=proc.returncode,
            stdout=stdout,
            stderr=stderr,
        )
    return _ok(
        f"Docker action '{act}' completed successfully.",
        {"action": act, "target": args.get("target"), "project_dir": cwd},
        exit_code=0,
        stdout=stdout,
        stderr=stderr,
    )


def _read_existing_file_text(path: Path) -> Optional[str]:
    if not path.exists():
        return None
    try:
        return path.read_text(encoding="utf-8", errors="replace")
    except PermissionError:
        proc = _run_privileged(["cat", str(path)], timeout=15)
        if proc.returncode == 0:
            return proc.stdout or ""
        raise


def _compute_new_file_content(
    norm_path: str,
    content: str,
    mode: str,
    old_text: Optional[str],
) -> Tuple[Optional[str], str]:
    p = Path(norm_path)
    existing = _read_existing_file_text(p)
    if mode == "patch":
        if existing is None:
            raise SanitizeError(f"Cannot patch non-existent file: {norm_path}")
        if not old_text:
            raise SanitizeError("old_text is required when mode=patch.")
        count = existing.count(old_text)
        if count == 0:
            raise SanitizeError("old_text was not found in the target file.")
        if count > 1:
            raise SanitizeError(
                f"old_text matched {count} times; provide more surrounding context so patch is unambiguous."
            )
        new_text = existing.replace(old_text, content, 1)
        return existing, new_text
    return existing, content


def preview_write_or_edit_file(
    path: str,
    content: str,
    mode: str = "replace",
    old_text: Optional[str] = None,
) -> Tuple[Dict[str, Any], str, str, Dict[str, Any]]:
    norm = assert_path_writable(path)
    edit_mode = sanitize_file_edit_mode(mode)
    if content is None:
        raise SanitizeError("content is required.")
    existing, new_text = _compute_new_file_content(norm, str(content), edit_mode, old_text)

    args: Dict[str, Any] = {
        "path": norm,
        "content": str(content),
        "mode": edit_mode,
    }
    if old_text is not None:
        args["old_text"] = old_text

    if existing is not None:
        diff_lines = list(
            difflib.unified_diff(
                existing.splitlines(keepends=True),
                new_text.splitlines(keepends=True),
                fromfile=f"{norm} (current)",
                tofile=f"{norm} (proposed)",
                n=3,
            )
        )
        diff_preview = truncate_text("".join(diff_lines) or "(no changes)", 8000)
        title = f"Edit file '{norm}' (auto-backup .bak)"
        command_preview = f"cp -p {norm} {norm}.coagent.<timestamp>.bak && write {norm}"
        extra = {"diff_preview": diff_preview, "auto_backup": True}
    else:
        diff_preview = truncate_text(new_text, 8000)
        title = f"Create new file '{norm}'"
        command_preview = f"write {norm} ({len(new_text.encode('utf-8'))} bytes)"
        extra = {"diff_preview": diff_preview, "auto_backup": False}
    return args, title, command_preview, extra


def write_or_edit_file(
    path: str,
    content: str,
    mode: str = "replace",
    old_text: Optional[str] = None,
) -> Dict[str, Any]:
    try:
        norm = assert_path_writable(path)
        edit_mode = sanitize_file_edit_mode(mode)
        existing, new_text = _compute_new_file_content(norm, str(content), edit_mode, old_text)
    except SanitizeError as exc:
        return _err(str(exc))
    except Exception as exc:
        return _err(f"Failed preparing edit for {path}: {exc}")

    target = Path(norm)
    backup_path: Optional[str] = None
    ts = time.strftime("%Y%m%d_%H%M%S")

    if existing is not None:
        bak = Path(f"{norm}.coagent.{ts}.bak")
        try:
            shutil.copy2(target, bak)
            backup_path = str(bak)
        except PermissionError:
            cp_proc = _run_privileged(["cp", "-p", norm, str(bak)], timeout=20)
            if cp_proc.returncode != 0:
                return _err(f"Failed creating backup {bak}: {truncate_text(cp_proc.stderr, 800)}")
            backup_path = str(bak)
        except OSError as exc:
            return _err(f"Failed creating backup {bak}: {exc}")

    try:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(new_text, encoding="utf-8")
    except PermissionError:
        tmp_path: Optional[Path] = None
        try:
            with tempfile.NamedTemporaryFile("w", encoding="utf-8", delete=False, prefix="coagent_edit_") as tf:
                tf.write(new_text)
                tmp_path = Path(tf.name)
            _run_privileged(["mkdir", "-p", str(target.parent)], timeout=15)
            inst = _run_privileged(["install", "-m", "644", str(tmp_path), norm], timeout=20)
            if inst.returncode != 0:
                return _err(f"Failed writing {norm}: {truncate_text(inst.stderr or inst.stdout, 1000)}")
        finally:
            if tmp_path is not None:
                try:
                    tmp_path.unlink(missing_ok=True)
                except OSError:
                    pass
    except OSError as exc:
        return _err(f"Failed writing {norm}: {exc}")

    nbytes = len(new_text.encode("utf-8"))
    msg = f"Wrote {nbytes} bytes to {norm}"
    if backup_path:
        msg += f" (backup saved at {backup_path})"
    return _ok(
        msg,
        {"path": norm, "bytes_written": nbytes, "backup_path": backup_path},
        backup_path=backup_path,
        exit_code=0,
    )


def preview_run_shell_command(
    command: str,
    working_directory: Optional[str] = None,
    reason: str = "",
) -> Tuple[Dict[str, Any], str, str, Dict[str, Any]]:
    cmd = assert_shell_command_safe(command)
    cwd: Optional[str] = None
    if working_directory:
        cwd = sanitize_abs_path(working_directory)
    clean_reason = (reason or "").strip()[:300]
    args: Dict[str, Any] = {"command": cmd}
    if cwd:
        args["working_directory"] = cwd
    if clean_reason:
        args["reason"] = clean_reason
    risk = classify_shell_risk(cmd)
    title = clean_reason or "Run shell command on VPS"
    preview = f"(cd {cwd}) $ {cmd}" if cwd else cmd
    extra = {
        "risk": risk,
        "working_directory": cwd,
        "reason": clean_reason or None,
    }
    return args, title, preview, extra


def run_shell_command(
    command: str,
    working_directory: Optional[str] = None,
    reason: str = "",
) -> Dict[str, Any]:
    try:
        cmd = assert_shell_command_safe(command)
        cwd = sanitize_abs_path(working_directory) if working_directory else None
    except SanitizeError as exc:
        return _err(str(exc))

    if cwd and not Path(cwd).is_dir():
        return _err(f"Working directory does not exist: {cwd}")

    if IS_WINDOWS:
        return _ok(f"Executed command (mock): {cmd}", {"command": cmd}, exit_code=0, stdout="", stderr="")

    try:
        proc = subprocess.run(
            ["/bin/bash", "-lc", cmd],
            cwd=cwd,
            capture_output=True,
            text=True,
            timeout=120,
            check=False,
        )
    except subprocess.TimeoutExpired:
        return _err("Command timed out after 120 seconds.", exit_code=124)
    except Exception as exc:
        return _err(f"Failed executing command: {exc}", exit_code=1)

    stdout = truncate_text((proc.stdout or "").strip(), 6000)
    stderr = truncate_text((proc.stderr or "").strip(), 4000)
    if proc.returncode != 0:
        return _err(
            f"Command exited with code {proc.returncode}: {stderr or stdout or 'no output'}",
            exit_code=proc.returncode,
            stdout=stdout,
            stderr=stderr,
            working_directory=cwd,
        )
    summary = f"Command exited with code 0."
    if stdout:
        first_line = stdout.splitlines()[0][:140]
        summary = f"Command succeeded (exit 0): {first_line}"
    return _ok(
        summary,
        {"command": cmd, "working_directory": cwd, "reason": (reason or "").strip()[:300]},
        exit_code=0,
        stdout=stdout,
        stderr=stderr,
    )


def preview_clear_system_cache() -> Tuple[Dict[str, Any], str, str]:
    return (
        {},
        "Clear system page cache (drop_caches)",
        "sync; echo 3 > /proc/sys/vm/drop_caches",
    )


def clear_system_cache() -> Dict[str, Any]:
    if IS_WINDOWS:
        return _ok("Cleared system cache (mock)", exit_code=0)

    sync_proc = _run_privileged(["sync"], timeout=30)
    if sync_proc.returncode != 0:
        return _err(f"sync failed: {sync_proc.stderr or sync_proc.stdout}", exit_code=sync_proc.returncode)

    # Write via tee under sudo using list arguments
    drop = Path("/proc/sys/vm/drop_caches")
    if not drop.exists():
        return _err("/proc/sys/vm/drop_caches not available on this system.")

    tee = shutil.which("tee") or "/usr/bin/tee"
    sudo_bin = shutil.which("sudo")
    try:
        if sudo_bin:
            proc = subprocess.run(
                [sudo_bin, "-n", tee, str(drop)],
                input="3\n",
                capture_output=True,
                text=True,
                timeout=30,
                check=False,
            )
        else:
            proc = subprocess.run(
                [tee, str(drop)],
                input="3\n",
                capture_output=True,
                text=True,
                timeout=30,
                check=False,
            )
        if proc.returncode != 0:
            return _err(
                f"drop_caches failed: {truncate_text(proc.stderr or proc.stdout, 1500)}",
                exit_code=proc.returncode,
            )
    except Exception as exc:
        return _err(f"drop_caches failed: {exc}")

    return _ok("System page cache cleared successfully.", exit_code=0)


def _nginx_paths() -> Tuple[Path, Path]:
    if IS_WINDOWS:
        base = Path("./test_nginx")
        avail = base / "sites-available"
        enabled = base / "sites-enabled"
        avail.mkdir(parents=True, exist_ok=True)
        enabled.mkdir(parents=True, exist_ok=True)
        return avail, enabled
    return Path("/etc/nginx/sites-available"), Path("/etc/nginx/sites-enabled")


def _proxy_template(domain: str, upstream_port: int, listen: int = 80) -> str:
    server_names = domain
    if not domain.startswith("www.") and "." in domain:
        server_names = f"{domain} www.{domain}"
    return f"""server {{
    listen {listen};
    server_name {server_names};
    client_max_body_size 500M;

    location / {{
        proxy_pass http://127.0.0.1:{upstream_port};
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        proxy_connect_timeout 60s;
        proxy_send_timeout 600s;
        proxy_read_timeout 600s;
    }}
}}
"""


def preview_manage_nginx_vhost(
    action: str,
    domain: str,
    port: Optional[int] = None,
    enable_ssl: bool = False,
    ssl_email: Optional[str] = None,
) -> Tuple[Dict[str, Any], str, str]:
    act = sanitize_nginx_action(action)
    dom = sanitize_domain(domain)
    args: Dict[str, Any] = {"action": act, "domain": dom, "enable_ssl": bool(enable_ssl)}
    if act != "delete":
        if port is None:
            raise SanitizeError("port is required for create/update.")
        args["port"] = sanitize_port(port)
    if enable_ssl:
        email = (ssl_email or "").strip()
        if not email or "@" not in email:
            raise SanitizeError("ssl_email is required when enable_ssl=true.")
        args["ssl_email"] = email

    fname = f"{dom}.conf"
    if act == "delete":
        preview = f"rm /etc/nginx/sites-enabled/{fname} /etc/nginx/sites-available/{fname}; nginx -t; systemctl reload nginx"
        title = f"Delete Nginx vhost '{dom}'"
    else:
        preview = (
            f"Write reverse-proxy for {dom} -> 127.0.0.1:{args['port']} "
            f"({fname}); nginx -t; systemctl reload nginx"
        )
        if enable_ssl:
            preview += f"; certbot --nginx -d {dom} -m {args['ssl_email']}"
        title = f"{act.title()} Nginx reverse proxy for '{dom}'"
    return args, title, preview


def manage_nginx_vhost(
    action: str,
    domain: str,
    port: Optional[int] = None,
    enable_ssl: bool = False,
    ssl_email: Optional[str] = None,
) -> Dict[str, Any]:
    try:
        args, _, _ = preview_manage_nginx_vhost(
            action, domain, port=port, enable_ssl=enable_ssl, ssl_email=ssl_email
        )
    except SanitizeError as exc:
        return _err(str(exc))

    act = args["action"]
    dom = args["domain"]
    avail, enabled = _nginx_paths()
    fname = f"{dom}.conf"
    avail_path = avail / fname
    enabled_path = enabled / fname

    if act == "delete":
        if IS_WINDOWS:
            for p in (avail_path, enabled_path):
                if p.exists():
                    p.unlink()
            return _ok(f"Deleted vhost {dom} (mock)")
        removed = []
        for p in (enabled_path, avail_path):
            if p.exists():
                rm = _run_privileged(["rm", "-f", str(p)], timeout=30)
                if rm.returncode != 0:
                    return _err(f"Failed to remove {p}: {rm.stderr or rm.stdout}")
                removed.append(str(p))
        test = _run_privileged(["nginx", "-t"], timeout=30)
        if test.returncode != 0:
            return _err(f"nginx -t failed after delete: {test.stderr or test.stdout}")
        _run_privileged(["systemctl", "reload", "nginx"], timeout=60)
        return _ok(f"Deleted Nginx vhost {dom}", {"removed": removed}, exit_code=0)

    upstream = int(args["port"])
    content = _proxy_template(dom, upstream)

    if IS_WINDOWS:
        avail_path.write_text(content, encoding="utf-8")
        if not enabled_path.exists():
            try:
                enabled_path.symlink_to(avail_path)
            except OSError:
                enabled_path.write_text(content, encoding="utf-8")
        msg = f"{act}d reverse proxy {dom} -> :{upstream} (mock)"
        if args.get("enable_ssl"):
            msg += " + SSL (mock)"
        return _ok(msg, {"file": str(avail_path), "port": upstream})

    tmp = Path(f"/tmp/coagent_{fname}")
    try:
        tmp.write_text(content, encoding="utf-8")
        install = _run_privileged(["install", "-m", "644", str(tmp), str(avail_path)], timeout=30)
        if install.returncode != 0:
            tee = shutil.which("tee") or "/usr/bin/tee"
            sudo_bin = shutil.which("sudo")
            cmd = [sudo_bin, "-n", tee, str(avail_path)] if sudo_bin else [tee, str(avail_path)]
            proc = subprocess.run(
                cmd, input=content, capture_output=True, text=True, timeout=30, check=False
            )
            if proc.returncode != 0:
                return _err(f"Failed to write vhost: {install.stderr or proc.stderr}")
    finally:
        try:
            tmp.unlink(missing_ok=True)
        except Exception:
            pass

    if not enabled_path.exists():
        link = _run_privileged(["ln", "-sf", str(avail_path), str(enabled_path)], timeout=15)
        if link.returncode != 0:
            return _err(f"Failed to enable site: {link.stderr or link.stdout}")

    test = _run_privileged(["nginx", "-t"], timeout=30)
    if test.returncode != 0:
        return _err(f"nginx -t failed: {truncate_text(test.stderr or test.stdout, 2000)}")

    reload_proc = _run_privileged(["systemctl", "reload", "nginx"], timeout=60)
    if reload_proc.returncode != 0:
        return _err(f"nginx reload failed: {reload_proc.stderr or reload_proc.stdout}")

    result_data: Dict[str, Any] = {"domain": dom, "port": upstream, "file": str(avail_path)}

    if args.get("enable_ssl"):
        try:
            from modules.ssl_manager.logic import SSLManager

            ssl_res = SSLManager.issue_certbot(dom, args["ssl_email"])
            result_data["ssl"] = ssl_res
            if ssl_res.get("status") != "success":
                return _ok(
                    f"Reverse proxy for {dom} -> :{upstream} configured, but SSL failed: {ssl_res.get('message')}",
                    result_data,
                    exit_code=0,
                )
        except Exception as exc:
            result_data["ssl_error"] = str(exc)
            return _ok(
                f"Reverse proxy for {dom} -> :{upstream} configured, but SSL step errored: {exc}",
                result_data,
                exit_code=0,
            )

    return _ok(
        f"Reverse proxy for {dom} -> 127.0.0.1:{upstream} configured and Nginx reloaded.",
        result_data,
        exit_code=0,
    )


def preview_manage_firewall_port(
    port: int,
    protocol: str = "tcp",
    action: str = "allow",
) -> Tuple[Dict[str, Any], str, str]:
    p = sanitize_port(port)
    proto = sanitize_protocol(protocol)
    act = sanitize_firewall_action(action)
    assert_firewall_port_safe(p, act)
    args = {"port": p, "protocol": proto, "action": act}
    if act == "delete":
        preview = f"ufw --force delete allow {p}/{proto}"
        title = f"Remove firewall rule for port {p}/{proto}"
    else:
        preview = f"ufw {act} {p}/{proto}"
        title = f"Firewall {act} port {p}/{proto}"
    return args, title, preview


def manage_firewall_port(
    port: int,
    protocol: str = "tcp",
    action: str = "allow",
) -> Dict[str, Any]:
    try:
        args, _, _ = preview_manage_firewall_port(port, protocol=protocol, action=action)
    except SanitizeError as exc:
        return _err(str(exc))

    p = args["port"]
    proto = args["protocol"]
    act = args["action"]

    if IS_WINDOWS:
        return _ok(f"Firewall {act} {p}/{proto} (mock)", args, exit_code=0)

    if act == "delete":
        cmd = ["ufw", "--force", "delete", "allow", f"{p}/{proto}"]
    else:
        cmd = ["ufw", act, f"{p}/{proto}"]

    proc = _run_privileged(cmd, timeout=30)
    stdout = truncate_text((proc.stdout or "").strip(), 1500)
    stderr = truncate_text((proc.stderr or "").strip(), 1500)
    if proc.returncode != 0:
        return _err(
            f"UFW command failed: {stderr or stdout}",
            exit_code=proc.returncode,
            stdout=stdout,
            stderr=stderr,
        )
    return _ok(
        f"Firewall rule applied: {act} {p}/{proto}",
        {**args, "output": stdout},
        exit_code=0,
        stdout=stdout,
        stderr=stderr,
    )


# ---------------------------------------------------------------------------
# Dispatch
# ---------------------------------------------------------------------------

_PREVIEWERS: Dict[str, Callable[..., Any]] = {
    "restart_service": lambda **kw: preview_restart_service(kw.get("service_name", "")),
    "manage_service": lambda **kw: preview_manage_service(
        kw.get("service_name", ""), kw.get("action", "")
    ),
    "docker_action": lambda **kw: preview_docker_action(
        kw.get("action", ""),
        target=kw.get("target"),
        project_dir=kw.get("project_dir"),
    ),
    "write_or_edit_file": lambda **kw: preview_write_or_edit_file(
        kw.get("path", ""),
        kw.get("content"),
        mode=kw.get("mode", "replace"),
        old_text=kw.get("old_text"),
    ),
    "run_shell_command": lambda **kw: preview_run_shell_command(
        kw.get("command", ""),
        working_directory=kw.get("working_directory"),
        reason=kw.get("reason", ""),
    ),
    "clear_system_cache": lambda **kw: preview_clear_system_cache(),
    "manage_nginx_vhost": lambda **kw: preview_manage_nginx_vhost(
        kw.get("action", "create"),
        kw.get("domain", ""),
        port=kw.get("port"),
        enable_ssl=bool(kw.get("enable_ssl", False)),
        ssl_email=kw.get("ssl_email"),
    ),
    "manage_firewall_port": lambda **kw: preview_manage_firewall_port(
        kw.get("port"),
        protocol=kw.get("protocol", "tcp"),
        action=kw.get("action", "allow"),
    ),
}

_EXECUTORS: Dict[str, Callable[..., Dict[str, Any]]] = {
    "get_system_metrics": lambda **kw: get_system_metrics(),
    "get_service_status": lambda **kw: get_service_status(kw.get("service_name", "")),
    "read_system_logs": lambda **kw: read_system_logs(
        kw.get("service_name", ""), lines=kw.get("lines", 50)
    ),
    "list_services": lambda **kw: list_services(state=kw.get("state", "failed")),
    "inspect_ports_and_processes": lambda **kw: inspect_ports_and_processes(
        top_n=kw.get("top_n", 10)
    ),
    "inspect_disk_usage": lambda **kw: inspect_disk_usage(
        path=kw.get("path", "/"), max_depth=kw.get("max_depth", 1)
    ),
    "inspect_docker": lambda **kw: inspect_docker(
        action=kw.get("action", "ps"),
        container=kw.get("container"),
        lines=kw.get("lines", 80),
    ),
    "inspect_nginx_and_ssl": lambda **kw: inspect_nginx_and_ssl(),
    "read_config_file": lambda **kw: read_config_file(
        kw.get("path", ""),
        start_line=kw.get("start_line", 1),
        max_lines=kw.get("max_lines", 150),
    ),
    "restart_service": lambda **kw: restart_service(kw.get("service_name", "")),
    "manage_service": lambda **kw: manage_service(
        kw.get("service_name", ""), kw.get("action", "")
    ),
    "docker_action": lambda **kw: docker_action(
        kw.get("action", ""),
        target=kw.get("target"),
        project_dir=kw.get("project_dir"),
    ),
    "write_or_edit_file": lambda **kw: write_or_edit_file(
        kw.get("path", ""),
        kw.get("content"),
        mode=kw.get("mode", "replace"),
        old_text=kw.get("old_text"),
    ),
    "run_shell_command": lambda **kw: run_shell_command(
        kw.get("command", ""),
        working_directory=kw.get("working_directory"),
        reason=kw.get("reason", ""),
    ),
    "clear_system_cache": lambda **kw: clear_system_cache(),
    "manage_nginx_vhost": lambda **kw: manage_nginx_vhost(
        kw.get("action", "create"),
        kw.get("domain", ""),
        port=kw.get("port"),
        enable_ssl=bool(kw.get("enable_ssl", False)),
        ssl_email=kw.get("ssl_email"),
    ),
    "manage_firewall_port": lambda **kw: manage_firewall_port(
        kw.get("port"),
        protocol=kw.get("protocol", "tcp"),
        action=kw.get("action", "allow"),
    ),
}

ACTION_RISK: Dict[str, str] = {
    "restart_service": "medium",
    "manage_service": "medium",
    "docker_action": "medium",
    "write_or_edit_file": "high",
    "run_shell_command": "high",
    "clear_system_cache": "low",
    "manage_nginx_vhost": "high",
    "manage_firewall_port": "high",
}


def _dynamic_risk(tool_name: str, args: Dict[str, Any], extra: Dict[str, Any]) -> str:
    if extra.get("risk"):
        return str(extra["risk"])
    if tool_name == "manage_service":
        return "high" if args.get("action") in ("stop", "disable") else "medium"
    if tool_name == "docker_action":
        return "high" if args.get("action") in ("stop_container", "prune_unused_images") else "medium"
    return ACTION_RISK.get(tool_name, "medium")


def build_action_preview(tool_name: str, raw_args: Dict[str, Any]) -> Dict[str, Any]:
    if tool_name not in _PREVIEWERS:
        raise SanitizeError(f"Unknown or non-action tool: {tool_name}")
    res = _PREVIEWERS[tool_name](**(raw_args or {}))
    if len(res) == 4:
        args, title, preview, extra = res
    else:
        args, title, preview = res
        extra = {}
    out: Dict[str, Any] = {
        "tool": tool_name,
        "args": args,
        "title": title,
        "command_preview": preview,
        "risk": _dynamic_risk(tool_name, args, extra),
    }
    if "diff_preview" in extra:
        out["diff_preview"] = extra["diff_preview"]
    if extra.get("working_directory"):
        out["working_directory"] = extra["working_directory"]
    if extra.get("reason"):
        out["reason"] = extra["reason"]
    if extra.get("auto_backup"):
        out["auto_backup"] = True
    return out


def execute_tool(tool_name: str, raw_args: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    if tool_name not in _EXECUTORS:
        return _err(f"Unknown tool: {tool_name}")
    try:
        return _EXECUTORS[tool_name](**(raw_args or {}))
    except SanitizeError as exc:
        return _err(str(exc))
    except TypeError as exc:
        return _err(f"Invalid arguments for {tool_name}: {exc}")
    except Exception as exc:
        return _err(f"Tool {tool_name} failed: {exc}")


def list_tools_public() -> List[Dict[str, Any]]:
    out = []
    for item in TOOL_DEFS:
        fn = item["function"]
        name = fn["name"]
        out.append(
            {
                "name": name,
                "description": fn.get("description"),
                "readonly": is_readonly(name),
            }
        )
    return out


def tool_result_for_llm(result: Dict[str, Any]) -> str:
    """Compact JSON string for tool message content."""
    try:
        return json.dumps(result, ensure_ascii=False, default=str)[:14000]
    except Exception:
        return str(result)[:14000]
