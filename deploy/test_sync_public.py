"""Offline tests. Run with python3 -I -B deploy/test_sync_public.py."""

import base64
from contextlib import redirect_stdout
import importlib.util
import io
import json
from pathlib import Path
import socket
import ssl
import tempfile
import unittest
from unittest.mock import patch
from urllib.parse import quote


spec = importlib.util.spec_from_file_location("sync_public", Path(__file__).with_name("sync_public.py"))
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)

UUID = "ebd27ea7-f6a1-4c7a-a51e-eb0f321a7187"
UPLOAD = f"/uploads/{UUID}.webp"
PHOTO = "/gallery/相册/山 顶.png"
ASSET = "/post-assets/tree.webp"
WEBP = base64.b64decode("UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA")
PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=")
POST = {"slug": "算法/树-1", "markdown": "---\ntitle: 树\n---\n![图](/post-assets/tree.webp)\n"}
EMPTY = {"version": 1, "posts": [], "images": []}


def export(**updates):
    return json.dumps({**EMPTY, **updates}, ensure_ascii=False).encode()


class SyncTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name) / "published"
        self.enterContext(patch.object(sync, "ROOT", self.root))
        self.log = io.StringIO()
        self.enterContext(redirect_stdout(self.log))
        self.sleep = self.enterContext(patch.object(sync.time, "sleep"))
        self.connect = self.enterContext(patch.object(sync.http.client, "HTTPSConnection"))
        self.connect.side_effect = AssertionError("Unexpected network request")
        self.old = self.root / "posts/old.md"
        self.old.parent.mkdir(parents=True)
        self.old.write_bytes(b"old")

    def test_chinese_posts_and_images_replace_only_after_full_validation(self):
        existing = self.root / "gallery/articles/withdrawn.png"
        existing.parent.mkdir(parents=True)
        existing.write_bytes(PNG)
        payloads = {
            sync.EXPORT: export(posts=[POST], images=[UPLOAD, quote(PHOTO), ASSET]),
            UPLOAD: WEBP, quote(PHOTO): PNG, ASSET: WEBP,
        }

        def fetch(path, mime, limit):
            self.assertEqual(self.old.read_bytes(), b"old")
            self.assertEqual(existing.read_bytes(), PNG)
            self.assertLessEqual(len(payloads[path]), limit)
            return payloads.pop(path)

        sync.sync(fetch)
        self.assertFalse(payloads)
        self.assertFalse(self.old.exists())
        self.assertFalse(existing.exists())
        self.assertEqual((self.root / "posts/算法/树-1.md").read_bytes(), POST["markdown"].encode())
        for image, data in ((UPLOAD, WEBP), (ASSET, WEBP), (PHOTO, PNG)):
            self.assertEqual((self.root / image[1:]).read_bytes(), data)
        sync.sync(lambda *_: export())
        self.assertFalse(list(self.root.iterdir()))

    def test_all_paths_checked_before_any_image_request(self):
        for url in (
            "https://example.com/a.png", "//example.com/a.png", "/uploads/doc.bin",
            "/uploads/abc.webp", f"/uploads/{UUID}.thumb.webp", "/gallery/x/.secret.png",
            "/gallery/%2e%2e/a.jpg", "/gallery/x/y%2fz.png", "/gallery/x/a%255c.png",
            "/gallery/foo/dir/image.png", "/gallery/private/a.png", "/gallery/friends/a.png",
            "/gallery/%E5%90%8D%E7%89%87/a.webp", "/gallery/潜能插画/a.png",
            "/gallery/STUDIO-cards/a.png", "/post-assets/ENDfield.webp", "/gallery/明日方舟/a.png",
            "/gallery/desktop/a.png", "/gallery/Mobile/a.webp",
            "/post-assets/aux.png", "/post-assets/a.png?download", "/post-assets/a%00.png",
            "/post-assets/p.svg", "/post-assets/../.git/config", "/post-assets/%ff.png",
        ):
            with self.subTest(url=url), self.assertRaises(ValueError):
                sync.sync(lambda path, *_: export(images=[UPLOAD, url]) if path == sync.EXPORT
                          else self.fail("unexpected image request"))
        self.assertEqual(self.old.read_bytes(), b"old")

    def test_invalid_manifest_never_replaces_snapshot(self):
        for doc in (
            b"{}", b'{"version":1,"posts":[],"images":[],"images":[]}',
            export(version=True), export(posts=[{**POST, "draft": True}]),
            export(posts=[POST, POST]), export(posts=[{**POST, "markdown": "   "}]),
            export(images=[PHOTO, quote(PHOTO)]), export(images="wrong type"),
            *(export(posts=[{**POST, "slug": slug}]) for slug in (
                "../x", "x/../y", "/absolute", "a//b", ".git", "x%2fy", "x\\y", "C:Temp",
                "nul", "x/" + "山" * 90, "a" * 181, "", 5,
            )),
        ):
            with self.subTest(doc=doc[:70]), self.assertRaises(ValueError):
                sync.sync(lambda *_: doc)
            self.assertEqual(self.old.read_bytes(), b"old")

    def test_mismatched_or_oversized_image_rolls_back(self):
        for data in (b"not an image", PNG, WEBP[:-1], WEBP + b"z" * 200):
            with self.subTest(size=len(data)), patch.object(sync, "MAX_IMAGE", 128):
                files = {sync.EXPORT: export(posts=[POST], images=[UPLOAD]), UPLOAD: data}
                with self.assertRaises(ValueError):
                    sync.sync(lambda path, *_: files[path])
                self.assertEqual(self.old.read_bytes(), b"old")
                self.assertEqual(list(self.root.iterdir()), [self.old.parent])
        with patch.object(sync, "MAX_TOTAL", 4), self.assertRaises(ValueError):
            sync.sync(lambda *_: export(posts=[POST]))
        self.assertEqual(self.old.read_bytes(), b"old")

    def test_failed_install_restores_previous_trees(self):
        replace = Path.replace

        def fail_once(path, other):
            if other == self.root / "uploads":
                raise OSError("test filesystem error")
            return replace(path, other)

        files = {sync.EXPORT: export(posts=[POST], images=[UPLOAD]), UPLOAD: WEBP}
        with patch.object(Path, "replace", fail_once), self.assertRaises(OSError):
            sync.sync(lambda path, *_: files[path])
        self.assertEqual(self.old.read_bytes(), b"old")
        self.assertEqual(list(self.root.iterdir()), [self.old.parent])

    def test_link_to_outside_is_rejected(self):
        try:
            (self.root / "uploads").symlink_to(self.root.parent, target_is_directory=True)
        except OSError:
            self.skipTest("symlinks unavailable")
        with self.assertRaises(ValueError):
            sync.sync(lambda *_: export())
        self.assertEqual(self.old.read_bytes(), b"old")

    def test_fixed_host_tls_redirect_type_and_length_checks(self):
        self.connect.side_effect = None
        connection = self.connect.return_value
        response = connection.getresponse.return_value
        response.chunked = False
        data = export()
        for status, mime, size in (
            (302, "application/json", len(data)), (200, "text/html", len(data)),
            (403, "application/json", len(data)), (200, "application/json", sync.MAX_MANIFEST+1),
        ):
            response.status = status
            response.getheader.side_effect = {"Content-Type": mime, "Content-Length": str(size)}.get
            response.read1.side_effect = [data, b""]
            with self.assertRaises((ValueError, OSError)):
                sync.sync()
            self.assertEqual(self.old.read_bytes(), b"old")
        self.assertEqual(connection.request.call_count, 4)
        self.sleep.assert_not_called()
        for call in self.connect.call_args_list:
            self.assertEqual(call.args, ("console.gufengqwq.top",))
            self.assertTrue(call.kwargs["context"].check_hostname)
            self.assertEqual(call.kwargs["context"].verify_mode, ssl.CERT_REQUIRED)
        for call in connection.request.call_args_list:
            self.assertEqual(call.args, ("GET", "/api/public/export"))

    def test_retry_then_verified_blog_fallback_reused_for_images(self):
        self.connect.side_effect = None
        connection = self.connect.return_value
        connection.request.side_effect = [socket.gaierror(-3, "lookup"), ssl.SSLEOFError(), None, None]
        response = connection.getresponse.return_value
        response.status = 200
        response.chunked = True
        response.getheader.side_effect = lambda name, default=None: (
            connection.request.call_args.kwargs["headers"]["Accept"]
            if name == "Content-Type" else default
        )
        response.read1.side_effect = [export(images=[UPLOAD]), b"", WEBP, b""]
        sync.sync()
        self.assertEqual((self.root / UPLOAD[1:]).read_bytes(), WEBP)
        self.assertEqual([c.args[0] for c in self.connect.call_args_list], [
            "console.gufengqwq.top", "console.gufengqwq.top",
            "blog.gufengqwq.top", "blog.gufengqwq.top",
        ])
        for call in self.connect.call_args_list:
            context = call.kwargs["context"]
            self.assertTrue(context.check_hostname)
            self.assertEqual(context.verify_mode, ssl.CERT_REQUIRED)
        self.assertEqual([c.args[0] for c in self.sleep.call_args_list], [1, 2])
        self.assertEqual(connection.close.call_count, 4)

    def test_retry_truncated_response_and_report_failure_without_remote_content(self):
        self.connect.side_effect = None
        response = self.connect.return_value.getresponse.return_value
        response.status = 200
        response.chunked = False
        data = export()
        response.getheader.side_effect = {
            "Content-Type": "application/json", "Content-Length": str(len(data)),
        }.get
        response.read1.side_effect = [data[:-2], b"", data, b""]
        sync.sync()
        self.assertEqual(self.connect.call_count, 2)
        self.assertFalse(self.old.exists())

        self.old.parent.mkdir()
        self.old.write_bytes(b"old")
        response.status = 503
        self.assertEqual(sync.main(), 1)
        output = self.log.getvalue()
        self.assertIn("::error title=Public content sync failed::", output)
        self.assertIn("console.gufengqwq.top: HTTP 503", output)
        self.assertIn("blog.gufengqwq.top: HTTP 503", output)
        self.assertEqual(self.old.read_bytes(), b"old")
        self.connect.side_effect = ssl.SSLCertVerificationError("untrusted remote text")
        self.assertEqual(sync.main(), 1)
        self.assertIn("TLS certificate verification failed", self.log.getvalue())
        self.assertNotIn("untrusted remote text", self.log.getvalue())

    def test_keep_existing_copy_only_on_a_network_disconnect(self):
        self.connect.side_effect = [ConnectionResetError(), TimeoutError(),
                                    sync.http.client.RemoteDisconnected()]
        self.assertEqual(sync.main(keep_on_disconnect=True), 0)
        self.assertIn("::warning title=Public mirror unchanged::", self.log.getvalue())
        for failure in (ssl.SSLCertVerificationError(), sync.ResponseError(403),
                        ValueError("Invalid image data"), ConnectionResetError()):
            self.connect.side_effect = failure
            self.assertEqual(sync.main(keep_on_disconnect=not isinstance(failure, ConnectionResetError)), 1)
        self.assertEqual(self.old.read_bytes(), b"old")

    def test_chunked_download_checks_actual_size_without_length_header(self):
        self.connect.side_effect = None
        connection = self.connect.return_value
        response = connection.getresponse.return_value
        response.status = 200
        response.chunked = True
        response.getheader.side_effect = {"Content-Type": "application/json; charset=utf-8"}.get
        data = export(posts=[POST])
        with patch.object(sync, "MAX_MANIFEST", len(data)):
            response.read1.side_effect = [data, b" ", b""]
            with self.assertRaises(ValueError):
                sync.sync()
            self.assertEqual(self.old.read_bytes(), b"old")
            response.read1.side_effect = [data[:8], data[8:], b""]
            sync.sync()
        self.assertFalse(self.old.exists())
        self.assertEqual(connection.close.call_count, 2)


if __name__ == "__main__":
    unittest.main()
