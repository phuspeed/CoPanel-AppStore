"""Unit tests for CoAgent v1.1.0 backend (tools, sanitizers, agent loop, pending actions)."""
from __future__ import annotations

import json
import subprocess
import sys
import types
from pathlib import Path
from unittest.mock import MagicMock, patch

import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
COAGENT_PARENT = REPO_ROOT / "packages_src" / "coagent"
if str(COAGENT_PARENT) not in sys.path:
    sys.path.insert(0, str(COAGENT_PARENT))

from backend import agent, pending_actions, sanitizers, tools  # noqa: E402


def _cp(returncode=0, stdout="", stderr=""):
    return subprocess.CompletedProcess(args=[], returncode=returncode, stdout=stdout, stderr=stderr)


# ---------------------------------------------------------------------------
# 1. Static safety check: zero occurrences of shell-True in CoAgent backend
# ---------------------------------------------------------------------------

def test_no_shell_true_anywhere_in_backend():
    forbidden = "shell" + "=True"
    backend_dir = COAGENT_PARENT / "backend"
    for py_file in backend_dir.glob("*.py"):
        content = py_file.read_text(encoding="utf-8")
        assert forbidden not in content, f"Found {forbidden} in {py_file.name}"


# ---------------------------------------------------------------------------
# 2. Read-only diagnostic tools
# ---------------------------------------------------------------------------

def test_list_services_failed_and_running(monkeypatch):
    sample = (
        "nginx.service loaded failed failed A high performance web server\n"
        "php8.2-fpm.service loaded failed failed The PHP 8.2 FastCGI Process Manager\n"
    )
    monkeypatch.setattr(tools, "_run", lambda cmd, **kw: _cp(0, sample, ""))
    res = tools.list_services("failed")
    assert res["ok"] is True
    assert res["data"]["count"] == 2
    assert res["data"]["services"][0]["unit"] == "nginx.service"
    assert res["data"]["services"][0]["active"] == "failed"

    bad = tools.list_services("bogus")
    assert bad["ok"] is False


def test_inspect_ports_and_processes(monkeypatch):
    ss_out = "Netid State Recv-Q Send-Q Local Address:Port Peer Address:Port Process\ntcp LISTEN 0 511 0.0.0.0:80 0.0.0.0:* users:((\"nginx\",pid=123,fd=6))\n"
    ps_out = "PID PPID USER %CPU %MEM COMMAND ARGS\n123 1 www-data 12.3 1.5 nginx nginx: worker\n"
    monkeypatch.setattr(tools.shutil, "which", lambda name: "/usr/bin/ss" if name == "ss" else None)
    monkeypatch.setattr(tools, "_run_privileged", lambda cmd, **kw: _cp(0, ss_out, ""))
    monkeypatch.setattr(tools, "_run", lambda cmd, **kw: _cp(0, ps_out, ""))
    res = tools.inspect_ports_and_processes(top_n=5)
    assert res["ok"] is True
    assert res["data"]["ports_tool"] == "ss"
    assert "0.0.0.0:80" in res["data"]["listening_ports"]
    assert len(res["data"]["top_cpu"]) == 2
    assert len(res["data"]["top_mem"]) == 2


def test_inspect_disk_usage_with_and_without_docker(monkeypatch):
    df_out = "Filesystem Type Size Used Avail Use% Mounted on\n/dev/vda1 ext4 40G 25G 15G 63% /\n"
    du_out = "1.2G\t/usr\n9.5G\t/var\n500M\t/opt\n"
    docker_df_out = (
        '{"Type":"Images","TotalCount":"4","Active":"2","Size":"1.2GB","Reclaimable":"218MB"}\n'
        '{"Type":"Build Cache","TotalCount":"12","Active":"0","Size":"8.94GB","Reclaimable":"8.94GB"}\n'
    )

    def fake_run(cmd, **kw):
        if cmd[0] == "df":
            return _cp(0, df_out, "")
        if cmd[0] == "du":
            return _cp(0, du_out, "")
        if "docker" in cmd[0]:
            return _cp(0, docker_df_out, "")
        return _cp(1, "", "unexpected")

    monkeypatch.setattr(tools, "_run", fake_run)
    monkeypatch.setattr(tools.shutil, "which", lambda name: "/usr/bin/docker" if name == "docker" else None)
    res = tools.inspect_disk_usage("/", max_depth=1)
    assert res["ok"] is True
    assert res["data"]["du"][0]["path"] == "/var"
    assert res["data"]["docker"]["available"] is True
    assert len(res["data"]["docker"]["items"]) == 2

    # Docker missing
    monkeypatch.setattr(tools.shutil, "which", lambda name: None)
    res2 = tools.inspect_disk_usage("/", max_depth=1)
    assert res2["ok"] is True
    assert res2["data"]["docker"]["available"] is False


