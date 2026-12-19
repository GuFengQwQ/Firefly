"""Mirror the console's public export only. Run with python3 -I -B deploy/sync_public.py."""

import http.client
import json
from pathlib import Path
import re
import socket
import ssl
import sys
import tempfile
import time
import unicodedata
from urllib.parse import quote, unquote

HOST = "console.gufengqwq.top"
BACKUP = "blog.gufengqwq.top"
EXPORT = "/api/public/export"
ROOT = Path(__file__).resolve().parents[1] / "published"
TREES = ("posts", "uploads", "gallery", "post-assets")
MIB = 1024 * 1024
MAX_MANIFEST = 32 * MIB
MAX_IMAGE = 99 * MIB  # Leave room below GitHub's 100 MiB per-file limit.
MAX_TOTAL = 512 * MIB
FORMATS = {
    ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
    ".png": "image/png", ".gif": "image/gif", ".avif": "image/avif",
}
UPLOAD = re.compile(r"[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\.webp")
DEVICE = re.compile(r"(?:con|prn|aux|nul|com\d|lpt\d)(?:\.|$)", re.I)
BLOCKED = ("studio", "endfield", "arknights", "game", "private", "encrypted",
           "明日方舟", "终末地", "游戏")
UI = {"friends", "ui", "favicon", "effects", "logo", "avatar", "firefly-2026",
      "desktop", "mobile",
      "desktopwallpaper", "mobilewallpaper"}


class ResponseError(OSError):
    def __init__(self, status):
        self.status = status
        super().__init__(f"HTTP {status}")


class DownloadError(OSError):
    """Safe to display in Actions. Contains no remote headers, bodies or filenames."""


class Disconnected(DownloadError):
    """Neither configured HTTPS endpoint could be reached."""


def download(path, mime, limit, *, host=HOST):
    # Use the chosen host for TCP, SNI, certificate verification and Host.
    # HTTPSConnection ignores proxy settings and never follows redirects.
    if host not in (HOST, BACKUP):
        raise ValueError("Unknown public export host")
    client = http.client.HTTPSConnection(host, timeout=15, context=ssl.create_default_context())
    deadline = time.monotonic() + 90
    try:
        client.request("GET", path, headers={"Accept": mime, "Accept-Encoding": "identity"})
        response = client.getresponse()
        if response.status != 200:
            raise ResponseError(response.status)
        if (response.getheader("Content-Type", "").partition(";")[0].strip().lower() != mime
                or response.getheader("Content-Encoding", "identity").lower() != "identity"):
            raise ValueError("Unexpected response type")
        size = response.getheader("Content-Length")
        if size is not None and (not re.fullmatch(r"[0-9]{1,10}", size)
                                 or int(size) > limit or response.chunked):
            raise ValueError("Invalid response size")
        data = bytearray()
        while chunk := response.read1(128 * 1024):
            if len(data) + len(chunk) > limit or time.monotonic() > deadline:
                raise ValueError("Download limit exceeded")
            data.extend(chunk)
        if size is not None and len(data) != int(size):
            raise http.client.IncompleteRead(b"", int(size) - len(data))
        return bytes(data)
    finally:
        client.close()


def reason(error):
    if isinstance(error, (ResponseError, DownloadError)) or type(error) is ValueError:
        return str(error)
    if isinstance(error, socket.gaierror):
        return f"DNS resolution failed ({error.errno})"
    if isinstance(error, ssl.SSLCertVerificationError):
        return f"TLS certificate verification failed ({getattr(error, 'verify_code', '?')})"
    if isinstance(error, ssl.SSLError):
        return f"TLS {getattr(error, 'reason', None) or type(error).__name__}"
    if isinstance(error, OSError) and error.errno is not None:
        return f"{type(error).__name__} (errno {error.errno})"
    return type(error).__name__


def public_source():
    # Prefer the host that last worked during this sync, so a DNS outage
    # doesn't delay every image. Never retry a redirect or validation failure.
    first, other = HOST, BACKUP

    def fetch(path, mime, limit):
        nonlocal first, other
        failures = []
        offline = True
        resource = "manifest" if path == EXPORT else "image"
        for host, delay in ((first, 0), (first, 1), (other, 2)):
            if delay:
                time.sleep(delay)
            try:
                data = download(path, mime, limit, host=host)
            except (OSError, http.client.HTTPException) as error:
                offline = offline and isinstance(error, (
                    ConnectionError, TimeoutError, socket.gaierror, ssl.SSLEOFError,
                ))
                failures.append(f"{host}: {reason(error)}")
                if isinstance(error, ResponseError) and error.status not in (
                    408, 425, 429, 500, 502, 503, 504
                ):
                    break
            else:
                if host != first:
                    first, other = other, first
                if failures:
                    print(f"Fetched {resource} from {host} after " + "; ".join(failures))
                return data
        failure = Disconnected if offline else DownloadError
        raise failure(f"Failed to download {resource}. " + "; ".join(failures))

    return fetch


def component(value):
    # Reject hidden files, Windows device names and all encoded separators,
    # including double encoding. Never pass untrusted text to a URL joiner.
    if (not value or value.startswith(".") or value != value.strip() or value.endswith(".")
            or DEVICE.match(value) or len(value.encode()) > 255
            or any(c in '<>:"/\\|?*#%' or unicodedata.category(c).startswith("C") for c in value)):
        raise ValueError("Unsafe path component")
    return value


def post_path(slug):
    if (not isinstance(slug, str) or len(slug) > 180
            or not re.fullmatch(r"[\w-]+(?:/[\w-]+)*", slug)):
        raise ValueError("Invalid post slug")
    parts = slug.split("/")
    parts[-1] += ".md"
    return Path("posts", *(component(p) for p in parts))


