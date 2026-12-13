/** 侧栏复用 TOCManager 的锚点，浮动目录、沉浸目录保持原交互。 */
const readingOffset = 112;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

function part<T extends Element = HTMLElement>(
	root: Element,
	selector: string,
): T {
	const element = root.querySelector<T>(selector);
	if (!element) throw new Error(`Missing TOC element: ${selector}`);
	return element;
}

function prepareRows(links: HTMLElement[], numbered: boolean) {
	const parents: { index: number; level: number }[] = [];
	const counts: number[] = [];
	return links.map((link, index) => {
		const heading = document.getElementById(link.dataset.headingId ?? "");
		if (!heading) throw new Error(`Missing heading: ${link.dataset.headingId}`);
		const level = Number(heading.tagName.slice(1));
		while (parents.length && parents[parents.length - 1].level >= level) {
			parents.pop();
		}
		const depth = parents.length;
		counts.length = depth + 1;
		counts[depth] = (counts[depth] ?? 0) + 1;
		const ancestors = parents.map((parent) => parent.index);
		parents.push({ index, level });

		const title = link.getAttribute("aria-label") ?? "";
		const badge = part(link, ".toc-badge");
		const label = part(link, ".toc-label");
		if (!link.querySelector(".toc-entry")) {
			const entry = document.createElement("div");
			entry.className = "toc-entry";
			entry.append(badge, label);
			link.replaceChildren(entry);
		}
		const number = depth
			? counts.join(".")
			: String(counts[0]).padStart(2, "0");
		badge.textContent = numbered ? number : "";
		badge.setAttribute("aria-hidden", "true");
		// 只去掉重复序号，保留 “1.5 版本” 等有意义的数字。
		const prefix = new RegExp(
			`^0*${counts[depth]}(?:[、)）]|[.．:：](?=\\s|\\p{Script=Han}))\\s*`,
			"u",
		);
		label.textContent = numbered ? title.replace(prefix, "") || title : title;
		link.style.setProperty("--depth", String(depth));
		return { link, heading, ancestors, title };
	});
}

type Point = { x: number; top: number; bottom: number };

// 相邻层级在两行交界处用三次曲线连接。曲线的 y 匀速变化，花瓣可直接按 y 求 x。
function trace(points: Point[]) {
	let path = `M${points[0].x} 0`;
	const folds: { left: number; right: number; y: number; r: number }[] = [];
	for (let i = 1; i < points.length; i++) {
		const a = points[i - 1];
		const b = points[i];
		if (a.x === b.x) continue;
		const r = Math.min(7, (a.bottom - a.top) / 2, (b.bottom - b.top) / 2);
		const y = b.top;
		folds.push({ left: a.x, right: b.x, y, r });
		path += `V${y - r} C${a.x} ${y - r / 3} ${b.x} ${y + r / 3} ${b.x} ${y + r}`;
	}
	path += `V${points[points.length - 1].bottom}`;
	return {
		path,
		xAt(position: number) {
			let x = points[0].x;
			for (const { left, right, y, r } of folds) {
				if (position < y - r) break;
				const t = clamp((position - y + r) / (2 * r));
				x = left + (right - left) * t * t * (3 - 2 * t);
			}
			return x;
		},
	};
}

