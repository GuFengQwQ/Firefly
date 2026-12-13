<script lang="ts">
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { onMount } from "svelte";
import DropdownItem from "@/components/common/DropdownItem.svelte";
import Icon from "@/components/common/Icon.svelte";
import { DARK_MODE, LIGHT_MODE, SYSTEM_MODE } from "@/constants/constants";
import type { LIGHT_DARK_MODE } from "@/types/config.ts";
import {
	applyThemeToDocument,
	getStoredTheme,
	resolveTheme,
	setTheme,
} from "@/utils/setting-utils";

// Define Swup type for window object
interface SwupHooks {
	on(event: string, callback: () => void): void;
}

interface SwupInstance {
	hooks?: SwupHooks;
}

type WindowWithSwup = Window & { swup?: SwupInstance };

let mode: LIGHT_DARK_MODE = $state(LIGHT_MODE);
let displayedMode: LIGHT_DARK_MODE = $state(LIGHT_MODE); // 显示的实际主题（在system模式下会随系统变化）

let toggleButton: HTMLButtonElement;

function switchScheme(newMode: LIGHT_DARK_MODE) {
	const root = document.documentElement;
	if (root.classList.contains("theme-reveal")) return;
	const panel = document.getElementById("theme-mode-panel");
	if (panel && !panel.classList.contains("float-panel-closed")) {
		panel.classList.add("float-panel-closed");
		document.getElementById("scheme-switch")?.focus();
	}

	const apply = () => {
		mode = newMode;
		setTheme(mode);
		updateDisplayedMode();
	};
	if (
		resolveTheme(newMode) === displayedMode ||
		!document.startViewTransition ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	) {
		apply();
		return;
	}

	// 两个方向都从日月按钮揭开新主题，半径覆盖最远的视口角。
	const rect = toggleButton.getBoundingClientRect();
	const x = rect.left + rect.width / 2;
	const y = rect.top + rect.height / 2;
	const radius = Math.hypot(
		Math.max(x, window.innerWidth - x),
		Math.max(y, window.innerHeight - y),
	);
	root.style.setProperty("--reveal-origin", `${x}px ${y}px`);
	root.style.setProperty("--reveal-radius", `${radius}px`);
	root.classList.add("theme-reveal");
	const transition = document.startViewTransition(apply);
	transition.finished.finally(() => {
		root.classList.remove("theme-reveal");
		root.style.removeProperty("--reveal-origin");
		root.style.removeProperty("--reveal-radius");
	});
}

// 更新显示的主题（用于显示当前实际主题）
function updateDisplayedMode() {
	if (mode === SYSTEM_MODE) {
		// 如果是system模式，显示实际的系统主题
		const isSystemDark = window.matchMedia(
			"(prefers-color-scheme: dark)",
		).matches;
		displayedMode = isSystemDark ? DARK_MODE : LIGHT_MODE;
	} else {
		displayedMode = mode;
	}
}

// 使用onMount确保在组件挂载后正确初始化
onMount(() => {
	// 立即获取并设置正确的主题
	const storedTheme = getStoredTheme();
	mode = storedTheme;
	updateDisplayedMode();

	// 确保DOM状态与存储的主题一致（只对非system模式检查）
	if (storedTheme !== SYSTEM_MODE) {
		const currentTheme = document.documentElement.classList.contains("dark")
			? DARK_MODE
			: LIGHT_MODE;
		if (storedTheme !== currentTheme) {
			applyThemeToDocument(storedTheme);
		}
	}

	// 如果是system模式，监听系统主题变化
	if (storedTheme === SYSTEM_MODE) {
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const handleSystemChange = () => {
			updateDisplayedMode();
		};
		mediaQuery.addEventListener("change", handleSystemChange);
	}

	// 添加Swup监听
	const handleContentReplace = () => {
		const newTheme = getStoredTheme();
		mode = newTheme;
		updateDisplayedMode();
	};

	// 检查Swup是否已经加载
	const win = window as WindowWithSwup;
	if (win.swup?.hooks) {
		win.swup.hooks.on("content:replace", handleContentReplace);
	} else {
		document.addEventListener("swup:enable", () => {
			const w = window as WindowWithSwup;
			if (w.swup?.hooks) {
				w.swup.hooks.on("content:replace", handleContentReplace);
			}
		});
	}

	// 监听主题变化事件
	const handleThemeChange = () => {
		// 只有当mode不是system模式时才更新mode
		// system模式下，mode应该保持为SYSTEM_MODE，displayedMode会自动更新
		if (mode !== SYSTEM_MODE) {
			const newTheme = getStoredTheme();
			mode = newTheme;
			updateDisplayedMode();
		} else {
			// system模式下只需要更新displayedMode
			updateDisplayedMode();
		}
	};

	window.addEventListener("theme-change", handleThemeChange);

	// 清理函数
	return () => {
		window.removeEventListener("theme-change", handleThemeChange);
	};
});
</script>

