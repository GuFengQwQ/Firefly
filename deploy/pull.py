#!/usr/bin/python3 -I
"""One systemd timer tick, run only as the unprivileged deployment account."""

import gzip
import http.client
import io
import json
import os
import re
import subprocess
import sys
import tarfile
import tempfile
import time
from pathlib import Path, PurePosixPath

BASE = Path("/srv/gufeng")
REMOTE = "https://github.com/GuFengQwQ/Firefly.git"
BRANCH = "refs/heads/swas-build"
SOURCES = ("refs/heads/master", "refs/heads/feat/firefly-studio")
ACTIVATE = "/usr/local/lib/gufeng/activate"
SHA = re.compile(r"[0-9a-f]{40}")
DIRECTORIES = ("dist", "server", "src", "public")
MANIFESTS = ("package.json", "tsconfig.json", "pnpm-lock.yaml", "pnpm-workspace.yaml")
ROOTS = DIRECTORIES + MANIFESTS
METADATA = (".release-sha", ".release-ref", ".release-run")
API_PATH = "/repos/GuFengQwQ/Firefly/git/matching-refs/heads/"
MAX_DOWNLOAD = 850 * 1024**2


def git(repo, *args, output=subprocess.PIPE, timeout=45):
    # Do not inherit credentials, rewrites, arbitrary transports or hooks.
    env = {k: os.environ[k] for k in ("PATH", "SYSTEMROOT", "TEMP", "TMP") if k in os.environ}
    env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull,
               GIT_ATTR_NOSYSTEM="1", GIT_ALLOW_PROTOCOL="https",
               GIT_TERMINAL_PROMPT="0", GIT_NO_REPLACE_OBJECTS="1", LC_ALL="C")
    command = [
        "git", "-c", "core.hooksPath=/dev/null", "-c", "credential.helper=",
        "-c", "http.followRedirects=false", "-c", "http.sslVerify=true",
        "-c", "http.lowSpeedLimit=256", "-c", "http.lowSpeedTime=30",
        "-c", "fetch.fsckObjects=true", "-c", "pack.threads=1",
        "-c", "gc.auto=0", *args,
    ]
    return subprocess.run(
        command, cwd=repo, env=env, stdin=subprocess.DEVNULL, stdout=output,
        stderr=subprocess.PIPE, timeout=timeout, check=True,
    ).stdout


def remote_git(repo, *args, timeout):
    """Only fall back on transport failures, never on invalid Git data."""
    try:
        return git(repo, *args, timeout=timeout)
    except (subprocess.TimeoutExpired, ConnectionError, TimeoutError):
        return None
    except subprocess.CalledProcessError as error:
        reason = (error.stderr or b"").lower()
        if not any(message in reason for message in (
            b"unable to access", b"could not resolve", b"failed to connect",
            b"timed out", b"connection reset", b"rpc failed", b"early eof",
            b"remote end hung up", b"unexpected disconnect", b"gnutls_handshake",
        )):
            raise
        return None


def download(host, path, output, limit, seconds):
    # HTTPSConnection verifies the fixed host and never follows redirects.
    client = http.client.HTTPSConnection(host, timeout=min(seconds, 30))
    deadline = time.monotonic() + seconds
    try:
        client.request("GET", path, headers={"User-Agent": "Firefly-release-poller"})
        response = client.getresponse()
        if response.status != 200:
            raise OSError(f"{host} returned HTTP {response.status}")
        expected = response.length
        if expected is not None and expected > limit:
            raise ValueError("oversized response")
        size = 0
        while chunk := response.read1(256 * 1024):
            size += len(chunk)
            if size > limit or time.monotonic() > deadline:
                raise ValueError("download exceeded limit")
            output.write(chunk)
        if expected is not None and size != expected:
            raise OSError("incomplete response")
    finally:
        client.close()


def api_heads():
    body = io.BytesIO()
    download("api.github.com", API_PATH, body, 1024**2, 12)
    refs = json.loads(body.getvalue())
    if not isinstance(refs, list):
        raise ValueError("invalid GitHub ref listing")
    for item in refs:
        if item["ref"] in (BRANCH, *SOURCES):
            obj = item["object"]
            if obj["type"] != "commit":
                raise ValueError("expected a branch commit")
            yield obj["sha"], item["ref"]


def heads(repo):
    data = remote_git(repo, "ls-remote", "--refs", REMOTE, BRANCH, *SOURCES, timeout=12)
    rows = api_heads() if data is None else (
        line.split("\t") for line in data.decode("ascii").splitlines()
    )
    result = {}
    for sha, ref in rows:
        if (ref not in (BRANCH, *SOURCES) or ref in result
                or not isinstance(sha, str) or not SHA.fullmatch(sha)):
            raise ValueError("unexpected branch advertisement")
        result[ref] = sha
    if BRANCH not in result:
        raise ValueError("build branch unavailable")
    return result, data is None


def metadata(build, fields):
    if fields.keys() != set(METADATA):
        raise ValueError("missing release metadata")
    sha, ref, number = (fields[name].decode("ascii").removesuffix("\n") for name in METADATA)
    if (not SHA.fullmatch(sha) or ref not in SOURCES
            or not re.fullmatch(r"[1-9][0-9]{0,17}", number)):
        raise ValueError("invalid release metadata")
    return {"build": build, "sha": sha, "ref": ref, "run": int(number)}


def check_heads(current, release):
    if (current[BRANCH] != release["build"]
            or current.get(release["ref"]) != release["sha"]):
        raise ValueError("release no longer matches the remote heads")


