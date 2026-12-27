"""Input sanitizers and safety guards for CoAgent tool arguments."""
from __future__ import annotations

import posixpath
import re
from typing import Optional

SERVICE_NAME_RE = re.compile(r"^[a-zA-Z0-9@._+-]{1,128}$")
CONTAINER_NAME_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$")
DOMAIN_RE = re.compile(
    r"^(?=.{1,253}$)(?!-)[a-z0-9-]{1,63}(?<!-)(?:\.(?!-)[a-z0-9-]{1,63}(?<!-))+$"
)

PROTOCOL_ALLOWED = frozenset({"tcp", "udp"})
FIREWALL_ACTIONS = frozenset({"allow", "deny", "delete"})
NGINX_ACTIONS = frozenset({"create", "update", "delete"})
PROTECTED_PORTS = frozenset({22, 8686})

SERVICE_ACTIONS = frozenset({"start", "stop", "restart", "reload", "enable", "disable"})
SERVICE_STATES = frozenset({"failed", "running", "all"})
DOCKER_INSPECT_ACTIONS = frozenset({"ps", "logs", "compose"})
DOCKER_WRITE_ACTIONS = frozenset(
    {
        "restart_container",
        "start_container",
        "stop_container",
        "compose_up",
        "compose_restart",
        "prune_build_cache",
        "prune_unused_images",
    }
)
FILE_EDIT_MODES = frozenset({"replace", "patch"})

BLOCKED_READ_EXACT = frozenset(
    {
        "/etc/shadow",
        "/etc/shadow-",
        "/etc/gshadow",
        "/etc/gshadow-",
        "/etc/master.passwd",
        "/opt/copanel/config/jwt_secret",
        "/opt/copanel/config/coagent.json",
    }
)
BLOCKED_READ_BASENAMES = frozenset(
    {
        "id_rsa",
        "id_ed25519",
        "id_ecdsa",
        "id_dsa",
        "id_xmss",
        "jwt_secret",
    }
)
BLOCKED_READ_EXTENSIONS = (".pem", ".key", ".p12", ".pfx", ".jks", ".ppk")

BLOCKED_WRITE_EXACT = frozenset(
    {
        "/etc/shadow",
        "/etc/shadow-",
        "/etc/gshadow",
        "/etc/gshadow-",
        "/etc/passwd",
        "/etc/passwd-",
        "/etc/group",
        "/etc/sudoers",
        "/opt/copanel/config/jwt_secret",
        "/opt/copanel/config/copanel.db",
    }
)
BLOCKED_WRITE_PREFIXES = ("/boot/", "/dev/", "/proc/", "/sys/", "/etc/sudoers.d/")

# Inline secret masking patterns (to avoid leaking secrets to external LLM APIs)
_KV_SECRET_RE = re.compile(
    r"""(?im)^(\s*(?:export\s+)?[A-Z0-9_.-]*(?:PASSWORD|PASSWD|DB_PASS|TOKEN|API_KEY|APIKEY|SECRET|ACCESS_KEY|PRIVATE_KEY|AUTH_KEY|CLIENT_SECRET)[A-Z0-9_.-]*\s*[:=]\s*)(["']?)([^\s"'#\r\n]+)(\2)"""
)
_BEARER_SECRET_RE = re.compile(
    r"""(?i)(Authorization\s*:\s*(?:Bearer|Basic)\s+)([^\s\r\n"']+)"""
)
_URL_CRED_RE = re.compile(r"([a-zA-Z][a-zA-Z0-9+.-]*://[^\s:/@]+:)([^\s/@]+)(@)")

