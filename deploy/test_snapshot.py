"""Linux integration tests; run with python3 -I -B deploy/test_snapshot.py."""

from contextlib import closing, redirect_stdout
import hashlib
import importlib.util
import io
import json
import os
from pathlib import Path
import sqlite3
import stat
import sys
import tempfile
import unittest
from unittest.mock import patch


spec = importlib.util.spec_from_file_location("snapshot", Path(__file__).with_name("snapshot.py"))
snapshot = importlib.util.module_from_spec(spec)
spec.loader.exec_module(snapshot)

IMAGE = "ebd27ea7-f6a1-4c7a-a51e-eb0f321a7187"
FILE = "1530cdf5-b9d9-42f4-b55c-91ea27939fe5"
NEW = "760aaffa-24bb-4a10-ade6-ebb7885ec375"


@unittest.skipUnless(sys.platform.startswith("linux"), "requires Linux flock and directory fds")
class SnapshotTests(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        root = Path(work.name).resolve()
        self.data = root / "data"
        self.backups = root / "backups"
        self.backups.mkdir(mode=0o700)
        self.assets = {
            "post-assets/article.cpp": b"source",
            "post-assets/diagrams/picture.webp": b"diagram",
            f"uploads/{IMAGE}.webp": b"image",
            f"uploads/{IMAGE}.thumb.webp": b"thumbnail",
            f"uploads/files/docs/\u7b14\u8bb0/{FILE}.bin": b"document",
            "uploads/notes.txt": b"additional data",
        }
        for name, content in self.assets.items():
            path = self.data / name
            path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
            path.write_bytes(content)
        (self.data / "uploads/images/empty").mkdir(parents=True)
        (self.data / "uploads/.upload-running.part").write_bytes(b"partial")
        (self.data / f"uploads/images/{NEW}.webp").write_bytes(b"encoding")
        self.db = sqlite3.connect(self.data / "studio.sqlite")
        self.addCleanup(self.db.close)
        self.db.executescript("""
            PRAGMA journal_mode=WAL;
            PRAGMA wal_autocheckpoint=0;
            CREATE TABLE media (id TEXT PRIMARY KEY, kind TEXT, folder TEXT, size INTEGER);
            CREATE TABLE posts (id INTEGER PRIMARY KEY, body TEXT);
            INSERT INTO posts VALUES (1, 'draft in WAL');
        """)
        self.db.executemany("INSERT INTO media VALUES (?, ?, ?, ?)", [
            (IMAGE, "images", "articles", 5),
            (FILE, "files", "docs/\u7b14\u8bb0", 8),
        ])
        self.db.commit()

    def take(self):
        return self.backups / snapshot.snapshot(self.data, self.backups)

    def test_restore_online_database_with_committed_wal_and_exact_manifest(self):
        self.assertGreater((self.data / "studio.sqlite-wal").stat().st_size, 0)
        self.db.execute("INSERT INTO posts VALUES (2, 'uncommitted')")
        saved = self.take()
        self.assertIsNotNone(snapshot.NAME.fullmatch(saved.name))
        manifest = json.loads((saved / "manifest.json").read_bytes())
        self.assertEqual(set(manifest), {"version", "directories", "files"})
        self.assertEqual(manifest["version"], 1)
        self.assertEqual(set(manifest["files"]), {"studio.sqlite", *self.assets})
        directories = {p.relative_to(self.data).as_posix()
                       for p in self.data.rglob("*") if p.is_dir()}
        self.assertEqual(manifest["directories"], sorted(directories))
        expected = set(manifest["files"]) | directories | {"manifest.json"}
        self.assertEqual({p.relative_to(saved).as_posix() for p in saved.rglob("*")}, expected)
        for path in (saved, *saved.rglob("*")):
            self.assertEqual(stat.S_IMODE(path.stat().st_mode), 0o700 if path.is_dir() else 0o600)
            if path.is_file():
                self.assertEqual(path.stat().st_nlink, 1)
        restore = saved.parent.parent / "restore"
        restore.mkdir()
        for directory in manifest["directories"]:
            (restore / directory).mkdir()
        for name, entry in manifest["files"].items():
            content = (saved / name).read_bytes()
            self.assertEqual(entry, {"size": len(content),
                                     "sha256": hashlib.sha256(content).hexdigest()})
            if name in self.assets:
                self.assertEqual(content, self.assets[name])
            (restore / name).write_bytes(content)
        with closing(sqlite3.connect(restore / "studio.sqlite")) as db:
            self.assertEqual(db.execute("PRAGMA quick_check").fetchall(), [("ok",)])
            self.assertEqual(db.execute("SELECT * FROM posts").fetchall(), [(1, "draft in WAL")])
            self.assertEqual(db.execute("SELECT COUNT(*) FROM media").fetchone(), (2,))
        self.assertEqual(self.db.execute("PRAGMA journal_mode").fetchone(), ("wal",))

    def test_hardlinks_only_between_verified_copies_and_retention(self):
        unrelated = self.backups / "other"
        unrelated.mkdir()
        first = self.take()
        changed = "post-assets/article.cpp"
        (self.data / changed).write_bytes(b"edited")
        second = self.take()
        for name in self.assets:
            self.assertFalse((second / name).samefile(self.data / name))
            self.assertEqual((first / name).samefile(second / name), name != changed)
        self.assertFalse((first / "studio.sqlite").samefile(second / "studio.sqlite"))
        self.assertEqual((first / changed).read_bytes(), b"source")
        self.assertEqual((second / changed).read_bytes(), b"edited")
        latest = [self.take() for _ in range(7)]
        self.assertEqual(set(self.backups.iterdir()), {unrelated, *latest})
        self.assertEqual((latest[-1] / changed).read_bytes(), b"edited")

    def test_concurrent_upload_only_included_after_commit_at_snapshot_time(self):
        backup = snapshot.database
        image = "uploads/images/" + NEW + ".webp"
        thumb = "uploads/images/" + NEW + ".thumb.webp"

        def finish_upload(source, destination):
            required = backup(source, destination)
            (self.data / "uploads/.upload-running.part").unlink()
            (self.data / "uploads/images/articles").mkdir()
            for name in (image, thumb):
                path = self.data / name
                path.write_bytes(b"complete")
                path.rename(path.parent / "articles" / path.name)
            self.db.execute("INSERT INTO media VALUES (?, 'images', 'articles', 8)", (NEW,))
            self.db.commit()
            return required

        with patch.object(snapshot, "database", side_effect=finish_upload):
            first = self.take()
        second = self.take()
        for saved, count in [(first, 0), (second, 1)]:
            with closing(sqlite3.connect(saved / "studio.sqlite")) as db:
                self.assertEqual(db.execute("SELECT COUNT(*) FROM media WHERE id = ?", (NEW,)).fetchone(),
                                 (count,))
            self.assertEqual(len(list(saved.rglob(NEW + "*"))), 2 * count)

    def test_move_after_database_copy_restarts_with_new_paths(self):
        backup = snapshot.database
        old = Path("uploads/files/docs/\u7b14\u8bb0") / (FILE + ".bin")
        new = Path("uploads/files/archive") / old.name
        attempts = []

        def move_after_first_copy(source, destination):
            required = backup(source, destination)
            attempts.append(destination.parent)
            if len(attempts) == 1:
                (self.data / new).parent.mkdir()
                os.link(self.data / old, self.data / new)
                self.db.execute("UPDATE media SET folder = 'archive' WHERE id = ?", (FILE,))
                self.db.commit()
                (self.data / old).unlink()
            return required

        with patch.object(snapshot, "database", side_effect=move_after_first_copy):
            saved = self.take()
        self.assertEqual(len(attempts), 2)
        self.assertNotEqual(*attempts)
        self.assertEqual(list(self.backups.iterdir()), [saved])
        manifest = json.loads((saved / "manifest.json").read_bytes())
        self.assertNotIn(old.as_posix(), manifest["files"])
        self.assertIn(new.as_posix(), manifest["files"])
        self.assertEqual((saved / new).read_bytes(), b"document")
        with closing(sqlite3.connect(saved / "studio.sqlite")) as db:
            self.assertEqual(db.execute("SELECT folder FROM media WHERE id = ?", (FILE,)).fetchone(),
                             ("archive",))

    def check_delete_during(self, operation):
        original = getattr(os, operation)
        trigger = IMAGE + ".thumb.webp"

        def remove(name, *args, **kwargs):
            if name == trigger and kwargs.get("dir_fd") is not None:
                self.db.execute("DELETE FROM media WHERE id = ?", (IMAGE,))
                self.db.commit()
                (self.data / "uploads" / trigger).unlink()
                (self.data / "uploads" / (IMAGE + ".webp")).unlink()
            return original(name, *args, **kwargs)

        with (patch.object(os, operation, side_effect=remove),
              patch.object(snapshot, "database", wraps=snapshot.database) as database):
            saved = self.take()
        self.assertEqual(database.call_count, 2)
        self.assertEqual(list(self.backups.iterdir()), [saved])
        self.assertEqual(list(saved.rglob(IMAGE + "*")), [])
        with closing(sqlite3.connect(saved / "studio.sqlite")) as db:
            self.assertEqual(db.execute("SELECT id FROM media").fetchall(), [(FILE,)])

    def test_delete_between_listing_and_stat(self):
        self.check_delete_during("stat")

    def test_delete_between_stat_and_open(self):
        self.check_delete_during("open")

    def test_missing_media_or_bad_size_aborts_without_pruning(self):
        previous = {self.take() for _ in range(7)}
        for path in [self.data / f"uploads/{IMAGE}.thumb.webp", self.data / f"uploads/{IMAGE}.webp"]:
            content = path.read_bytes()
            path.unlink()
            with (patch.object(snapshot, "database", wraps=snapshot.database) as database,
                  self.assertRaisesRegex(snapshot.MissingMedia, "missing media")):
                self.take()
            self.assertEqual(database.call_count, 2)
            path.write_bytes(content)
        self.db.execute("UPDATE media SET size = size + 1")
        self.db.commit()
        with (patch.object(snapshot, "database", wraps=snapshot.database) as database,
              self.assertRaisesRegex(ValueError, "size")):
            self.take()
        self.assertEqual(database.call_count, 1)
        self.assertEqual(set(self.backups.iterdir()), previous)

    def test_links_special_files_and_bad_database_are_rejected(self):
        for path in [self.data / "uploads/images/link", self.data / "post-assets/link.part",
                     self.data / "studio.sqlite-journal"]:
            for target in [self.data / "post-assets", self.data / "uploads/notes.txt"]:
                path.symlink_to(target)
                with self.assertRaises(ValueError):
                    self.take()
                path.unlink()
        fifo = self.data / "uploads/fifo"
        os.mkfifo(fifo)
        with self.assertRaises(ValueError):
            self.take()
        fifo.unlink()
        self.db.close()
        path = self.data / "studio.sqlite"
        path.write_bytes(b"invalid SQLite database")
        with self.assertRaises(sqlite3.DatabaseError):
            self.take()
        path.unlink()
        path.symlink_to(self.data / "uploads/notes.txt")
        with self.assertRaises(ValueError):
            self.take()
        self.assertEqual(list(self.backups.iterdir()), [])

    def test_lock_permissions_and_copy_failure(self):
        import fcntl

        self.backups.chmod(0o755)
        with self.assertRaises(PermissionError):
            self.take()
        self.backups.chmod(0o700)
        with snapshot.directory(self.backups) as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            with self.assertRaises(BlockingIOError):
                self.take()
        previous = self.take()
        for error in (OSError("disk full"), FileNotFoundError("unrelated path")):
            with (patch.object(snapshot, "copy_asset", side_effect=error),
                  patch.object(snapshot, "database", wraps=snapshot.database) as database,
                  self.assertRaisesRegex(type(error), str(error))):
                self.take()
            self.assertEqual(database.call_count, 1)
        self.assertEqual(list(self.backups.iterdir()), [previous])

    def test_cli_accepts_no_arguments_and_prints_only_basename(self):
        import pwd

        output = io.StringIO()
        previous = os.umask(0o077)
        self.addCleanup(os.umask, previous)
        with (patch.object(snapshot, "DATA", self.data), patch.object(snapshot, "BACKUPS", self.backups),
              patch.object(pwd, "getpwuid") as account, redirect_stdout(output)):
            account.return_value.pw_name = "gufeng-blog"
            with patch.object(sys, "argv", ["snapshot.py", "/tmp"]):
                with self.assertRaises(SystemExit):
                    snapshot.main()
            with patch.object(sys, "argv", ["snapshot.py"]):
                if os.geteuid() == 0:
                    with self.assertRaises(SystemExit):
                        snapshot.main()
                    return
                snapshot.main()
        self.assertEqual(output.getvalue(), next(self.backups.iterdir()).name + "\n")


if __name__ == "__main__":
    unittest.main()