def unpack(archive, directory, prefix=""):
    # A clean release contains only ordinary files and directories. In particular
    # git symlinks must never redirect writes or dependency installation.
    total = 0
    fields = {}
    seen = set()
    with tarfile.open(fileobj=archive, mode="r|") as entries:
        for member in entries:
            if prefix:
                if member.isdir() and member.name == prefix[:-1]:
                    continue
                if not member.name.startswith(prefix):
                    raise ValueError("unexpected archive prefix")
                member = member.replace(name=member.name[len(prefix):])
            if member.name in METADATA:
                if (not member.isfile() or not 1 <= member.size <= 128
                        or member.mode & 0o111 or member.name in fields):
                    raise ValueError("invalid release metadata file")
                fields[member.name] = entries.extractfile(member).read()
                continue
            path = PurePosixPath(member.name)
            total += member.size
            if (not path.parts or path.parts[0] not in ROOTS or "\\" in member.name
                    or str(path) != member.name or path in seen or len(seen) >= 100000
                    or any(part in {"..", ".git", "node_modules"} or part.startswith(".env")
                           for part in path.parts)
                    or not (member.isfile() or member.isdir())
                    or total > 2 * 1024**3):
                raise ValueError("unexpected archive entry")
            seen.add(path)
            entries.extract(member, directory, filter="data")
    for path in DIRECTORIES:
        if not (directory / path).is_dir():
            raise ValueError("missing release directory")
    for path in (*MANIFESTS, "server/index.ts", "dist/server/entry.mjs",
                 "dist/client/admin/index.html"):
        if not (directory / path).is_file():
            raise ValueError("missing release file")
    directory.chmod(0o755)
    return fields


def bundle(repo, build, pending, via_api):
    local = git(repo, "for-each-ref", "--format=%(objectname)", BRANCH).decode().strip()
    with tempfile.TemporaryFile(dir=repo.parent) as stream:
        if local != build:
            # If GitHub's Git endpoint is already unreachable, don't wait on
            # the same endpoint for a second time before trying codeload.
            fetched = None if via_api else remote_git(
                repo, "fetch", "--quiet", "--depth=2", "--no-tags", "--no-recurse-submodules",
                "--no-auto-maintenance", REMOTE, f"+{BRANCH}:{BRANCH}", timeout=600,
            )
            if fetched is None:
                download("codeload.github.com", f"/GuFengQwQ/Firefly/tar.gz/{build}",
                         stream, MAX_DOWNLOAD, 600)
                stream.seek(0)
                with gzip.GzipFile(fileobj=stream, mode="rb") as archive:
                    fields = unpack(archive, pending, f"Firefly-{build}/")
                    # Finish reading gzip to check its trailer. Only tar padding may remain.
                    padding = archive.read(65536)
                    if len(padding) == 65536 or padding.strip(b"\0"):
                        raise ValueError("unexpected archive trailer")
                    return fields
            if git(repo, "rev-parse", "--verify", BRANCH).decode().strip() != build:
                raise ValueError("build branch changed during fetch")
        git(repo, "archive", "--format=tar", build, "--", *ROOTS, *METADATA,
            output=stream, timeout=180)
        stream.seek(0)
        return unpack(stream, pending)


def record(path, release):
    output = tempfile.NamedTemporaryFile(mode="w", dir=path.parent, delete=False)
    try:
        with output:
            json.dump(release, output)
            output.flush()
            os.fsync(output.fileno())
        os.replace(output.name, path)
    finally:
        Path(output.name).unlink(missing_ok=True)


def poll(base):
    state = base / "state"
    repo = state / "build.git"
    repo.mkdir(mode=0o700, exist_ok=True)
    if not (repo / "HEAD").is_file():
        git(repo, "init", "--bare", "--quiet", "--template=")
    history = state / "deployed.json"
    last = None
    if history.exists():
        last = json.loads(history.read_text(encoding="ascii"))
        if not (
            isinstance(last, dict) and isinstance(last.get("build"), str)
            and SHA.fullmatch(last["build"]) and type(last.get("run")) is int and last["run"] > 0
        ):
            raise ValueError("invalid deployment record")
    current, via_api = heads(repo)
    build = current[BRANCH]
    if last and last["build"] == build:
        return False

    with tempfile.TemporaryDirectory(dir=base / "releases", prefix=".pending-") as folder:
        pending = Path(folder)
        release = metadata(build, bundle(repo, build, pending, via_api))
        check_heads(current, release)
        if last and release["run"] <= last["run"]:
            raise ValueError("release run is not newer")
        latest, _ = heads(repo)
        check_heads(latest, release)
        subprocess.run([ACTIVATE, release["sha"], str(pending)], stdin=subprocess.DEVNULL,
                       check=True, shell=False)
    record(history, release)
    return True


def main():
    import fcntl

    if os.geteuid() == 0:
        raise SystemExit("Run as gufeng-deploy.")
    os.umask(0o022)
    with (BASE / "state/pull.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if poll(BASE):
            print("Activated a new Firefly release.")


if __name__ == "__main__":
    try:
        main()
    except subprocess.TimeoutExpired:
        sys.exit("Git operation timed out. The next timer tick will retry.")
    except subprocess.CalledProcessError as error:
        sys.exit(f"{error.cmd[0]} failed with status {error.returncode}.")
    except (OSError, ValueError, KeyError, EOFError, http.client.HTTPException, tarfile.TarError) as error:
        sys.exit(f"Release skipped: {error}")
