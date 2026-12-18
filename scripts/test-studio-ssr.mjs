import assert from "node:assert/strict";
import test from "node:test";
import { launchStudio } from "./studio-test-fixture.mjs";

test("built Firefly site serves live SQLite data", {
	timeout: 120_000,
}, async (t) => {
	const { origin, password } = await launchStudio(t);

	async function page(path, expected = 200) {
		const res = await fetch(origin + path, { redirect: "manual" });
		assert.equal(res.status, expected, path);
		return res.text();
	}
	let cookie = "";
	async function api(path, method = "GET", data = undefined) {
		const res = await fetch(`${origin}/api/${path}`, {
			method,
			headers: {
				cookie,
				origin,
				"Content-Type": "application/json",
				"X-Firefly": "studio",
			},
			body: JSON.stringify(data),
		});
		assert.ok(res.ok, `${method} ${path} returned ${res.status}`);
		if (res.headers.has("set-cookie"))
			cookie = res.headers.get("set-cookie").split(";")[0];
		return res.json();
	}

	await page("/api/admin/status", 401);
	await api("admin/login", "POST", { password });

	await t.test(
		"imports the original article and serves media and admin assets",
		async () => {
			const article = await page("/posts/segtree/segtree/");
			for (const text of [
				"线段树从入门到入土",
				"/post-assets/",
				"expressive-code",
				"katex",
			]) {
				assert.ok(article.includes(text), text);
			}
			const asset = article.match(/\/post-assets\/[\w-]+\.webp/)?.[0];
			assert.ok(asset);
			assert.equal((await fetch(origin + asset)).status, 200);
			await page("/admin/");
			await page("/studio-preview/");
		},
	);

	await t.test(
		"publishing and retracting a post updates every public view",
		async () => {
			const data = {
				title: "FireflyLiveTest",
				slug: "算法/分块",
				category: "LiveCategory",
				tags: ["LiveTag"],
				series: "LiveSeries",
				body: "## LiveHeading\n\nLiveBody $x^2$",
				draft: true,
			};
			const url = `/posts/${data.slug}/`;
			const paths = [
				["/", data.title],
				["/archive/", data.title],
				["/categories/", data.category],
				["/tags/", data.tags[0]],
				["/series/", data.series],
				["/rss.xml", data.title],
				["/atom.xml", data.title],
				["/llms.txt", data.title],
				["/api/allPostMeta.json", data.title],
				["/sitemap-index.xml", encodeURI(url)],
				["/api/public/search?q=LiveBody", data.title],
			];
			const draft = await api("admin/posts", "POST", data);
			await page(url, 404);
			const endpoint = `admin/posts/${draft.id}`;
			const published = await api(endpoint, "PUT", { ...draft, draft: false });
			const article = await page(`${url}?utm_source=test`);
			const canonical = article.match(
				/<link rel="canonical" href="([^"]+)"/,
			)?.[1];
			assert.equal(canonical, new URL(url, "https://blog.gufengqwq.top").href);
			for (const text of [data.title, "LiveHeading", "LiveBody", "katex"])
				assert.ok(article.includes(text), text);
			for (const [path, text] of paths)
				assert.ok((await page(path)).includes(text), path);
			await api(endpoint, "PUT", { ...published, draft: true });
			await page(url, 404);
			for (const [path, text] of paths)
				assert.ok(!(await page(path)).includes(text), path);
		},
	);

	await t.test(
		"moderated friend links and settings are reflected in SSR",
		async () => {
			await api("public/comments", "POST", {
				path: "/friends/",
				author: "Tester",
				body: "站点名称：LiveFriend\n站点链接：https://example.org/",
			});
			const { items } = await api("admin/comments?friend=1");
			assert.equal(items[0]?.friend?.title, "LiveFriend");
			assert.ok(!(await page("/friends/")).includes("LiveFriend"));
			await api("admin/friends", "POST", {
				...items[0].friend,
				commentId: items[0].id,
			});
			assert.ok((await page("/friends/")).includes("LiveFriend"));
			const settings = await api("admin/settings");
			await api("admin/settings", "PUT", {
				...settings,
				title: "LiveTitle</script>",
				bannerTitle: "LiveBanner",
				bio: "LiveBio",
			});
			const home = await page("/");
			assert.ok(home.includes("LiveBanner") && home.includes("LiveBio"));
			assert.ok(home.includes("LiveTitle&lt;/script&gt;"));
			const json = home.match(
				/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
			)?.[1];
			assert.ok(json);
			assert.ok(
				JSON.stringify(JSON.parse(json)).includes("LiveTitle</script>"),
			);
		},
	);
});
