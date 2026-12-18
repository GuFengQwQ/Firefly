"""Exercise actual Git operations against a temporary local repository only."""

import io
import json
import os
import subprocess
import tarfile
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

if __package__:
    from . import pull
else:
    import pull


class PullTests(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.base = Path(work.name).resolve()
        self.state = self.base / "state"
        self.releases = self.base / "releases"
        self.origin = self.base / "fixture"
        for path in (self.state, self.releases, self.origin):
            path.mkdir()
        self.run_git = subprocess.run
        self.git("init", "-q", "--template=", "-b", "master")
        self.git("commit", "--allow-empty", "-qm", "Source")
        self.sha = self.git("rev-parse", "HEAD")
        self.git("branch", "feat/firefly-studio")
        self.git("switch", "--orphan", "swas-build")
        for name in ("dist/server/entry.mjs", "dist/client/admin/index.html",
                     "src/main.ts", "public/logo.png", "server/index.ts", *pull.MANIFESTS):
            path = self.origin / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(b"example\n")
        self.build = self.publish(42)
        self.calls = []
        self.network = patch.object(pull.subprocess, "run", side_effect=self.command)
        self.network.start()
        self.addCleanup(self.network.stop)
        self.history = self.state / "deployed.json"

    def git(self, *args):
        env = {k: os.environ[k] for k in ("PATH", "SYSTEMROOT", "TEMP", "TMP") if k in os.environ}
        env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull,
                   GIT_ALLOW_PROTOCOL="file", GIT_TERMINAL_PROMPT="0")
        result = self.run_git(
            ["git", "-c", "core.hooksPath=/dev/null", "-c", "user.name=Test",
             "-c", "user.email=test@example.invalid", "-c", "core.autocrlf=false", *args],
            cwd=self.origin, env=env, capture_output=True, check=True,
        )
        return result.stdout.decode("ascii").strip()

    def publish(self, number, ref="refs/heads/master", sha=None):
        for name, value in zip(pull.METADATA, (sha or self.sha, ref, str(number))):
            (self.origin / name).write_bytes((value + "\n").encode("ascii"))
        self.git("add", "-A")
        self.git("commit", "-qm", "Build")
        return self.git("rev-parse", "HEAD")

    def command(self, command, **options):
        if command[0] == pull.ACTIVATE:
            self.calls.append("activate")
            return self.activate(command, options)
        self.assertEqual(command[0], "git")
        self.assertIn("core.hooksPath=/dev/null", command)
        self.assertEqual(options["env"]["GIT_ALLOW_PROTOCOL"], "https")
        self.assertIn("http.sslVerify=true", command)
        self.assertIn("http.followRedirects=false", command)
        self.assertGreater(options["timeout"], 0)
        # Even if a test breaks, git in this harness has no network transport.
        options["env"]["GIT_ALLOW_PROTOCOL"] = "file"
        for op in ("ls-remote", "fetch"):
            if op in command:
                self.calls.append(op)
                self.assertIn("https://github.com/GuFengQwQ/Firefly.git", command)
                command = [self.origin.as_uri() if arg == pull.REMOTE else arg for arg in command]
                if op == "fetch":
                    self.assertIn("--no-recurse-submodules", command)
                    self.assertIn("--depth=2", command)
        return self.run_git(command, **options)

    def activate(self, command, options):
        self.assertEqual(command[:2], ["/usr/local/lib/gufeng/activate", self.sha])
        self.assertEqual(len(command), 3)
        self.assertFalse(options["shell"])
        pending = Path(command[2])
        self.assertEqual(pending.parent, self.releases)
        self.assertTrue(pending.name.startswith(".pending-"))
        self.assertEqual({p.name for p in pending.iterdir()}, set(pull.ROOTS))
        self.assertEqual((pending / "dist/server/entry.mjs").read_bytes(), b"example\n")
        if os.name == "posix":
            self.assertEqual(pending.stat().st_mode & 0o777, 0o755)
        return subprocess.CompletedProcess(command, 0)

    def test_initial_activation_then_no_download_then_upgrade(self):
        self.assertTrue(pull.poll(self.base))
        self.assertEqual(self.calls, ["ls-remote", "fetch", "ls-remote", "activate"])
        self.assertEqual(json.loads(self.history.read_text())["build"], self.build)
        self.calls.clear()
        self.assertFalse(pull.poll(self.base))
        self.assertEqual(self.calls, ["ls-remote"])
        self.calls.clear()
        next_build = self.publish(43, "refs/heads/feat/firefly-studio")
        # A local hook must remain disabled, even if one exists in the bare repo.
        hook = self.state / "build.git/hooks/reference-transaction"
        hook.parent.mkdir(exist_ok=True)
        hook.write_bytes(b"#!/bin/sh\nexit 1\n")
        hook.chmod(0o755)
        self.assertTrue(pull.poll(self.base))
        self.assertEqual(self.calls, ["ls-remote", "fetch", "ls-remote", "activate"])
        self.assertEqual(json.loads(self.history.read_text())["build"], next_build)
        self.assertFalse(list(self.releases.iterdir()))

    def test_wrong_source_and_disallowed_ref(self):
        self.publish(43, sha="c" * 40)
        with self.assertRaisesRegex(ValueError, "remote heads"):
            pull.poll(self.base)
        self.publish(44, "refs/heads/untrusted")
        with self.assertRaisesRegex(ValueError, "metadata"):
            pull.poll(self.base)
        self.assertNotIn("activate", self.calls)
        self.assertFalse(self.history.exists())

    def test_race_and_old_run_cannot_switch(self):
        self.history.write_text(json.dumps({"build": "b" * 40, "run": 44}))
        with self.assertRaisesRegex(ValueError, "not newer"):
            pull.poll(self.base)
        self.publish(45)
        real = pull.heads
        count = 0

        def moved(repo):
            nonlocal count
            count += 1
            refs = real(repo)
            if count == 2:
                refs["refs/heads/master"] = "1" * 40
            return refs

        with patch.object(pull, "heads", side_effect=moved):
            with self.assertRaisesRegex(ValueError, "remote heads"):
                pull.poll(self.base)
        self.assertEqual(json.loads(self.history.read_text())["run"], 44)
        self.assertNotIn("activate", self.calls)
        self.assertFalse(list(self.releases.iterdir()))

    def test_timeout_and_failed_activation_retry_cached_bundle(self):
        with patch.object(pull, "heads", side_effect=subprocess.TimeoutExpired("git", 45)):
            with self.assertRaises(subprocess.TimeoutExpired):
                pull.poll(self.base)
        with patch.object(self, "activate", side_effect=subprocess.CalledProcessError(1, "activate")):
            with self.assertRaises(subprocess.CalledProcessError):
                pull.poll(self.base)
        self.assertFalse(self.history.exists())
        self.assertFalse(list(self.releases.iterdir()))
        self.calls.clear()
        def move(command, options):
            result = PullTests.activate(self, command, options)
            Path(command[2]).rename(self.releases / self.sha)
            return result

        with patch.object(self, "activate", side_effect=move):
            self.assertTrue(pull.poll(self.base))
        self.assertTrue((self.releases / self.sha / "package.json").is_file())
        self.assertEqual(self.calls, ["ls-remote", "ls-remote", "activate"])

    def test_unsafe_entries_rejected(self):
        for name, kind in [
            ("src/../outside", tarfile.REGTYPE),
            ("/tmp/invalid", tarfile.REGTYPE),
            ("node_modules/test", tarfile.REGTYPE),
            ("src/node_modules/test", tarfile.REGTYPE),
            ("src/.git/hooks/test", tarfile.REGTYPE),
            ("public/.env", tarfile.REGTYPE),
            ("server/link", tarfile.SYMTYPE),
            ("dist/link", tarfile.LNKTYPE),
            ("dist/pipe", tarfile.FIFOTYPE),
        ]:
            with self.subTest(name=name):
                archive = io.BytesIO()
                with tarfile.open(fileobj=archive, mode="w") as tar:
                    info = tarfile.TarInfo(name)
                    info.type = kind
                    info.linkname = "../outside"
                    tar.addfile(info)
                archive.seek(0)
                with self.assertRaisesRegex(ValueError, "archive entry"):
                    pull.unpack(archive, self.releases)
                self.assertFalse(list(self.releases.iterdir()))


if __name__ == "__main__":
    unittest.main()
