import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import { blogOrigin, consoleOrigin } from "../src/components/studio/urls.ts";
import { mediaReferences } from "./media-references.ts";

const image = "/uploads/a788743b-f71f-4106-9254-004686f6be99.webp";
const thumb = image.replace(".webp", ".thumb.webp");
const file = image.replace(".webp", ".bin");

function setup(t: TestContext) {
	const db = new DatabaseSync(":memory:");
	t.after(() => db.close());
	return db;
}

test("current posts, draft Markdown and published HTML refer to one file by exact URL", (t) => {
	const db = setup(t);
	db.exec(`CREATE TABLE posts(id INTEGER PRIMARY KEY,slug TEXT,draft INTEGER,meta TEXT,body TEXT,rendered TEXT);
		CREATE TABLE post_history(snapshot TEXT);`);
	const insert = db.prepare("INSERT INTO posts VALUES(?,?,?,?,?,?)");
	insert.run(
		1,
		"算法/tree",
		0,
		JSON.stringify({ image: thumb }),
		"article",
		JSON.stringify({
			html: `<img src="${blogOrigin}${image}?v=2"><img src="${thumb}">`,
		}),
	);
	insert.run(
		2,
		"private",
		1,
		JSON.stringify({ assetRoot: "old/path" }),
		`![private][chart]

[chart]: ../../..${thumb}#section

[attachment](${file})`,
		null,
	);
	insert.run(
		3,
		"notes",
		0,
		JSON.stringify({ image: `${image}?token=private` }),
		"body",
		null,
	);
	insert.run(4, "inline", 0, "{}", `<a href="${file}?download">get</a>`, null);
	insert.run(
		5,
		"unrelated",
		0,
		"{}",
		`![foreign](https://elsewhere.example${image})
![foreign](//elsewhere.example${thumb})
![not an image](${image}.bak)
[query](https://elsewhere.example/?next=${file})

<!-- ![ignore](${image}) -->

\`![sample](${thumb})\`

\`\`\`md
![sample](${image})
\`\`\`

[unused]: ${file}`,
		null,
	);
	db.prepare("INSERT INTO post_history VALUES(?)").run(
		JSON.stringify({ body: `![old](${image})` }),
	);
	db.exec("PRAGMA query_only=ON");
	const refs = mediaReferences(db, image);
	assert.deepEqual(
		refs.map((r) => r.url),
		[
			`${blogOrigin}/posts/%E7%AE%97%E6%B3%95/tree/`,
			`${blogOrigin}/posts/notes/`,
			`${consoleOrigin}/#editor/2`,
		],
	);
	assert.match(refs[0].label, /正文和封面/);
	assert.match(refs[1].label, /封面/);
	assert.match(refs[2].label, /草稿/);
	assert.doesNotMatch(JSON.stringify(refs), /private|token|old|attachment/);
	assert.deepEqual(mediaReferences(db, thumb), refs);
	assert.deepEqual(
		mediaReferences(db, file).map((r) => r.url),
		[`${blogOrigin}/posts/inline/`, `${consoleOrigin}/#editor/2`],
	);
});

test("wallpaper lists, appearance, profile, notices and friend records only expose their locations", (t) => {
	const db = setup(t);
	db.exec(`CREATE TABLE settings(id INTEGER PRIMARY KEY,value TEXT);
		CREATE TABLE studio_display(id INTEGER PRIMARY KEY,value TEXT);
		CREATE TABLE friends(id INTEGER PRIMARY KEY,enabled INTEGER,imgurl TEXT,siteurl TEXT);`);
	db.prepare("INSERT INTO settings VALUES(1,?)").run(
		JSON.stringify({
			desktopWallpaper: `/gallery/other/a.jpg\r\n${image}\n${thumb}`,
			mobileWallpaper: `${blogOrigin}${thumb}`,
			avatar: image,
			announcementLink: file,
			announcementContent: `附件：${file}。`,
			licenseUrl: `https://unrelated.example${file}`,
			spamKeywords: image,
		}),
	);
	db.prepare("INSERT INTO studio_display VALUES(1,?)").run(
		JSON.stringify({ wallpaper: image }),
	);
	const insert = db.prepare("INSERT INTO friends VALUES(?,?,?,?)");
	insert.run(1, 1, `${blogOrigin}${thumb}?v=1`, "https://friend.example");
	insert.run(2, 0, image, "https://private.example");
	insert.run(
		3,
		1,
		`https://foreign.example${image}`,
		"https://foreign.example",
	);
	const refs = mediaReferences(db, image);
	assert.deepEqual(
		refs.map((r) => r.label),
		[
			"站点设置 · 个人头像",
			"站点设置 · 桌面端壁纸",
			"站点设置 · 移动端壁纸",
			"后台外观 · 背景壁纸",
			"友链 #1（头像）",
			"友链 #2（头像） · 未展示",
		],
	);
	assert.ok(
		refs.slice(0, 4).every((r) => r.url === `${consoleOrigin}/#settings`),
	);
	assert.equal(refs[4].url, `${blogOrigin}/friends/`);
	assert.equal(refs[5].url, undefined);
	assert.deepEqual(
		mediaReferences(db, file).map((r) => r.label),
		["站点设置 · 公告链接", "站点设置 · 公告内容"],
	);
});