def test_inspect_docker_ps_logs_compose_and_missing(monkeypatch):
    # Missing docker
    monkeypatch.setattr(tools.shutil, "which", lambda name: None)
    res_missing = tools.inspect_docker("ps")
    assert res_missing["ok"] is True
    assert res_missing["data"]["available"] is False

    # Present docker
    monkeypatch.setattr(tools.shutil, "which", lambda name: "/usr/bin/docker" if name == "docker" else None)
    ps_json = (
        '{"ID":"abc","Names":"web","Image":"nginx:latest","State":"running","Status":"Up 2 hours","Ports":"80/tcp"}\n'
        '{"ID":"def","Names":"worker","Image":"app:1","State":"restarting","Status":"Restarting (1) 5s ago","Ports":""}\n'
    )
    compose_json = '[{"Name":"my-stack","Status":"running(2)","ConfigFiles":"/opt/app/docker-compose.yml"}]'

    def fake_run(cmd, **kw):
        if cmd[1] == "ps":
            return _cp(0, ps_json, "")
        if cmd[1] == "logs":
            return _cp(0, "line1\nline2", "err line")
        if cmd[1] == "compose":
            return _cp(0, compose_json, "")
        return _cp(1, "", "err")

    monkeypatch.setattr(tools, "_run", fake_run)
    res_ps = tools.inspect_docker("ps")
    assert res_ps["ok"] is True
    assert res_ps["data"]["count"] == 2
    assert len(res_ps["data"]["attention"]) == 1
    assert "worker" in res_ps["data"]["attention"][0]

    res_logs = tools.inspect_docker("logs", container="worker", lines=50)
    assert res_logs["ok"] is True
    assert "line1" in res_logs["data"]["logs"]
    assert "err line" in res_logs["data"]["logs"]

    res_bad_name = tools.inspect_docker("logs", container="bad;rm -rf /")
    assert res_bad_name["ok"] is False

    res_compose = tools.inspect_docker("compose")
    assert res_compose["ok"] is True
    assert res_compose["data"]["projects"][0]["Name"] == "my-stack"


def test_inspect_nginx_and_ssl(monkeypatch):
    certbot_out = (
        "Found the following certs:\n"
        "  Certificate Name: app.example.com\n"
        "    Domains: app.example.com www.app.example.com\n"
        "    Expiry Date: 2027-03-01 12:00:00+00:00 (VALID: 63 days)\n"
        "    Certificate Path: /etc/letsencrypt/live/app.example.com/fullchain.pem\n"
    )
    monkeypatch.setattr(
        tools.shutil,
        "which",
        lambda name: f"/usr/sbin/{name}" if name in ("nginx", "certbot") else None,
    )

    def fake_priv(cmd, **kw):
        if "nginx" in cmd[0]:
            return _cp(0, "", "nginx: configuration file /etc/nginx/nginx.conf test is successful")
        if "certbot" in cmd[0]:
            return _cp(0, certbot_out, "")
        return _cp(1, "", "")

    monkeypatch.setattr(tools, "_run_privileged", fake_priv)
    res = tools.inspect_nginx_and_ssl()
    assert res["ok"] is True
    assert res["data"]["nginx_test_ok"] is True
    assert len(res["data"]["certificates"]) == 1
    assert res["data"]["certificates"][0]["days_remaining"] == 63
    assert res["data"]["certificates"][0]["valid"] is True


def test_read_config_file_masks_secrets_and_blocks_sensitive(tmp_path):
    cfg = tmp_path / "app.env"
    cfg.write_text(
        "APP_NAME=demo\n"
        "DB_PASSWORD=SuperSecret123!\n"
        "API_KEY='sk-live-abcdef123456'\n"
        "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.payload.sig\n"
        "DATABASE_URL=postgres://admin:myDbPass99@localhost:5432/app\n",
        encoding="utf-8",
    )
    res = tools.read_config_file(str(cfg))
    assert res["ok"] is True
    content = res["data"]["content"]
    assert "APP_NAME=demo" in content
    assert "SuperSecret123!" not in content
    assert "sk-live-abcdef123456" not in content
    assert "eyJhbGciOiJIUzI1NiJ9" not in content
    assert "myDbPass99" not in content
    assert "[REDACTED]" in content

    # Binary blocked
    bin_file = tmp_path / "bin.dat"
    bin_file.write_bytes(b"\x00\x01\x02binary")
    res_bin = tools.read_config_file(str(bin_file))
    assert res_bin["ok"] is False
    assert "binary" in res_bin["error"].lower()

    # Sensitive paths blocked
    for blocked in (
        "/etc/shadow",
        "/etc/gshadow",
        "/root/.ssh/id_rsa",
        "/home/ubuntu/.ssh/id_ed25519",
        "/opt/copanel/config/jwt_secret",
        "/etc/ssl/private/server.key",
        "/etc/letsencrypt/live/a.com/privkey.pem",
    ):
        r = tools.read_config_file(blocked)
        assert r["ok"] is False, f"Expected {blocked} to be blocked"