export function mountSidebarToc(
	content: HTMLElement,
	links: HTMLElement[],
): () => void {
	const track = content.parentElement;
	const scroller = track?.parentElement;
	if (!links.length || !track || !scroller) return () => {};
	const indicator = part(content, ".toc-active-indicator");
	const progress = part(track, ".toc-percent");
	const petal = part<SVGElement>(track, ".toc-blossom");
	const trail = part<SVGPathElement>(track, ".toc-trail");
	const thread = part<SVGPathElement>(track, ".toc-thread");
	const gradient = part<SVGLinearGradientElement>(track, "#toc-stroke");

	const rows = prepareRows(links, content.dataset.numbering !== "false");
	const article =
		rows[0].heading.closest(".custom-md, .markdown-content, .prose") ??
		document.documentElement;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
	const controller = new AbortController();
	const { signal } = controller;
	let active = -1;
	let pinned = -1;
	let releaseTimer = 0;
	let frame = 0;
	let measure = true;
	let ribbon: ReturnType<typeof trace> | undefined;
	let position = -1;
	let lastTime = 0;

	function schedule() {
		if (!frame) frame = requestAnimationFrame(update);
	}

	function follow(index: number) {
		active = index;
		const current = rows[index];
		const branch = new Set([...current.ancestors, index]);
		rows.forEach(({ link, ancestors }, i) => {
			link.inert =
				content.dataset.accordion === "true" &&
				ancestors.length > 0 &&
				!branch.has(ancestors[ancestors.length - 1]);
			link.toggleAttribute("data-ancestor", i !== index && branch.has(i));
			link.toggleAttribute("data-read", i < index);
			if (i === index) link.setAttribute("aria-current", "location");
			else link.removeAttribute("aria-current");
		});
		progress.hidden = false;
		progress.setAttribute("aria-label", current.title);
		measure = true;
	}

	const updateEdges = () => {
		const top = scroller.scrollTop;
		const bottom = scroller.scrollHeight - scroller.clientHeight - top;
		scroller.style.setProperty(
			"--fade-top",
			`${Math.min(16, Math.max(0, top))}px`,
		);
		scroller.style.setProperty(
			"--fade-bottom",
			`${Math.min(16, Math.max(0, bottom))}px`,
		);
	};

	const layout = () => {
		const points: Point[] = [];
		for (const { link } of rows) {
			const height = link.offsetHeight;
			if (!height) continue;
			const top = link.offsetTop;
			const x = Number.parseFloat(getComputedStyle(link).paddingLeft);
			points.push({ x, top, bottom: top + height });
		}
		if (!points.length) return;
		ribbon = trace(points);
		trail.setAttribute("d", ribbon.path);
		thread.setAttribute("d", ribbon.path);
		const link = rows[active].link;
		const top = link.offsetTop;
		const height = link.offsetHeight;
		indicator.style.left = `calc(${getComputedStyle(link).paddingLeft} + 5px)`;
		indicator.style.top = `${top}px`;
		indicator.style.height = `${height}px`;
		indicator.style.opacity = "1";
		if (
			height &&
			(top < scroller.scrollTop + 8 ||
				top + height > scroller.scrollTop + scroller.clientHeight - 8)
		) {
			scroller.scrollTo({
				top: top - (scroller.clientHeight - height) / 2,
				behavior: reduce.matches ? "instant" : "smooth",
			});
		}
		updateEdges();
		measure = false;
	};

	const update = (time: number) => {
		frame = 0;
		if (!content.offsetWidth) return;
		// 只定位阅读线之前的最后一个标题，长章节中间也不会提前跳到下一节。
		const remaining =
			document.documentElement.scrollHeight - innerHeight - scrollY;
		const line = Math.max(readingOffset, innerHeight - remaining);
		let lo = 0;
		let hi = rows.length;
		while (lo < hi) {
			const mid = (lo + hi) >> 1;
			if (rows[mid].heading.getBoundingClientRect().top <= line) lo = mid + 1;
			else hi = mid;
		}
		const index = pinned >= 0 ? pinned : Math.max(0, lo - 1);
		if (index !== active) follow(index);
		if (measure) layout();
		if (!ribbon) return;

		const { link, heading } = rows[index];
		const start = heading.getBoundingClientRect().top;
		const end =
			rows[index + 1]?.heading.getBoundingClientRect().top ??
			article.getBoundingClientRect().bottom;
		const fraction = clamp((line - start) / Math.max(1, end - start));
		progress.setAttribute("aria-valuenow", String(Math.round(100 * fraction)));
		const target =
			link.offsetTop + 8 + Math.max(0, link.offsetHeight - 16) * fraction;
		const dt = Math.min(48, time - lastTime);
		lastTime = time;
		const delta = target - position;
		if (position < 0 || reduce.matches || Math.abs(delta) < 0.25) {
			position = target;
		} else {
			position += delta * (1 - Math.exp(-dt / 74));
			schedule();
		}
		const lean = reduce.matches ? 0 : Math.max(-24, Math.min(24, delta / 3));
		petal.style.transform = `translate(${ribbon.xAt(position)}px, ${position}px) rotate(${lean - 18}deg)`;
		trail.style.clipPath = `inset(0 0 calc(100% - ${position}px) 0)`;
		gradient.setAttribute("y2", String(position));
		track.classList.add("is-tracking");
	};

	function release() {
		clearTimeout(releaseTimer);
		pinned = -1;
		schedule();
	}
	function onScroll() {
		if (pinned >= 0) {
			clearTimeout(releaseTimer);
			releaseTimer = window.setTimeout(release, 150);
		}
		schedule();
	}
	rows.forEach(({ link, heading }, index) => {
		link.addEventListener(
			"click",
			(event) => {
				if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
					return;
				event.preventDefault();
				// 目录自己处理页内导航，避免 Swup 的锚点滚动重建侧栏、丢失目标锁定。
				event.stopPropagation();
				history.replaceState(
					history.state,
					"",
					`#${encodeURIComponent(heading.id)}`,
				);
				pinned = index;
				window.scrollTo({
					top:
						scrollY + heading.getBoundingClientRect().top - readingOffset + 2,
					behavior: reduce.matches ? "instant" : "smooth",
				});
				onScroll();
			},
			{ signal },
		);
	});
	const observer = new ResizeObserver(() => {
		measure = true;
		schedule();
	});
	for (const { link } of rows) observer.observe(link);
	observer.observe(article);
	observer.observe(scroller);
	scroller.addEventListener("scroll", updateEdges, { passive: true, signal });
	window.addEventListener("scroll", onScroll, { passive: true, signal });
	window.addEventListener("resize", schedule, { signal });
	window.addEventListener("wheel", release, { passive: true, signal });
	window.addEventListener("touchstart", release, { passive: true, signal });
	schedule();

	return () => {
		controller.abort();
		observer.disconnect();
		cancelAnimationFrame(frame);
		clearTimeout(releaseTimer);
		track.classList.remove("is-tracking");
		scroller.style.removeProperty("--fade-top");
		scroller.style.removeProperty("--fade-bottom");
		progress.hidden = true;
	};
}