test("comment anchors are limited to visible comments on existing public pages", (t) => {
	const db = setup(t);
	db.exec(`CREATE TABLE posts(id INTEGER PRIMARY KEY,slug TEXT,draft INTEGER,meta TEXT,body TEXT);
		INSERT INTO posts VALUES(1,'note',0,'{}','article'),(2,'private',1,'{}','draft');
		CREATE TABLE comments(id INTEGER PRIMARY KEY,path TEXT,status TEXT,body TEXT,friend TEXT);`);
	const insert = db.prepare("INSERT INTO comments VALUES(?,?,?,?,?)");
	insert.run(
		1,
		"/posts/note/",
		"visible",
		`链接：${blogOrigin}${image}?key=private`,
		null,
	);
	insert.run(2, "/friends/", "visible", `头像：${thumb}`, null);
	insert.run(
		3,
		"/friends/",
		"pending",
		"private",
		JSON.stringify({ imgurl: image }),
	);
	insert.run(4, "/posts/private/", "visible", image, null);
	insert.run(5, "//foreign.example/", "visible", thumb, null);
	insert.run(6, "/friends/", "hidden", image, null);
	insert.run(
		7,
		"/friends/",
		"visible",
		`https://foreign.example${image} //foreign.example${thumb}`,
		null,
	);
	insert.run(
		8,
		"/friends/",
		"visible",
		`https://foreign.example/?next=${thumb}`,
		null,
	);
	const refs = mediaReferences(db, image);
	assert.equal(refs.length, 6);
	assert.deepEqual(
		refs.flatMap((r) => (r.url ? [r.url] : [])),
		[`${blogOrigin}/posts/note/#comment-1`, `${blogOrigin}/friends/#comment-2`],
	);
	assert.doesNotMatch(JSON.stringify(refs), /private|foreign|uploads|key=/);
	for (let id = 9; id <= 28; id++)
		insert.run(id, "/friends/", "visible", "newer", null);
	assert.equal(mediaReferences(db, image)[1].url, undefined);
	db.exec("UPDATE posts SET draft=1");
	assert.equal(mediaReferences(db, image)[0].url, undefined);
});

test("missing modules, unreferenced media and invalid input return no references", (t) => {
	const db = setup(t);
	assert.deepEqual(mediaReferences(db, image), []);
	db.exec(
		"CREATE TABLE comments(id INTEGER PRIMARY KEY,path TEXT,status TEXT,body TEXT)",
	);
	db.prepare("INSERT INTO comments VALUES(1,'/friends/','visible',?)").run(
		image,
	);
	for (const url of [
		file,
		"/uploads/a.webp",
		"/uploads/' OR 1=1 --.webp",
		`https://other.example${image}`,
	])
		assert.deepEqual(mediaReferences(db, url), []);
});

test("legacy articles with plain file URLs have labels without invented links", (t) => {
	const db = setup(t);
	db.exec("CREATE TABLE posts(body TEXT, draft INTEGER)");
	const insert = db.prepare("INSERT INTO posts VALUES(?,0)");
	insert.run(`附件：${file}。`);
	insert.run(`\`${file}\`\n\n<!-- ${file} -->`);
	insert.run(`https://outside.example${file}`);
	insert.run(`https://outside.example/path?next=${file}`);
	assert.deepEqual(mediaReferences(db, file), [{ label: "文章 #1（正文）" }]);
});