def image_path(url):
    if not isinstance(url, str) or len(url) > 2048 or not url.startswith("/"):
        raise ValueError("Invalid image URL")
    parts = url[1:].split("/")
    root = parts[0]
    names = [component(unquote(p, errors="strict")) for p in parts[1:]]
    for part in names:
        name = unicodedata.normalize("NFKC", part).casefold()
        if name in UI or name.startswith(BLOCKED) or "名片" in name or "潜能" in name:
            raise ValueError("Image is not public")
    if root == "uploads" and len(names) == 1 and UPLOAD.fullmatch(names[0]):
        pass
    elif root == "gallery" and len(names) == 2:
        if not re.fullmatch(r"[\w-][\w -]{0,39}", names[0]):
            raise ValueError("Gallery folder is not public")
    elif root != "post-assets" or len(names) != 1:
        raise ValueError("Unknown image location")
    path = Path(root, *names)
    if path.suffix.lower() not in FORMATS:
        raise ValueError("Unsupported image extension")
    return path


def image_matches(data, mime):
    if mime == "image/webp":
        return (data[:4] == b"RIFF" and data[8:12] == b"WEBP"
                and data[12:16] in (b"VP8 ", b"VP8L", b"VP8X")
                and int.from_bytes(data[4:8], "little") + 8 == len(data))
    if mime == "image/png":
        return (data.startswith(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR")
                and data.endswith(b"IEND\xaeB\x60\x82"))
    if mime == "image/jpeg":
        return data.startswith(b"\xff\xd8\xff") and data.endswith(b"\xff\xd9")
    if mime == "image/gif":
        return data.startswith((b"GIF87a", b"GIF89a")) and data.endswith(b";")
    if mime == "image/avif" and data[4:8] == b"ftyp":
        end = int.from_bytes(data[:4], "big")
        return (16 <= end <= min(4096, len(data))
                and any(data[i:i+4] in (b"avif", b"avis") for i in range(8, end, 4) if i != 12))
    return False


def manifest(raw):
    if not isinstance(raw, bytes) or len(raw) > MAX_MANIFEST:
        raise ValueError("Oversized public export")

    def unique(pairs):
        fields = dict(pairs)
        if len(fields) != len(pairs):
            raise ValueError("Duplicate export field")
        return fields

    doc = json.loads(raw.decode("utf-8"), object_pairs_hook=unique)
    if (not isinstance(doc, dict) or doc.keys() != {"version", "posts", "images"}
            or type(doc["version"]) is not int or doc["version"] != 1
            or not isinstance(doc["posts"], list) or len(doc["posts"]) > 10000
            or not isinstance(doc["images"], list) or len(doc["images"]) > 10000):
        raise ValueError("Invalid public export")
    files = {}
    seen = set()

    def add(path, content):
        key = unicodedata.normalize("NFC", path.as_posix()).casefold()
        if key in seen:
            raise ValueError("Duplicate export destination")
        seen.add(key)
        files[path] = content

    for post in doc["posts"]:
        if not isinstance(post, dict) or post.keys() != {"slug", "markdown"}:
            raise ValueError("Invalid public post")
        text = post["markdown"]
        if (not isinstance(text, str) or not text.strip() or "\0" in text
                or len(text.encode()) > 2 * MIB):
            raise ValueError("Invalid Markdown")
        add(post_path(post["slug"]), text.encode())
    for url in doc["images"]:
        add(image_path(url), None)
    return files


def commit(stage):
    # Only touch the four generated trees. Keep the previous trees until all
    # renames succeed, including when an entire category has been withdrawn.
    moved = []
    try:
        for name in TREES:
            live, new, old = ROOT / name, stage / name, stage / ("old-" + name)
            if live.exists():
                live.replace(old)
            moved.append((live, new, old))
            if new.exists():
                new.replace(live)
    except BaseException:
        for live, new, old in reversed(moved):
            if live.exists():
                live.replace(new)
            if old.exists():
                old.replace(live)
        raise


def sync(fetch=None):
    if fetch is None:
        fetch = public_source()
    files = manifest(fetch(EXPORT, "application/json", MAX_MANIFEST))
    for folder in [ROOT, *(ROOT / name for name in TREES)]:
        if (folder.is_symlink() or (hasattr(folder, "is_junction") and folder.is_junction())
                or (folder.exists() and not folder.is_dir())):
            raise ValueError("Unsafe output directory")
    ROOT.mkdir(exist_ok=True)
    total = 0
    with tempfile.TemporaryDirectory(prefix=".sync-", dir=ROOT) as tmp:
        stage = Path(tmp)
        for path, data in files.items():
            if data is None:
                mime = FORMATS[path.suffix.lower()]
                limit = min(MAX_IMAGE, MAX_TOTAL - total)
                data = fetch("/" + quote(path.as_posix()), mime, limit)
                if not isinstance(data, bytes) or len(data) > limit or not image_matches(data, mime):
                    raise ValueError("Invalid image data")
            total += len(data)
            if total > MAX_TOTAL:
                raise ValueError("Public export exceeds disk budget")
            target = stage / path
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("xb") as output:
                output.write(data)
        commit(stage)
    print(f"Synced {len(files)} public files ({total} bytes)")


def main(keep_on_disconnect=False):
    try:
        sync()
    except Exception as error:
        message = reason(error).replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
        if keep_on_disconnect and isinstance(error, Disconnected):
            # commit() has not run. Leave the checked-out mirror unchanged.
            print(f"::warning title=Public mirror unchanged::{message}")
            return 0
        print(f"::error title=Public content sync failed::{message}")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:] == ["--keep-on-disconnect"]))
