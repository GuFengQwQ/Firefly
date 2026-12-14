# 阅读布局与主题定制

本页记录这个博客在 Firefly 上的定制。配置仍放在 `src/config`，布局继续使用原来的网格、侧栏组件和 Swup 导航。

| 日间 | 夜间 |
| --- | --- |
| [![日间文章页](light.webp)](light.webp) | [![夜间文章页](dark.webp)](dark.webp) |

[查看首页侧栏](sidebar.webp) · [查看手机播放器](music.webp)

## 文章侧栏目录

交互参考 [Koharu 的文章目录](https://github.com/cosZone/astro-koharu/tree/e91d3859f72d18a47a149507f00b77b4c2b7ad72/src/components/layout/TableOfContents)。圆点沿着目录层级线移动，表示当前小节的阅读进度。圆点和已读线段跟随正文使用中性灰。滚动时自动展开当前章节，收起其他分支。点击目录或用键盘按 Enter 可跳到对应标题，地址栏会更新为该标题的锚点。

![展开三级目录后的阅读进度](toc.webp)

在 [sidebarConfig.ts](../../src/config/sidebarConfig.ts) 里找到 `type: "sidebarToc"`，调整它的 `specificConfig`。

```ts
specificConfig: {
    toc: {
        numbering: true, // 关闭后隐藏 01、1.1 等编号
        accordion: true, // 关闭后显示所有章节
    },
},
```

- [sidebar-toc.css](../../src/styles/sidebar-toc.css) 中的 `--toc-step` 控制每级缩进，`--toc-progress` 控制圆点和已读线段，默认跟随 `--primary`。`--toc-accent` 和 `--toc-highlight` 控制当前标题和高亮底色。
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

## 文章封面与归档日历

列表封面参考 [Symb0x76 的博客](https://blog.symb0x76.top/)。在 [PostCard.astro](../../src/components/layout/PostCard.astro) 里，`coverWidth` 控制桌面列表的封面占比，默认 `46%`。图片贴住卡片外沿，靠文字的一侧用 `clip-path` 斜切。手机网格把封面放在标题上方。

[文章模板](../../src/pages/posts/%5B...slug%5D.astro) 将封面放在卡片顶部，按原始比例铺满宽度。下方依次是标题、日期、分类、标签、字数和阅读时长，窄屏自动换行。[coverImageConfig.ts](../../src/config/coverImageConfig.ts) 的 `enableInPost` 控制封面显示。若希望把标题叠在图片上，可以打开 `enableInPostOverlay`。

友链、Bilibili、关于我三个页面在 [MainGridLayout](../../src/layouts/MainGridLayout.astro) 上设置了 `hideCategoryBar`，隐藏含有归档与分类入口的横栏。新增页面也可以使用 `<MainGridLayout hideCategoryBar>`。其他页面仍遵循全站的 `siteConfig.categoryBar` 设置。

[sidebarConfig.ts](../../src/config/sidebarConfig.ts) 里的日历配置为 `archiveOnly: true`。右侧栏可见时，日历仅出现在 `/archive/` 和该页的分类、标签筛选结果中。离开归档后，若右栏没有其他可见组件，列表会占用腾出的宽度。其他小组件也能使用这个选项。删除该选项即可恢复原来的显示规则。

## 悬浮菜单与播放器

编辑 [musicConfig.ts](../../src/config/musicConfig.ts) 的 `musicPlayerConfig`。

```ts
showFloatingPlayer: true,
showInSidebar: false,
showInNavbar: false,
```

页面顶部隐藏悬浮菜单。下滑超过视口高度的 35% 后，按钮从右下角放大并淡入，历时 300ms。省略号图标延迟 100ms 开始淡入，和按钮一起显示完整。滚回阈值以内时，图标先淡出，按钮同时缩小收起。开启减少动态效果时直接切换。

触发位置沿用原回顶按钮的 [`BANNER_HEIGHT`](../../src/constants/constants.ts)。可滚动距离达不到阈值的短页面仍在下滑超过 8px 后显示入口。展开后，关闭键上方从下往上是回到顶部、音乐播放器，再往上是当前页面可用的主页、评论、目录等按钮。切换页面、点击菜单外或滚回顶部都会收起菜单。

点击音符打开播放器，再次点击或按 Esc 收起。面板打开时按两次 Esc 可依次关闭面板和菜单。收起不暂停音乐。入口使用浏览器原生 Popover，播放状态由现有的 `MusicManager` 统一维护。要恢复侧栏入口，可关闭 `showFloatingPlayer`，打开 `showInSidebar`，并在侧栏配置里启用 `music` 组件。

- [FloatingMusic.astro](../../src/components/controls/FloatingMusic.astro) 控制面板宽度和歌单高度。面板最大宽度为 21rem，窄屏或矮屏下为 19rem，空间不足时按扣除安全区和按钮列后的可用宽度缩小。歌单可以独立滚动。
- [FloatingControls.astro](../../src/components/controls/FloatingControls.astro) 控制按钮顺序。`--tool-size`、`--tool-edge` 和 `--tool-bottom` 分别控制直径、右边距和底部距离。显示底部歌词时，按钮和面板同步上移。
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
| 日间 / 夜间主题色相 | `2` / `250` | [siteConfig.ts](../../src/config/siteConfig.ts) 中的 `themeColor.lightHue` / `themeColor.hue` |
| 日间页面、卡片 | `#f7f7f7`、白色 | [variables.styl](../../src/styles/variables.styl) 的 `:root` |
| `--card-shadow` | 两层中性阴影 | [surfaces.css](../../src/styles/surfaces.css) 中的 `:root` 和 `:root.dark` |
| `--glass-opacity` / `--glass-blur` | `80%` / `16px` | [surfaces.css](../../src/styles/surfaces.css) 控制日间卡片 |
| `--glass-panel-opacity` | `88%` | [surfaces.css](../../src/styles/surfaces.css) 控制播放器、菜单和弹层 |
| `--sidebar-glass-opacity` | `0.64` | [sidebar.css](../../src/styles/sidebar.css) |
| `--sidebar-glass-blur` | `18px` | [sidebar.css](../../src/styles/sidebar.css) |
| 夜间页面、卡片、浮层 | `#121212`、`#1e1e1e`、`#222222` | [variables.styl](../../src/styles/variables.styl) 的 `:root.dark` |

`--theme-accent` 日间为樱花粉，夜间为蓝色。友链页图标、Bilibili 页图标与标题、统计数字和关于我页的一级标题均使用该变量。列表、归档和正文卡片的文章标题通过 `--article-title-color` 引用它，也可独立调整。壁纸上的大标题保留白色以保证对比度。默认关闭 `card.followTheme`，让卡片保持中性色。

新组件可复用 `card-base` 或 `float-panel`。日间只在外层面板加毛玻璃，正文和代码保持清晰。标签和目录相邻时以细线分隔，滚动后目录仍能吸顶。文字和图标可使用 `--primary`、`--btn-content`，底色使用 `--card-bg`、`--btn-regular-bg`，进度条使用 `--accent-fill`。开启显示设置面板后，色相滑块只修改当前模式，日间偏好保存到 `lightHue`，夜间沿用 `hue`。

## 图片压缩与替换

本地图片统一使用 WebP。壁纸、封面和头像在原分辨率下按图选择压缩质量，正文线稿、图标和二维码使用无损编码，已有 WebP 和动图保留原文件。外部图片由原站提供。

- 替换壁纸时，在 [backgroundWallpaper.ts](../../src/config/backgroundWallpaper.ts) 更新对应路径。放在 `src` 下的壁纸会生成多种尺寸，`public` 下的图片会按原文件发布。
- [siteConfig.ts](../../src/config/siteConfig.ts) 的 `imageOptimization.quality` 控制响应式图片质量，当前为 `85`。`preserveOriginalWebp` 默认开启，[图片服务](../../src/plugins/webp-image-service.mjs) 在本地 WebP 尺寸不变、无需旋转且没有指定质量和背景时直接复用原文件。设为 `false` 可恢复统一编码。
- 文章分享预览图由构建过程生成，地址为 `/og/<文章路径>.webp`。更新图片后运行 `pnpm build`，检查 `src/constants/lqips.json` 中的占位图路径。

## 本地验证

```sh
pnpm dev
pnpm check
pnpm type-check
pnpm build
pnpm preview
```

开发服务器和预览服务器可分别在独立终端运行。检查首页进入文章再返回时的列宽和音乐进度，切换日夜与跟随系统模式，并在手机宽度展开歌单。
