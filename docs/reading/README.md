# 阅读布局与主题定制

本页记录这个博客在 Firefly 上的定制。配置仍放在 `src/config`，布局继续使用原来的网格、侧栏组件和 Swup 导航。

| 日间 | 夜间 |
| --- | --- |
| [![日间文章页](light.jpg)](light.jpg) | [![夜间文章页](dark.jpg)](dark.jpg) |

[查看首页侧栏](sidebar.jpg) · [查看手机播放器](music.jpg)

## 文章侧栏目录

交互参考 [Koharu 的文章目录](https://github.com/cosZone/astro-koharu/tree/e91d3859f72d18a47a149507f00b77b4c2b7ad72/src/components/layout/TableOfContents)。粉色花瓣沿着层级折线移动，表示当前小节的阅读进度。滚动时自动展开当前章节，收起其他分支。点击目录或用键盘按 Enter 可跳到对应标题，地址栏会更新为该标题的锚点。

![展开三级目录后的阅读进度](toc.jpg)

在 [sidebarConfig.ts](../../src/config/sidebarConfig.ts) 里找到 `type: "sidebarToc"`，调整它的 `specificConfig`。

```ts
specificConfig: {
    toc: {
        numbering: true, // 关闭后隐藏 01、1.1 等编号
        accordion: true, // 关闭后显示所有章节
    },
},
```

- [sidebar-toc.css](../../src/styles/sidebar-toc.css) 中的 `--toc-step` 控制每级缩进，`--toc-accent` 和 `--toc-highlight` 控制当前标题和高亮底色。
- [sidebar-toc.ts](../../src/utils/sidebar-toc.ts) 中的 `readingOffset` 控制阅读位置到视口顶部的距离，默认 112px。开启系统的减少动态效果后，章节跳转和进度标记会直接到位。
- 侧栏保留原有的三级目录深度。手机浮动目录与沉浸阅读目录沿用各自的交互。

## 调整阅读宽度

有侧栏的文章详情页会把侧栏和正文作为一组居中。当前侧栏宽度为 `17.5rem`。在根字号为 16px 的桌面上，侧栏占 280px，文章卡片最多占 840px。扣除左右各 36px 的内边距，正文为 768px，每行约 48 个全角汉字。

在 [layout-base.css](../../src/styles/layout-base.css) 中，`#content-panel-inner` 的 `--post-column-width` 取侧栏宽度倍数和像素上限中的较小值。可在这个选择器里设置以下两个变量，或在全局样式里覆盖它们。

```css
:root {
    --post-width-ratio: 3;
    --post-width-max: 880px;
}
```

想多放几行长代码，可把倍数调到 `3.2`，此时卡片会受 880px 上限约束。想缩短行长，可把上限设为 `800px`。剩余空间不足时，网格会自动收窄正文。

| 视口 | 侧栏 | 正文实测宽度 |
| --- | --- | --- |
| 1920px / 1280px | 左侧 | 768px |
| 1024px | 左侧 | 624px |
| 390px | 隐藏 | 334px |

服务端渲染和站内跳转共用 [responsive-utils.ts](../../src/utils/responsive-utils.ts) 的 `computeGridColumns`。首页列表、手机单栏和沉浸阅读保留原布局。无侧栏时的比例仍由 [sidebarConfig.ts](../../src/config/sidebarConfig.ts) 中的 `noSidebarContentWidth` 控制。

## 选择播放器入口

编辑 [musicConfig.ts](../../src/config/musicConfig.ts) 的 `musicPlayerConfig`。

```ts
showFloatingPlayer: true,
showInSidebar: false,
showInNavbar: false,
```

点击右下角音符展开，再点一次、点击面板外或按 Esc 收起。收起不暂停音乐。入口使用浏览器原生 Popover，播放状态由现有的 `MusicManager` 统一维护。若要恢复原侧栏入口，关闭 `showFloatingPlayer`，打开 `showInSidebar`，并在侧栏配置里保留启用的 `music` 组件。

- [FloatingMusic.astro](../../src/components/controls/FloatingMusic.astro) 控制面板宽度、边距和展开动画。
- [FloatingControls.astro](../../src/components/controls/FloatingControls.astro) 控制按钮顺序。
- `showLyrics` 控制播放器内歌词，`showFloatingLyrics` 控制底部歌词。歌曲和音源仍使用原配置。

## 首页标题和副标题

[fontConfig.ts](../../src/config/fontConfig.ts) 的 `bannerTitleFont` 和 `bannerSubtitleFont` 都指向 `--font-maple-mono`。[banner-home.css](../../src/styles/banner-home.css) 将两者的字重设为 600，对应本地文件 `MapleMono-NF-CN-SemiBold.ttf`，继续使用站点原有的字体子集化流程。

当前副标题列表为空。要显示副标题，在 [backgroundWallpaper.ts](../../src/config/backgroundWallpaper.ts) 的 `common.homeText.subtitle` 数组里填入文字即可。

代码字体仍使用 Consolas。仓库的 `Consolas-Bold-Italic.ttf` 实际是压缩包，配置中已跳过这个变体。粗斜体由浏览器匹配现有字形。以后换成有效字体文件，可在 `fontConfig.ts` 的 Consolas 列表补回 700 italic。

## 主题和侧栏

导航栏的日月按钮直接切换主题，旁边的箭头保留亮色、暗色和跟随系统三个选项。切换效果参考 [Koharu 的 ThemeToggle](https://github.com/cosZone/astro-koharu/blob/e91d3859f72d18a47a149507f00b77b4c2b7ad72/src/components/theme/ThemeToggle.tsx)。[LightDarkSwitch.svelte](../../src/components/controls/LightDarkSwitch.svelte) 从按钮中心计算最远角距离，[main.css](../../src/styles/main.css) 负责圆形展开。系统启用减少动态效果或浏览器不支持 View Transitions 时会直接切换。

| 参数 | 默认值 | 修改位置 |
| --- | --- | --- |
| `--theme-reveal-duration` | `640ms` | 在全局 `:root` 下设置 |
| `--sidebar-glass-opacity` | `0.64` | [sidebar.css](../../src/styles/sidebar.css) |
| `--sidebar-glass-blur` | `18px` | [sidebar.css](../../src/styles/sidebar.css) |
| 暗色页面、卡片、浮层 | `#141414`、`#202020`、`#242424` | [variables.styl](../../src/styles/variables.styl) 的 `:root.dark` |

亮色侧栏透出背后的壁纸，纯色背景下效果较轻。标签和目录相邻时以细线分隔，滚动后目录仍能吸顶。暗色下，新组件的文字和图标可使用 `--primary`、`--btn-content`，底色优先使用 `--card-bg`、`--btn-regular-bg`，进度条等标记使用 `--accent-fill`。

## 本地验证

```sh
pnpm dev
pnpm check
pnpm type-check
pnpm build
pnpm preview
```

开发服务器和预览服务器可分别在独立终端运行。检查首页进入文章再返回时的列宽和音乐进度，切换日夜与跟随系统模式，并在手机宽度展开歌单。
