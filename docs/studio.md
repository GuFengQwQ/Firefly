# Firefly Studio

访客仍从 [blog.gufengqwq.top](https://blog.gufengqwq.top) 阅读博客。自托管后，站主可以从同一域名的 `/admin/` 管理内容。桌面端使用表盘，手机使用底部导航。调整电脑窗口宽度或旋转手机都不会改变界面类型。

[交互录屏](images/studio-walkthrough.mp4) · [登录](images/studio-entry.png) · [加载](images/studio-loading.png) · [桌面表盘](images/studio-desktop.png) · [盘内设置](images/studio-panel.png) · [分栏编辑](images/studio-editor.png) · [手机首页](images/studio-mobile.png)

## 使用桌面表盘

1. 点击“点击进入”或按 Enter，输入 Firefly 管理密码。登录成功后可按 Esc 跳过加载动画。有有效会话时直接进入表盘。
2. 鼠标移动时表盘跟随视角倾斜。左侧四键用于写文章、管理文章、审核评论和维护友链。右侧工具区支持滚轮与上下箭头。底部弧形按钮打开媒体库和运行状态，头像打开站点设置，电源键退出登录。
3. 点击模块右上角的放大图标可展开工作区，编辑器默认切到分栏预览。按 Esc 收起放大面板，再按一次返回地图。输入框、编辑器或弹窗使用 Esc 时，优先处理当前操作。点击盘内下箭头也能返回地图。
4. 地图支持拖动、滚轮缩放和添加标记。标记只存储在当前浏览器中。系统开启减少动态效果时，表盘停在初始视角，关闭旋转与跟随。登录页的显示设置可单独减少登录动画。

## 在本机启动

开发机使用 Node.js 24 和项目锁定的 pnpm 版本。若已有 `.env.studio`，下方命令会保留它。首次初始化生成随机管理密码，只写入本机文件。该文件和数据目录已经排除在 Git 与容器构建上下文之外。

```powershell
pnpm install --frozen-lockfile
if (!(Test-Path -LiteralPath .env.studio)) {
    node --input-type=module -e "import fs from 'node:fs'; import {randomBytes} from 'node:crypto'; fs.writeFileSync('.env.studio','FIREFLY_PASSWORD='+randomBytes(24).toString('base64url')+'\n',{flag:'wx'})"
}
pnpm studio:build
pnpm studio:start
```

使用 [本机博客](http://127.0.0.1:4321/) 和 [本机后台](http://127.0.0.1:4321/admin/)。登录时输入 `.env.studio` 中等号后的密码。默认只监听本机回环地址。切换主机名或端口时需同步设置 `FIREFLY_ORIGIN`，服务会验证 Host 与写入请求的来源。生产环境请单独生成密码。会话在 12 小时后过期，重启会要求重新登录。

- 修改文章、友链和后台设置后，新请求立即读到更新。变更源代码时先停止服务，然后重新执行动态构建并启动。
- 原来的 `pnpm dev`、`pnpm build` 和 GitHub Pages 工作流保留静态模式。两种构建共用 `dist/`，不要在运行中的服务目录执行静态构建。静态模式只读取仓库里的文章与配置，不会发布 SQLite 中的稿件。
- 第一次启动动态模式时会导入本分支已有的线段树文章、4 张配图、2 份 C++ 附件及友链。导入后以数据库为准。后续新文章请从编辑器导入或直接写作。
- 数据保存在 `.firefly/`。备份时停止写入并保留完整目录，包含 SQLite 文件、原文附件和上传内容。只复制 `studio.sqlite` 可能遗漏预写日志里的新记录。迁移、备份和回退步骤见[自托管手册](self-hosting.md)。

## 每天使用

| 入口 | 常用操作 |
| --- | --- |
| 写文章 | 导入 Markdown，粘贴截图，输入 `/` 补全语法，或分栏预览公式、C++ 和图表。详见[写作指南](studio-editor.md)。 |
| 文章管理 | 按标题、分类、标签或系列筛选，复制分享链接，查看、导出或恢复最近 15 个旧版本。恢复会保留当前路径和发布状态。删除文章会一并删除历史版本。 |
| 图库和附件 | 选择文件夹或创建新文件夹。仓库原图只读。新图片默认转为 WebP，最长边 2400 像素、质量 84，支持在设置中调整。图片限 20 MiB，所有帧合计不超过 5000 万像素。附件限 32 MiB，支持源码预览。 |
| 评论管理 | 待审内容默认不可见。按关键词、外链数和重复提交等规则标记疑似广告。可公开、隐藏、标为广告或删除。原 Giscus 讨论保留在 GitHub。 |
| 友链管理 | 从评论里的申请预填，或手动新增，也可以粘贴一整段友链资料。确认后才会出现在访客端。 |
| 运行状态 | 查看站点数据、系统 CPU 和内存、数据盘占用、服务运行时间及主进程内存。指标反映运行服务的主机环境，容器内存上限以部署配置为准。 |
| 站点设置 | 修改标题、横幅、个人签名、简介、评论策略和新图片的压缩参数。 |

分享前留意两点。草稿不会出现在公开检索和订阅中，上传素材则通过链接公开。编辑已发布文章时，Ctrl+S 会直接更新公开版本。只想试写时建议另开草稿。

## 友链申请

朋友可在 `/friends/` 点击“插入友链模板”。例如填写以下内容，头像和描述可以留空。

```text
站点名称：示例技术笔记
站点链接：https://example.org/
头像链接：https://example.org/avatar.webp
站点描述：记录算法题和服务部署经验
```

在“评论管理”里选“友链申请”，核对名称和网址后添加。添加友链与公开原评论互相独立。昵称由访客填写，不能用来核实身份。

## 回归检查

```sh
pnpm check
pnpm type-check
pnpm studio:check
pnpm studio:test
pnpm studio:build
pnpm studio:smoke
```

最后一条命令使用临时目录、随机密码和本机空闲端口，测试导入、发布和撤回、站点设置、公开搜索及评论转友链。测试数据和日常使用的数据分开。

如果要检查表盘，请安装 Playwright 对应的 Chromium，然后运行 `pnpm studio:dial`。已有 Chromium 时可设置环境变量 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指向浏览器可执行文件。测试会启动临时本地站点，在四种桌面尺寸下核对投影坐标，并检查动画、表盘内导航和移动端布局。

[桌面资源与对照说明](studio-watch.md)记录了表盘来源、坐标基准及与参考画面的差异。手机端按 [Material 3 Expressive 按钮](https://m3.material.io/components/buttons/) 与[工具栏](https://m3.material.io/components/toolbars/specs)的设计指南实现。