<div class="z-50 flex">
    <button
        bind:this={toggleButton}
        type="button"
        id="theme-toggle"
        aria-label={i18n(displayedMode === LIGHT_MODE ? I18nKey.darkMode : I18nKey.lightMode)}
        class="btn-plain rounded-lg h-11 w-10 active:scale-90"
        onclick={() => switchScheme(displayedMode === LIGHT_MODE ? DARK_MODE : LIGHT_MODE)}
    >
        <span class="luminary" aria-hidden="true"></span>
    </button>
    <button aria-label="Light/Dark Mode" aria-haspopup="menu" aria-controls="theme-mode-panel" aria-expanded="false" class="btn-plain rounded-lg h-11 w-6" id="scheme-switch">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    </button>
    <div id="theme-mode-panel" class="float-panel float-panel-closed absolute transition-all top-21 right-4 p-2 z-50" role="menu" aria-labelledby="scheme-switch" data-floating-panel data-floating-panel-trigger="scheme-switch" inert aria-hidden="true">
        <DropdownItem
            role="menuitem"
            isActive={mode === LIGHT_MODE}
            isLast={false}
            onclick={() => switchScheme(LIGHT_MODE)}
        >
            <Icon icon="material-symbols:wb-sunny-outline-rounded" class="text-[1.25rem] mr-3"></Icon>
            {i18n(I18nKey.lightMode)}
        </DropdownItem>
        <DropdownItem
            role="menuitem"
            isActive={mode === DARK_MODE}
            isLast={false}
            onclick={() => switchScheme(DARK_MODE)}
        >
            <Icon icon="material-symbols:dark-mode-outline-rounded" class="text-[1.25rem] mr-3"></Icon>
            {i18n(I18nKey.darkMode)}
        </DropdownItem>
        <DropdownItem
            role="menuitem"
            isActive={mode === SYSTEM_MODE}
            isLast={true}
            onclick={() => switchScheme(SYSTEM_MODE)}
        >
            <Icon icon="material-symbols:brightness-auto-outline-rounded" class="text-[1.25rem] mr-3"></Icon>
            {i18n(I18nKey.systemMode)}
        </DropdownItem>
    </div>
</div>

<style>
    .luminary {
        width: 1.2rem;
        height: 1.2rem;
        border-radius: 50%;
        box-shadow: inset 0.38rem -0.32rem currentColor;
        transition: transform 400ms ease, box-shadow 400ms ease;
    }
    .luminary::after {
        content: "";
        display: block;
        width: 0.25rem;
        height: 0.25rem;
        margin: 0.475rem;
        border-radius: 50%;
        box-shadow: 0 -1rem, 0 1rem, -1rem 0, 1rem 0,
            0.7rem 0.7rem, -0.7rem 0.7rem, 0.7rem -0.7rem, -0.7rem -0.7rem;
        transform: scale(0);
        transition: transform 400ms ease;
    }
    :global(.dark) .luminary {
        transform: rotate(90deg) scale(0.58);
        box-shadow: inset 0 0 0 1rem currentColor;
    }
    :global(.dark) .luminary::after {
        transform: scale(1);
    }
    @media (prefers-reduced-motion: reduce) {
        .luminary, .luminary::after { transition: none; }
    }
</style>