# Catastrophic shell command blockers
_CATASTROPHIC_PATTERNS = [
    re.compile(r"(?:^|[;&|]\s*)rm\s+[^;&|\n]*--no-preserve-root", re.I),
    re.compile(
        r"(?:^|[;&|]\s*)(?:sudo\s+)?rm\s+(?:-[a-zA-Z]*[rR][a-zA-Z]*\s+|-[a-zA-Z]*f[a-zA-Z]*\s+)+(?:/\s*$|/\s*[;&|]|/\*(?:\s|$|[;&|]))"
    ),
    re.compile(r"(?:^|[;&|]\s*)(?:sudo\s+)?mkfs(?:\.[a-z0-9]+)?\b", re.I),
    re.compile(r"(?:^|[;&|]\s*)(?:sudo\s+)?wipefs\b", re.I),
    re.compile(r"\bdd\b[^;&|\n]*\bof=/dev/(?:sd|nvme|vd|hd|xvd|mmcblk)", re.I),
    re.compile(r">\s*/dev/(?:sd|nvme|vd|hd|xvd|mmcblk)", re.I),
    re.compile(r":\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:"),
    re.compile(
        r"(?:^|[;&|]\s*)(?:sudo\s+)?(?:chmod|chown)\s+[^;&|\n]*-[a-zA-Z]*R[^;&|\n]*\s+/(?:\*)?(?:\s*$|[;&|])"
    ),
]

_HIGH_RISK_SHELL_RE = re.compile(
    r"\b(?:rm|apt|apt-get|dpkg|yum|dnf|ufw|iptables|nft|reboot|shutdown|poweroff|"
    r"systemctl\s+(?:stop|disable|mask)|docker\s+(?:rm|rmi|volume\s+rm|system\s+prune|image\s+prune)|"
    r"certbot|chmod|chown|kill|pkill|killall|userdel|passwd|crontab)\b",
    re.I,
)


class SanitizeError(ValueError):
    """Raised when AI-supplied arguments fail validation."""


def sanitize_service_name(value: str) -> str:
    name = (value or "").strip()
    if not name or ".." in name or "/" in name or "\\" in name:
        raise SanitizeError("Invalid service name.")
    if not SERVICE_NAME_RE.match(name):
        raise SanitizeError("Service name contains illegal characters.")
    return name


def sanitize_service_action(value: str) -> str:
    action = (value or "").strip().lower()
    if action not in SERVICE_ACTIONS:
        raise SanitizeError(
            "Service action must be one of: start, stop, restart, reload, enable, disable."
        )
    return action


def sanitize_service_state(value: Optional[str]) -> str:
    state = (value or "failed").strip().lower()
    if state not in SERVICE_STATES:
        raise SanitizeError("Service state must be one of: failed, running, all.")
    return state


def sanitize_container_name(value: str) -> str:
    name = (value or "").strip()
    if not name or ".." in name or "/" in name or "\\" in name:
        raise SanitizeError("Invalid container name or ID.")
    if not CONTAINER_NAME_RE.match(name):
        raise SanitizeError("Container name contains illegal characters.")
    return name


def sanitize_docker_inspect_action(value: Optional[str]) -> str:
    act = (value or "ps").strip().lower()
    if act not in DOCKER_INSPECT_ACTIONS:
        raise SanitizeError("Docker inspect action must be one of: ps, logs, compose.")
    return act


def sanitize_docker_write_action(value: str) -> str:
    act = (value or "").strip().lower()
    if act not in DOCKER_WRITE_ACTIONS:
        raise SanitizeError(
            "Docker action must be one of: restart_container, start_container, "
            "stop_container, compose_up, compose_restart, prune_build_cache, prune_unused_images."
        )
    return act


def sanitize_file_edit_mode(value: Optional[str]) -> str:
    mode = (value or "replace").strip().lower()
    if mode not in FILE_EDIT_MODES:
        raise SanitizeError("File edit mode must be replace or patch.")
    return mode


def sanitize_abs_path(value: str) -> str:
    raw = (value or "").strip()
    if not raw or "\x00" in raw or "\n" in raw or "\r" in raw:
        raise SanitizeError("Invalid file path.")
    if not raw.startswith("/"):
        raise SanitizeError("Path must be an absolute path starting with '/'.")
    norm = posixpath.normpath(raw)
    if not norm.startswith("/"):
        raise SanitizeError("Invalid normalized path.")
    return norm