# ---------------------------------------------------------------------------
# 3. Confirmed write tools, previews, backup & safety guards
# ---------------------------------------------------------------------------

def test_manage_service_preview_and_execute(monkeypatch):
    prev = tools.build_action_preview("manage_service", {"service_name": "nginx", "action": "reload"})
    assert prev["command_preview"] == "systemctl reload nginx"
    assert prev["risk"] == "medium"

    prev_stop = tools.build_action_preview("manage_service", {"service_name": "nginx", "action": "stop"})
    assert prev_stop["risk"] == "high"

    monkeypatch.setattr(tools, "_run_privileged", lambda cmd, **kw: _cp(0, "", ""))
    monkeypatch.setattr(tools, "_run", lambda cmd, **kw: _cp(0, "active\n", ""))
    res = tools.manage_service("nginx", "reload")
    assert res["ok"] is True
    assert res["exit_code"] == 0
    assert res["data"]["active"] == "active"


def test_docker_action_preview_and_execute(monkeypatch, tmp_path):
    p_cache = tools.build_action_preview("docker_action", {"action": "prune_build_cache"})
    assert p_cache["command_preview"] == "docker builder prune -af"
    assert p_cache["risk"] == "medium"

    p_img = tools.build_action_preview("docker_action", {"action": "prune_unused_images"})
    assert "docker image prune -af" in p_img["command_preview"]
    assert p_img["risk"] == "high"

    recorded = []
    monkeypatch.setattr(tools.shutil, "which", lambda name: "/usr/bin/docker" if name == "docker" else None)

    def fake_run(cmd, **kw):
        recorded.append((cmd, kw.get("cwd")))
        return _cp(0, "Total reclaimed space: 8.94GB\n", "")

    monkeypatch.setattr(tools, "_run", fake_run)
    res = tools.docker_action("prune_build_cache")
    assert res["ok"] is True
    assert recorded[-1][0] == ["/usr/bin/docker", "builder", "prune", "-af"]

    res_comp = tools.docker_action("compose_up", project_dir=str(tmp_path))
    assert res_comp["ok"] is True
    assert recorded[-1] == (["/usr/bin/docker", "compose", "up", "-d"], str(tmp_path))


def test_write_or_edit_file_creates_backup_and_diff(tmp_path):
    target = tmp_path / "site.conf"
    target.write_text("server {\n    listen 80;\n    proxy_pass http://127.0.0.1:8000;\n}\n", encoding="utf-8")

    prev = tools.build_action_preview(
        "write_or_edit_file",
        {
            "path": str(target),
            "mode": "patch",
            "old_text": "proxy_pass http://127.0.0.1:8000;",
            "content": "proxy_pass http://127.0.0.1:9000;",
        },
    )
    assert prev["auto_backup"] is True
    assert "-    proxy_pass http://127.0.0.1:8000;" in prev["diff_preview"]
    assert "+    proxy_pass http://127.0.0.1:9000;" in prev["diff_preview"]

    res = tools.write_or_edit_file(
        str(target),
        "proxy_pass http://127.0.0.1:9000;",
        mode="patch",
        old_text="proxy_pass http://127.0.0.1:8000;",
    )
    assert res["ok"] is True
    assert res["backup_path"] is not None
    bak = Path(res["backup_path"])
    assert bak.is_file()
    assert "8000" in bak.read_text(encoding="utf-8")
    assert "9000" in target.read_text(encoding="utf-8")

    # Critical OS files blocked
    for bad_path in ("/etc/shadow", "/etc/passwd", "/etc/sudoers", "/boot/grub/grub.cfg"):
        with pytest.raises(sanitizers.SanitizeError):
            tools.build_action_preview("write_or_edit_file", {"path": bad_path, "content": "x"})


