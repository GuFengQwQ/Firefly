#!/usr/bin/python3 -I
"""One systemd timer tick, run only as the unprivileged deployment account."""

import json
import os
import re
import subprocess
import sys
import tarfile
import tempfile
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


def heads(repo):
    data = git(repo, "ls-remote", "--refs", REMOTE, BRANCH, *SOURCES)
    result = {}
    for line in data.decode("ascii").splitlines():
        sha, ref = line.split("\t")
        if ref not in (BRANCH, *SOURCES) or ref in result or not SHA.fullmatch(sha):
            raise ValueError("unexpected branch advertisement")
        result[ref] = sha
    if BRANCH not in result:
        raise ValueError("build branch unavailable")
    return result


def metadata(repo, build):
    # Check modes as well as sizes. Git stores a symlink's target as a blob.
    tree = git(repo, "ls-tree", "--long", "-z", build, "--", *METADATA)
    fields = set()
    for line in tree.decode("ascii").rstrip("\0").split("\0"):
        mode, kind, _, size, name = line.split()
        if mode != "100644" or kind != "blob" or not 1 <= int(size) <= 128:
            raise ValueError("invalid release metadata file")
        fields.add(name)
    if fields != set(METADATA):
        raise ValueError("missing release metadata")
    values = []
    for name in METADATA:
        obj = f"{build}:{name}"
        values.append(git(repo, "cat-file", "blob", obj).decode("ascii").removesuffix("\n"))
    sha, ref, number = values
    if (not SHA.fullmatch(sha) or ref not in SOURCES
            or not re.fullmatch(r"[1-9][0-9]{0,17}", number)):
        raise ValueError("invalid release metadata")
    return {"build": build, "sha": sha, "ref": ref, "run": int(number)}


def check_heads(current, release):
    if (current[BRANCH] != release["build"]
            or current.get(release["ref"]) != release["sha"]):
        raise ValueError("release no longer matches the remote heads")


def unpack(archive, directory):
    # A clean release contains only ordinary files and directories. In particular
    # git symlinks must never redirect writes or dependency installation.
    total = 0
    with tarfile.open(fileobj=archive, mode="r|") as entries:
        for member in entries:
            path = PurePosixPath(member.name)
            total += member.size
            if (not path.parts or path.parts[0] not in ROOTS or "\\" in member.name
                    or any(part in {"..", ".git", "node_modules"} or part.startswith(".env")
                           for part in path.parts)
                    or not (member.isfile() or member.isdir())
                    or total > 2 * 1024**3):
                raise ValueError("unexpected archive entry")
            entries.extract(member, directory, filter="data")
    for path in DIRECTORIES:
        if not (directory / path).is_dir():
            raise ValueError("missing release directory")
    for path in (*MANIFESTS, "server/index.ts", "dist/server/entry.mjs",
                 "dist/client/admin/index.html"):
        if not (directory / path).is_file():
            raise ValueError("missing release file")
    directory.chmod(0o755)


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
    current = heads(repo)
    build = current[BRANCH]
    if last and last["build"] == build:
        return False

    # Keep the previous shallow tip locally, including after a failed activation.
    # Reuse its objects when a later poll retries the same bundle.
    local = git(repo, "for-each-ref", "--format=%(objectname)", BRANCH).decode().strip()
    if local != build:
        git(repo, "fetch", "--quiet", "--depth=2", "--no-tags", "--no-recurse-submodules",
            "--no-auto-maintenance", REMOTE, f"+{BRANCH}:{BRANCH}", timeout=600)
        if git(repo, "rev-parse", "--verify", BRANCH).decode().strip() != build:
            raise ValueError("build branch changed during fetch")
    release = metadata(repo, build)
    check_heads(current, release)
    if last and release["run"] <= last["run"]:
        raise ValueError("release run is not newer")

    with tempfile.TemporaryDirectory(dir=base / "releases", prefix=".pending-") as folder:
        pending = Path(folder)
        with tempfile.TemporaryFile(dir=state) as stream:
            git(repo, "archive", "--format=tar", build, "--", *ROOTS, output=stream, timeout=180)
            stream.seek(0)
            unpack(stream, pending)
        check_heads(heads(repo), release)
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
    except (OSError, ValueError, KeyError, tarfile.TarError) as error:
        sys.exit(f"Release skipped: {error}")