def assert_path_readable(path: str) -> str:
    norm = sanitize_abs_path(path)
    low = norm.lower()
    if low in BLOCKED_READ_EXACT:
        raise SanitizeError(f"Reading sensitive file '{norm}' is blocked for security.")
    base = posixpath.basename(low)
    if base in BLOCKED_READ_BASENAMES or any(
        base.endswith(ext) for ext in BLOCKED_READ_EXTENSIONS
    ):
        raise SanitizeError(
            f"Reading private key or credential file '{norm}' is blocked for security."
        )
    if "/.ssh/id_" in low and not low.endswith(".pub"):
        raise SanitizeError(f"Reading SSH private key '{norm}' is blocked for security.")
    return norm


def assert_path_writable(path: str) -> str:
    norm = sanitize_abs_path(path)
    low = norm.lower()
    if low in BLOCKED_WRITE_EXACT or low == "/boot" or any(
        low.startswith(pref) for pref in BLOCKED_WRITE_PREFIXES
    ):
        raise SanitizeError(
            f"Writing to critical OS/panel file '{norm}' is blocked for safety."
        )
    if norm == "/":
        raise SanitizeError("Cannot write to '/'.")
    return norm


def mask_inline_secrets(text: str) -> str:
    """Mask obvious inline passwords, tokens, and API keys before sending to LLM."""
    if not text:
        return ""
    masked = _KV_SECRET_RE.sub(r"\1\2[REDACTED]\4", text)
    masked = _BEARER_SECRET_RE.sub(r"\1[REDACTED]", masked)
    masked = _URL_CRED_RE.sub(r"\1[REDACTED]\3", masked)
    return masked


def assert_shell_command_safe(command: str) -> str:
    cmd = (command or "").strip()
    if not cmd:
        raise SanitizeError("Shell command cannot be empty.")
    if len(cmd) > 4000:
        raise SanitizeError("Shell command is too long (max 4000 chars).")
    if "\x00" in cmd:
        raise SanitizeError("Shell command contains invalid NUL byte.")
    for pattern in _CATASTROPHIC_PATTERNS:
        if pattern.search(cmd):
            raise SanitizeError(
                "Refusing catastrophic command (root wipe, disk format, raw disk write, or fork bomb)."
            )
    return cmd


def classify_shell_risk(command: str) -> str:
    if _HIGH_RISK_SHELL_RE.search(command or ""):
        return "high"
    return "medium"


def sanitize_domain(value: str) -> str:
    raw = (value or "").strip().lower()
    raw = re.sub(r"^https?://", "", raw)
    raw = raw.split("/")[0].split(":")[0].strip(".")
    if not raw or not DOMAIN_RE.match(raw):
        raise SanitizeError("Invalid domain name.")
    return raw


def sanitize_port(value) -> int:
    try:
        port = int(value)
    except (TypeError, ValueError) as exc:
        raise SanitizeError("Port must be an integer.") from exc
    if port < 1 or port > 65535:
        raise SanitizeError("Port must be between 1 and 65535.")
    return port


def sanitize_protocol(value: str) -> str:
    proto = (value or "tcp").strip().lower()
    if proto not in PROTOCOL_ALLOWED:
        raise SanitizeError("Protocol must be tcp or udp.")
    return proto


def sanitize_firewall_action(value: str) -> str:
    action = (value or "").strip().lower()
    if action not in FIREWALL_ACTIONS:
        raise SanitizeError("Firewall action must be allow, deny, or delete.")
    return action


def sanitize_nginx_action(value: str) -> str:
    action = (value or "create").strip().lower()
    if action not in NGINX_ACTIONS:
        raise SanitizeError("Nginx action must be create, update, or delete.")
    return action


def sanitize_log_lines(value, default: int = 50, max_lines: int = 200) -> int:
    try:
        lines = int(value) if value is not None else default
    except (TypeError, ValueError):
        lines = default
    return max(1, min(lines, max_lines))


def assert_firewall_port_safe(port: int, action: str) -> None:
    """Refuse operations that could lock out SSH or the panel."""
    if port in PROTECTED_PORTS and action in ("deny", "delete"):
        raise SanitizeError(
            f"Refusing to {action} protected port {port} (SSH/panel safety)."
        )


def truncate_text(text: Optional[str], max_chars: int = 8000) -> str:
    if not text:
        return ""
    if len(text) <= max_chars:
        return text
    return text[: max_chars - 20] + "\n...[truncated]..."