def test_run_shell_command_safety_and_list_arg_execution(monkeypatch, tmp_path):
    # Catastrophic commands blocked
    for dangerous in (
        "rm -rf /",
        "sudo rm -rf /*",
        "rm -rf --no-preserve-root /",
        "mkfs.ext4 /dev/sda1",
        "dd if=/dev/zero of=/dev/sda bs=1M",
        ":(){ :|:& };:",
    ):
        with pytest.raises(sanitizers.SanitizeError):
            tools.build_action_preview("run_shell_command", {"command": dangerous})

    prev = tools.build_action_preview(
        "run_shell_command",
        {"command": "echo hello_coagent", "working_directory": str(tmp_path), "reason": "Test echo"},
    )
    assert prev["risk"] == "medium"
    assert prev["working_directory"] == str(tmp_path)
    assert prev["reason"] == "Test echo"

    prev_hi = tools.build_action_preview("run_shell_command", {"command": "apt-get install -y jq"})
    assert prev_hi["risk"] == "high"

    # Verify subprocess.run is called with list args ["/bin/bash", "-lc", cmd]
    called = {}
    real_subproc = subprocess.run

    def spy_run(cmd, **kw):
        called["cmd"] = cmd
        called["kw"] = kw
        return real_subproc(cmd, **kw)

    monkeypatch.setattr(tools.subprocess, "run", spy_run)
    res = tools.run_shell_command("echo hello_coagent", working_directory=str(tmp_path), reason="Test")
    assert res["ok"] is True
    assert res["exit_code"] == 0
    assert res["stdout"] == "hello_coagent"
    assert called["cmd"] == ["/bin/bash", "-lc", "echo hello_coagent"]
    assert called["kw"].get("shell", False) is False


# ---------------------------------------------------------------------------
# 4. Agent multi-step loop & pending action ownership
# ---------------------------------------------------------------------------

def _mk_choice(content="", tool_calls=None):
    msg = types.SimpleNamespace(content=content, tool_calls=tool_calls or [])
    return types.SimpleNamespace(choices=[types.SimpleNamespace(message=msg)])


def _mk_tc(tc_id, name, args_dict):
    fn = types.SimpleNamespace(name=name, arguments=json.dumps(args_dict))
    return types.SimpleNamespace(id=tc_id, function=fn)


def test_agent_multistep_readonly_then_action_and_ownership(monkeypatch):
    monkeypatch.setattr(
        agent,
        "load_config",
        lambda: {
            "enabled": True,
            "api_key": "sk-test-key-1234",
            "base_url": "https://example.invalid/v1",
            "model": "gpt-4o-mini",
            "max_tool_rounds": 8,
        },
    )
    monkeypatch.setattr(tools, "_run", lambda cmd, **kw: _cp(0, "nginx.service loaded failed failed nginx\n", ""))
    monkeypatch.setattr(tools, "_run_privileged", lambda cmd, **kw: _cp(0, "", "nginx: ok"))

    responses = [
        # Round 1: read-only list_services
        _mk_choice(tool_calls=[_mk_tc("tc1", "list_services", {"state": "failed"})]),
        # Round 2: read-only inspect_nginx_and_ssl
        _mk_choice(tool_calls=[_mk_tc("tc2", "inspect_nginx_and_ssl", {})]),
        # Round 3: propose action manage_service
        _mk_choice(tool_calls=[_mk_tc("tc3", "manage_service", {"service_name": "nginx", "action": "restart"})]),
        # Final explanation after parking action
        _mk_choice(content="Nginx đang lỗi, bấm Đồng ý để khởi động lại."),
    ]

    fake_client = MagicMock()
    fake_client.chat.completions.create.side_effect = responses
    monkeypatch.setattr(agent, "_get_openai_client", lambda cfg: fake_client)

    out = agent.run_chat([{"role": "user", "content": "Kiểm tra lỗi VPS"}], username="admin")
    assert "Đồng ý" in out["reply"]
    assert len(out["pending_actions"]) == 1
    action_id = out["pending_actions"][0]["action_id"]
    assert out["pending_actions"][0]["tool"] == "manage_service"
    assert [t["tool"] for t in out["tool_trace"]] == [
        "list_services",
        "inspect_nginx_and_ssl",
        "manage_service",
    ]

    # Wrong user cannot execute or cancel
    with pytest.raises(agent.AgentError) as exc_info:
        agent.execute_pending_action(action_id, username="other_user")
    assert exc_info.value.code == "ACTION_FORBIDDEN"

    with pytest.raises(PermissionError):
        pending_actions.cancel_pending(action_id, username="other_user")

    # Owner can execute
    exec_res = agent.execute_pending_action(action_id, username="admin")
    assert exec_res["tool"] == "manage_service"
    assert exec_res["result"]["ok"] is True

    # One-time use: second execution fails with ACTION_NOT_FOUND
    with pytest.raises(agent.AgentError) as exc2:
        agent.execute_pending_action(action_id, username="admin")
    assert exc2.value.code == "ACTION_NOT_FOUND"


def test_vps_env_snapshot_cached():
    snap = agent.get_vps_env_snapshot(force_refresh=True)
    assert "VPS Environment Snapshot:" in snap
    assert "Hostname:" in snap
    assert "Detected tools:" in snap
