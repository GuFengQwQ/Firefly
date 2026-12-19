#!/usr/bin/python3 -I
"""Take one private, restorable snapshot of the blog before activation."""

from contextlib import closing, contextmanager
from datetime import UTC, datetime
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import sqlite3
import stat
import sys
import tempfile
import time


DATA = Path("/var/lib/gufeng")
BACKUPS = Path("/var/backups/gufeng-studio")
KEEP = 7
NAME = re.compile(r"[0-9]{8}T[0-9]{6}\.[0-9]{6}Z")
UUID = r"[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}"
UPLOAD = re.compile(UUID + r"\.(?:bin|(?:thumb\.)?webp)")


class MissingMedia(ValueError):
    """A file referenced by the saved media table vanished from its expected path."""


@contextmanager
def directory(path):
    fd = os.open(path, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        yield fd
    finally:
        os.close(fd)


def database(source, destination):
    """Hold one SQLite read snapshot, including committed WAL pages."""
    for suffix in ("", "-wal", "-shm", "-journal"):
        file = source.with_name(source.name + suffix)
        try:
            info = file.lstat()
        except FileNotFoundError:
            if suffix:
                continue
            raise
        if not stat.S_ISREG(info.st_mode):
            raise ValueError("invalid SQLite file")
    deadline = time.monotonic() + 120

    def progress(status, remaining, total):
        if time.monotonic() > deadline:
            raise TimeoutError("SQLite backup timed out")

    destination.touch(mode=0o600, exist_ok=False)
    with (closing(sqlite3.connect(source.as_uri() + "?mode=ro", uri=True)) as live,
          closing(sqlite3.connect(destination)) as saved):
        live.execute("BEGIN")
        live.execute("SELECT 1 FROM sqlite_schema LIMIT 1").fetchone()
        live.backup(saved, pages=256, progress=progress)
        live.rollback()
        # Ensure the copy needs no sidecar files, even if the live DB uses WAL.
        if saved.execute("PRAGMA journal_mode=DELETE").fetchone() != ("delete",):
            raise ValueError("cannot finalize standalone SQLite database")
        if saved.execute("PRAGMA quick_check").fetchall() != [("ok",)]:
            raise ValueError("SQLite quick_check failed")
        required = {}
        for ident, kind, folder, size in saved.execute("SELECT id, kind, folder, size FROM media"):
            if (not re.fullmatch(UUID, ident) or kind not in ("images", "files")
                    or not isinstance(size, int) or size <= 0 or "\\" in folder
                    or any(part in ("", ".", "..") for part in folder.split("/"))):
                raise ValueError("invalid media record")
            # The service checks the legacy flat layout before the nested one.
            base = Path("uploads", kind, folder)
            name = ident + (".webp" if kind == "images" else ".bin")
            required[name] = (base / name, size)
            if kind == "images":
                thumb = ident + ".thumb.webp"
                required[thumb] = (base / thumb, None)
        return required


def file_info(path):
    with path.open("rb") as file:
        os.fsync(file.fileno())
        return {"size": os.fstat(file.fileno()).st_size,
                "sha256": hashlib.file_digest(file, "sha256").hexdigest()}


def copy_asset(source, target, previous):
    """Re-use only verified snapshot bytes. Never link to a live upload."""
    before = os.fstat(source.fileno())
    linked = False
    if previous is not None:
        try:
            old = previous.lstat()
        except FileNotFoundError:
            old = None
        if old is not None:
            if not stat.S_ISREG(old.st_mode) or previous.resolve(strict=True) != previous:
                raise ValueError("unexpected link in previous snapshot")
            if (old.st_size == before.st_size and stat.S_IMODE(old.st_mode) == 0o600
                    and not os.path.samestat(old, before)):
                digest = hashlib.file_digest(source, "sha256")
                with previous.open("rb") as prior:
                    if hashlib.file_digest(prior, "sha256").digest() == digest.digest():
                        os.link(previous, target, follow_symlinks=False)
                        linked = True
                if not linked:
                    source.seek(0)
    if not linked:
        digest = hashlib.sha256()
        with os.fdopen(os.open(target, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as saved:
            while chunk := source.read(1024 * 1024):
                saved.write(chunk)
                digest.update(chunk)
            saved.flush()
            os.fsync(saved.fileno())
    after = os.fstat(source.fileno())
    if (before.st_mtime_ns != after.st_mtime_ns or before.st_size != after.st_size
            or target.stat().st_size != after.st_size):
        raise RuntimeError("asset changed during snapshot")
    return {"size": after.st_size, "sha256": digest.hexdigest()}


def fail(error):
    # os.fwalk otherwise silently skips unreadable directories.
    raise error


def populate(data, stage, previous):
    required = database(data / "studio.sqlite", stage / "studio.sqlite")
    files = {"studio.sqlite": file_info(stage / "studio.sqlite")}
    directories = []
    for top in ("uploads", "post-assets"):
        root = data / top
        if not stat.S_ISDIR(root.lstat().st_mode):
            raise ValueError("missing or linked data directory")
        for current, dirs, names, fd in os.fwalk(root, onerror=fail, follow_symlinks=False):
            relative = Path(current).relative_to(data)
            (stage / relative).mkdir(mode=0o700)
            directories.append(relative.as_posix())
            for folder in dirs:
                if not stat.S_ISDIR(os.stat(folder, dir_fd=fd, follow_symlinks=False).st_mode):
                    raise ValueError("linked data directory")
            for name in names:
                path = relative / name
                upload = top == "uploads" and UPLOAD.fullmatch(name)
                expected = required.get(name) if upload else None
                needed = expected is not None and path in (Path("uploads", name), expected[0])
                try:
                    info = os.stat(name, dir_fd=fd, follow_symlinks=False)
                except FileNotFoundError as error:
                    if needed:
                        raise MissingMedia("missing media file or thumbnail") from error
                    # An upload may finish between directory listing and stat.
                    if name.endswith(".part") or upload:
                        continue
                    raise
                if not stat.S_ISREG(info.st_mode):
                    raise ValueError("linked or special data file")
                if name.endswith(".part"):
                    continue
                if upload:
                    # Sharp writes directly to final UUID paths before INSERT.
                    # A file absent from our database snapshot may be incomplete.
                    if not needed:
                        continue
                    if not info.st_size or expected[1] not in (None, info.st_size):
                        raise ValueError("media size does not match database")
                    del required[name]
                flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
                try:
                    handle = os.open(name, flags, dir_fd=fd)
                except FileNotFoundError as error:
                    if needed:
                        raise MissingMedia("missing media file or thumbnail") from error
                    raise
                with os.fdopen(handle, "rb") as source:
                    opened = os.fstat(source.fileno())
                    if not os.path.samestat(info, opened) or opened.st_size != info.st_size:
                        raise RuntimeError("asset replaced during snapshot")
                    files[path.as_posix()] = copy_asset(
                        source, stage / path, previous / path if previous else None)
    if required:
        raise MissingMedia("missing media file or thumbnail")
    manifest = {"version": 1, "files": files, "directories": sorted(directories)}
    path = stage / "manifest.json"
    with os.fdopen(os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600),
                   "w", encoding="utf-8") as file:
        json.dump(manifest, file, sort_keys=True, ensure_ascii=False)
        file.write("\n")
        file.flush()
        os.fsync(file.fileno())
    for name in [*reversed(directories), ""]:
        with directory(stage / name) as fd:
            os.fsync(fd)


def snapshot(data, backups):
    import fcntl

    if data.resolve(strict=True) != data or backups.resolve(strict=True) != backups:
        raise ValueError("snapshot roots must be real absolute directories")
    with directory(backups) as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        info = os.fstat(lock)
        if info.st_uid != os.geteuid() or stat.S_IMODE(info.st_mode) != 0o700:
            raise PermissionError("backup root must be private and owned by the blog user")
        history = sorted((item for item in backups.iterdir() if NAME.fullmatch(item.name)),
                         reverse=True)
        if any(not stat.S_ISDIR(item.lstat().st_mode) for item in history):
            raise ValueError("unexpected snapshot directory")
        name = datetime.now(UTC).strftime("%Y%m%dT%H%M%S.%fZ")
        target = backups / name
        if target.exists():
            raise FileExistsError("duplicate snapshot name")
        # A move or delete can commit after the DB copy but before we open
        # its files. Restart once with a fresh database, never mix generations.
        for attempt in range(2):
            stage = Path(tempfile.mkdtemp(prefix=".pending-", dir=backups))
            try:
                populate(data, stage, history[0] if history else None)
                stage.rename(target)
                os.fsync(lock)
                break
            except MissingMedia:
                if attempt:
                    raise
            finally:
                if stage.exists():
                    shutil.rmtree(stage)
        for expired in history[KEEP - 1:]:
            shutil.rmtree(expired)
        os.fsync(lock)
        return name


def main():
    import pwd

    if sys.argv[1:] or os.geteuid() == 0 or pwd.getpwuid(os.geteuid()).pw_name != "gufeng-blog":
        raise SystemExit("run as gufeng-blog without arguments")
    os.umask(0o077)
    print(snapshot(DATA, BACKUPS))


if __name__ == "__main__":
    main()
