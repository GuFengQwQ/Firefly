# 部署博客和管理控制台

**GitHub Actions 构建站点，生产主机通过 systemd 定时拉取新版本。** Caddy 负责 HTTPS 和路由，单个 Node.js 实例根据原始 `Host` 分配页面和接口。另需容器部署时，参见文末的 [Docker Compose 备选方案](#docker-compose-备选方案)。

| 用途 | 生产地址 | 应用环境变量 |
| --- | --- | --- |
| 访客阅读、搜索、留言 | [blog.gufengqwq.top](https://blog.gufengqwq.top/) | `FIREFLY_ORIGIN` |
| 登录、编辑、上传和审核 | [console.gufengqwq.top](https://console.gufengqwq.top/) | `CONSOLE_ORIGIN` |

两个地址使用独立的 HTTPS 域名，省略路径。旧书签 `https://blog.gufengqwq.top/admin/` 会跳到控制台首页。管理接口和登录 Cookie 只在控制台域名生效。博客写入和控制台写入分别校验请求来源。

## 生产发布

日常写作、评论审核和友链管理直接在控制台进行。更改代码后，通过 [Publish SWAS](../.github/workflows/swas.yml) 发布新版本。**向 `feat/firefly-studio` 推送代码会触发生产发布**。工作流合并到默认分支 `master` 后，推送到 `master` 也会触发发布，届时可从 [GitHub Actions 手动运行工作流](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)。发布前确认分支和提交，避免将试验性改动推到生产。

1. GitHub 托管的 Ubuntu 24.04 x64 运行器使用 Node.js `24.22.3` 和 pnpm `12.23.0` 先动态构建并生成 Astro 内容类型，再进行类型检查、单元测试和冒烟测试。通过后，[`publish.sh`](../deploy/publish.sh) 使用内置的 `GITHUB_TOKEN` 将最新构建提交到专用分支 `swas-build`。该分支由工作流自动维护，请勿手动编辑。仓库写权限能够影响生产环境中运行的代码，请只授予可信维护者。
2. `gufeng-deploy.timer` 在开机约 30 秒后首次唤起 `gufeng-deploy.service`，之后每轮结束约 90 秒后再检查。生产主机主动检查 GitHub，构建分支未变时直接结束。通常使用 Git 增量拉取。当连接超时或中断时，通过 GitHub 官方 API 核对分支，按构建提交的完整 SHA 下载官方归档。下载和验证都失败时，应用保持原版本，下一轮继续检查。拉取新版本后会核对工作流运行号、构建分支和对应源分支的远端 `HEAD`，避免部署落后的提交。主机无需入站 webhook 或公网部署接口，GitHub 无需持有服务器 SSH 私钥。
3. 首次部署或依赖清单变化时，激活脚本按 `package.json`、`pnpm-lock.yaml` 和 `pnpm-workspace.yaml` 的合并摘要查找 `/srv/gufeng/dependencies` 中的依赖。若无匹配缓存，非特权用户 `gufeng-deploy` 运行 `pnpm install --frozen-lockfile`。各版本的 `node_modules` 链接到匹配的依赖目录，生产主机无需重新构建站点。
4. [`activate`](../deploy/activate) 将新版本放入独立目录，切换 `current` 指向并触发 systemd 重启应用。它通过回环地址检查版本号、博客首页、控制台首页和会话接口。若在限定时间内未全部通过且有上一版本，程序会切回上一版本并重新检查。首次部署没有可回退版本。成功发布后主机保留最近三个版本，发布过程不覆盖持久化数据。

`swas-build` 只包含 `dist/`、`server/`、`src/`、`public/`、`package.json`、`tsconfig.json`、`pnpm-lock.yaml`、`pnpm-workspace.yaml` 和三个版本记录文件。生产配置、数据库、上传内容和 `node_modules/` 均留在分支之外。

| 版本记录 | 核对方式 |
| --- | --- |
| `.release-sha` | 源代码提交 SHA，应与相应源分支的最新提交一致。 |
| `.release-ref` | 本次构建来自的源分支，应为 `refs/heads/feat/firefly-studio` 或 `refs/heads/master`。 |
| `.release-run` | GitHub Actions 工作流运行号，应大于上次成功部署的运行号。 |

## 生产主机布局

| 组件 | 运行方式与位置 |
| --- | --- |
| [Caddy 站点配置](../deploy/Caddyfile.blog) | 两个域名都反代到 `127.0.0.1:4321`，保留原始 `Host`。应用只监听回环地址。 |
| [`gufeng-blog.service`](../deploy/gufeng-blog.service) | 以 `gufeng-blog` 用户运行 `/opt/gufeng/node/bin/node`，工作目录为 `/srv/gufeng/state/current`，指向 `/srv/gufeng/releases/<sha>`。 |
| [`gufeng-deploy.timer`](../deploy/gufeng-deploy.timer) | 定时启动 [`gufeng-deploy.service`](../deploy/gufeng-deploy.service)，以 `gufeng-deploy` 用户运行 [`/usr/local/lib/gufeng/pull.py`](../deploy/pull.py)，通过 `/usr/local/lib/gufeng/activate` 激活版本。 |
| [`gufeng-reload.path`](../deploy/gufeng-reload.path) | 监视 `/srv/gufeng/state/reload`。发生变更时由 [`gufeng-reload.service`](../deploy/gufeng-reload.service) 重启应用。 |
| 运行数据 | `/var/lib/gufeng` 保存 SQLite 数据库、上传文件和导入的文章附件，由 `gufeng-blog` 写入。 |
| 应用配置 | `/etc/gufeng/app.env` 属主为 `root`，权限为 `0600`。由 systemd 启动应用时读取。 |

初始化主机和更新部署组件时，按 [`deploy/` 中的服务文件及脚本](../deploy/)核对路径、权限及出站网络。生产主机需要访问 GitHub，安装依赖时还需连接软件包源。应用发布不会更新 Caddy、systemd 单元和部署脚本。切勿把生产配置或数据库放进版本目录。应用服务的内存上限为 1 GiB，可参考[本地负载测试](studio-performance.md)安排容量，并在生产主机观察应用、系统及其他进程的内存余量。

在 `/etc/gufeng/app.env` 中将 `FIREFLY_ORIGIN` 和 `CONSOLE_ORIGIN` 分别设置为博客和控制台的 HTTPS 地址，另设 `FIREFLY_DATA=/var/lib/gufeng` 和 `FIREFLY_PROXY=1`。应用监听 `127.0.0.1`，端口为 `4321`。管理账号通过 `FIREFLY_USERNAME` 配置，`FIREFLY_PASSWORD` 长度为 14 至 1024 个字符。配置变更后重启 `gufeng-blog.service` 使其生效，原有会话需要重新登录。

## 公开内容同步

每次发布前，工作流通过 HTTPS 读取控制台的 `/api/public/export`。此接口只返回已发布的 Markdown 和正文或封面引用的站内公开图片路径。服务器按文章发布状态查询，排除草稿、受保护相册、历史版本、作者注释和游戏素材目录。请勿在公开正文或代码示例中写入密钥。

[`sync_public.py`](../deploy/sync_public.py) 校验响应来源、路径、文件类型和大小，再更新 `published/`。单张同步图片上限为 99 MiB，清单上限为 32 MiB，一次同步上限为 512 MiB。这些限制只适用于 Git 同步。同步失败时检查工作流日志，修复后重新发布。工作流有变更时将公开副本和测试通过的构建一起推送，源分支和构建分支同时更新。最新的源码版本号以 `.release-sha` 为准。

工作流开启了 `--keep-on-disconnect`。两个 HTTPS 入口都因断连、超时或 DNS 故障无法访问时，工作流会发出“Public mirror unchanged”警告，保留现有的公开副本，继续发布代码。证书、HTTP 状态、清单、图片或写入校验失败仍会中止发布。需要单独核对时可在工作区执行 `python3 -I -B deploy/sync_public.py`。默认模式下断连也会返回失败。

生产环境中的账号配置保存在受限的 `/etc/gufeng/app.env`。可选的 `FIREFLY_EXTRA_ADMINS` 保存逗号分隔的 `账号:盐:口令验证值`，账号区分大小写。每个账号独立生成 16 字节随机盐，采用 scrypt（N=32768，r=8，p=3）生成 32 字节验证值，两者均以小写十六进制保存。这些账号拥有完整管理权限，并使用同一套登录验证和限流。移除对应记录并重启服务即可撤销授权。

## 发布时的连接处理

Caddy 和浏览器之间可以复用连接。Caddy 对本机 Node 服务的每个请求单独建立连接，避免发布时仍通过旧连接向正在退出的进程送入新请求。若连接尚未建立，Caddy 每隔 250 毫秒重试一次，最多等待 8 秒。已连接后若传输失败，仅重试 GET 和 HEAD 请求。应用启动超过等待时间时，读者仍可能看到短暂的 502。

## 准备 Cloudflare Turnstile

1. 在 [Cloudflare 控制台](https://dash.cloudflare.com/?to=/:account/turnstile) 打开 Turnstile，按[创建小组件的说明](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/)选择 **Managed**。允许的主机名只需填写 `console.gufengqwq.top`，省略协议和路径。
2. 代码使用 `challenges.cloudflare.com`。如果有区域选项，选择 **Rest of World**。[中国区专用组件](https://developers.cloudflare.com/turnstile/get-started/turnstile-in-china/)使用另一组端点。登录设备和服务器都需要能通过 HTTPS 访问当前端点。
3. 保存同一组件的 **Site key** 和 **Secret key**。前者用于页面渲染，后者只供后端调用 [Siteverify](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)。后端还会核对主机名和动作 `login`。私钥只写在主机的受限配置文件中，避免进入仓库、镜像、前端代码或命令历史。

正式环境将两个值分别填入 `/etc/gufeng/app.env` 的 `TURNSTILE_SITE_KEY` 与 `TURNSTILE_SECRET_KEY`。应用拒绝空白值和测试凭据。本机开发可按[控制台指南](studio.md)使用回环地址。

## 核对当前版本

**确认上线要核对主机实际运行的版本。** 先在 Actions 中记录触发构建的源代码提交 SHA，与 `swas-build` 的 `.release-sha` 对照。若源分支在构建期间已有更新，或者已有运行号更大的构建写入分支，旧任务会正常结束并跳过推送。新版本生效还需等待主机拉取、准备依赖和完成健康检查。需要从主机排查时，可执行以下只读检查。

```sh
systemctl is-active gufeng-blog.service gufeng-deploy.timer gufeng-reload.path
systemctl list-timers --all gufeng-deploy.timer
systemctl show gufeng-deploy.service -p Result -p ExecMainStatus
readlink -f /srv/gufeng/state/current
curl -fsSi -H 'Host: console.gufengqwq.top' http://127.0.0.1:4321/api/health
curl -fsS -H 'Host: blog.gufengqwq.top' http://127.0.0.1:4321/ -o /dev/null
curl -fsS -H 'Host: console.gufengqwq.top' http://127.0.0.1:4321/ -o /dev/null
journalctl -u gufeng-blog.service -u gufeng-deploy.service -u gufeng-reload.service -n 60 --no-pager
journalctl -t gufeng-activate -n 20 --no-pager
```

健康接口预期返回 `{"ok":true}`。将 `X-Release` 响应头、`current` 指向的目录名和源代码提交 SHA 对照。`swas-build` 分支自身的提交 SHA 通常与源代码提交不同。成功激活后，`/srv/gufeng/state/deployed.json` 会记录两者的对应关系、源分支和运行号。再通过 HTTPS 分别打开博客和控制台，确认公开内容可读、登录和草稿保存正常。检查日志时避免对外分享认证信息。

| 现象 | 排查方向 |
| --- | --- |
| 构建分支未更新 | 核对源分支、Actions 的测试与构建日志以及工作流的仓库写入权限。 |
| 构建成功后仍显示旧版本 | 查看定时器上次和下次运行时间，核对源分支最新提交及主机访问 GitHub 的情况。两次检查之间，拉取服务处于非运行状态属正常现象。 |
| 安装依赖失败 | 核对锁文件、pnpm 版本、软件包源连通性和依赖目录权限。创建新缓存时，`/srv/gufeng/dependencies` 所在文件系统至少需要 4 GiB 可用空间。 |
| 新版本启动后回退 | 检查激活、重启和应用日志，确认回环请求的域名、健康响应和版本号。 |

## 生产备份和回退

生产机的 `gufeng-reload.service` 在加载新版程序前先运行 [`gufeng-snapshot.service`](../deploy/gufeng-snapshot.service)。该服务以 `gufeng-blog` 身份调用 `/usr/local/lib/gufeng/snapshot.py`，在 `/var/backups/gufeng-studio` 保存最近 7 份快照。目录由 `gufeng-blog` 独占，权限为 `0700`。每份快照包含 SQLite 在线备份、`uploads/`、`post-assets/` 和记录大小与 SHA-256 的 `manifest.json`。服务会检查数据库和已登记的媒体文件，失败时终止本轮重启。

手动运行 `systemctl start gufeng-snapshot.service` 可以建立新快照。通过 `journalctl -u gufeng-snapshot.service` 查看生成的 UTC 目录名。恢复前核对清单中的全部文件，复制到全新的数据目录并保持正确的属主。不要直接使用快照作为工作目录，多份快照之间可能共享相同的附件。请另行保管异地备份和运行配置。

生产环境备份整个 `/var/lib/gufeng`，包括 `studio.sqlite`、可能存在的预写日志和所有附件。选择低峰期，暂停 `gufeng-deploy.timer`，等待进行中的部署结束。停止 `gufeng-blog.service` 后制作一致的副本，完成复制后及时启动应用并恢复定时器。记录当时的提交 SHA，校验备份并加密异地保存。运行配置另行受限保管。

**切换代码版本不恢复数据库。** 需要撤销已上线的代码时，可在发布分支提交回退变更，走同一发布流程。需要恢复内容时，先保留当前数据副本，在应用停止期间还原校验过的完整备份，核对目录属主及版本兼容性，再启动应用并检查文章、草稿、评论和附件。下文的 `backup.sh` 只用于容器方案。

## Docker Compose 备选方案

以下配置适用于单独使用 Docker Compose v2 和宿主机 Caddy 的环境。它与正式方案共用回环端口 `4321`，不能在同一主机上同时占用该端口。容器的数据目录为 `/var/lib/firefly`，配置目录为 `/opt/firefly`，与上文的 systemd 部署相互独立。切换方案前先备份并核对数据目录、文件属主和代理路由。

### 在开发机上打包

在仓库根目录用支持 Linux 容器的 Docker BuildKit 构建。示例使用 x86-64，若迁移目标为 ARM 服务器，将平台改为 `linux/arm64`。每次更新换一个镜像标签，便于回退。

```powershell
docker build --platform linux/amd64 -f deploy/Dockerfile -t firefly-blog:r1 .
docker image save --output ../firefly-r1.tar firefly-blog:r1
Get-FileHash ../firefly-r1.tar -Algorithm SHA256
```

镜像内部运行 `pnpm studio:build`，使用项目锁定的 pnpm 和 Linux 原生依赖。直接上传 Windows 的 `node_modules` 会导致图片等模块无法加载。默认的 `pnpm build` 仍用于静态站点。镜像含项目源码，按私有文件保管。

用可信的文件传输方式将 `firefly-r1.tar`、`deploy/compose.yaml`、`deploy/backup.sh` 和 `deploy/Caddyfile.blog` 放到目标机器的 `/opt/firefly/`。不需要上传本地环境变量文件。以下主机命令在 root shell 中执行。

### 初始化并检查

第一次部署使用空数据目录。若已经在本地后台写了文章，需要先关闭本地进程，将实际的 `FIREFLY_DATA` 目录（默认 `.firefly`）的**全部内容**复制到空的 `/var/lib/firefly`，并把复制后目录内的文件属主改为 UID/GID 1000。已有数据的服务器请先备份，避免合并两个数据库目录。

```sh
cd /opt/firefly
sha256sum firefly-r1.tar
# 核对与开发机的 SHA-256 一致后继续
docker image load --input firefly-r1.tar
install -d -m 0700 -o 1000 -g 1000 /var/lib/firefly
umask 077
if [ ! -e .env ]; then
    printf 'FIREFLY_IMAGE=firefly-blog:r1\nFIREFLY_PASSWORD=%s\nTURNSTILE_SITE_KEY=\nTURNSTILE_SECRET_KEY=\n' "$(openssl rand -hex 24)" > .env
fi
chmod 600 .env
```

在主机的文本编辑器中打开 `/opt/firefly/.env`，给 `TURNSTILE_SITE_KEY` 和 `TURNSTILE_SECRET_KEY` 填入正式值。升级旧配置时也要补齐这两行。把管理密码保存到密码管理器。管理账号默认为 `admin`，可在 `.env` 设置 `FIREFLY_USERNAME`。密码长度为 14 到 1024 个字符。用 `config --quiet` 检查配置，避免打印完整密钥。

```sh
cd /opt/firefly
docker compose config --quiet
docker compose up -d --wait --wait-timeout 150
docker compose ps
curl -fsS http://127.0.0.1:4321/api/health
curl -fsS -H 'Host: blog.gufengqwq.top' http://127.0.0.1:4321/ -o /dev/null
curl -fsS -H 'Host: console.gufengqwq.top' http://127.0.0.1:4321/ -o /dev/null
curl -fsSI -H 'Host: blog.gufengqwq.top' http://127.0.0.1:4321/admin/
curl -sS -o /dev/null -w '%{http_code}\n' -H 'Host: blog.gufengqwq.top' http://127.0.0.1:4321/api/admin/session
```

健康检查应返回 `{"ok":true}`，两个首页应均可读取。最后两项应分别得到跳转至控制台根地址的 `302` 和 `404`。更换账号、密码或服务密钥后，运行 `docker compose up -d --force-recreate --wait`，旧会话会失效。

首次启动会导入线段树文章、其引用的本地资源及原友链配置。往后以 SQLite 为准，换镜像不会重置稿件或友链。原有 Giscus 讨论仍在 GitHub，动态模式只管理新评论。首次启动失败时查看 `docker compose logs --tail 80 blog`，尤其注意文件权限和磁盘空间。Compose 默认限制容器使用 1 GB 内存，升级后可结合 `docker stats --no-stream` 调整 `.env` 中的 `FIREFLY_MEMORY`。上传大图片或编辑复杂图表时注意观察峰值。

### 接入现有 Caddy 和 DNS

1. 记录 `blog`、`console` 原有的 DNS 记录和 TTL。若希望缩短切换时间，可提前调低 TTL 并等待原 TTL 过期。先保留 GitHub Pages 和自定义域名配置。
2. 确认目标机 80 和 443 端口可从公网访问。备份现有 Caddyfile，在 `/etc/caddy/Caddyfile` 顶层单独添加一行 `import /etc/caddy/Caddyfile.blog`，避免重复声明域名。两个域名的[回环反代](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)都指向端口 `4321`，保留原始 `Host`。`FIREFLY_PROXY=1` 对应一层受信任代理。后台上传由应用按剩余磁盘空间检查。迁移时如果还经过其他代理，请一并核对其上传上限与超时设置。

```sh
cd /opt/firefly
cp -a /etc/caddy/Caddyfile "/etc/caddy/Caddyfile.before-firefly-$(date +%s)"
install -m 0644 Caddyfile.blog /etc/caddy/Caddyfile.blog
# 手工合并上述 import 后验证完整配置
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
```

3. 验证通过后，在切换窗口将 `blog` 和 `console` 的 A 记录都指向**迁移后服务器的公网 IPv4**，同名的旧 CNAME 需替换。仅在确认支持 IPv6 时添加 AAAA。随后执行 `systemctl reload caddy`，通过 `journalctl -u caddy -n 60 --no-pager` 检查两个域名的证书签发情况。DNS 传播和签发期间可能短暂不可用。
4. 从外网打开博客首页和友链页，核对文章、图片、搜索和留言。用电脑和手机分别打开 `https://console.gufengqwq.top/`，通过 Turnstile 后登录。保存一篇草稿，用未登录窗口检查其不可见。若验证组件加载失败，检查浏览器拦截、主机名和出站网络。若验证后仍无法登录，检查密钥是否配对、区域是否正确，再重新验证。
5. 若需回退到 GitHub Pages，先保留新站数据，恢复两个域名切换前的 DNS 状态，待缓存过期后再停新站。静态站不会显示迁移后新增的内容。

### 备份、升级和恢复

在低峰时执行 `sh /opt/firefly/backup.sh`。脚本短暂停止博客容器，将整个数据目录打包，恢复运行后再压缩和校验。预留原目录大小约两倍的临时空间。每个成功的备份位于 `/var/backups/firefly/` 下的独立目录，包含归档、校验文件和镜像 ID。把备份加密后复制到另一台机器，另外保管镜像、Compose 文件和密钥。脚本不会自动清理旧备份。

升级时，先备份并保留旧镜像，再加载新镜像，在 `/opt/firefly/.env` 更新 `FIREFLY_IMAGE`，执行 `docker compose up -d --wait --wait-timeout 150`。如果仅需恢复上一个应用版本且数据库兼容，改回旧镜像标签并再次执行该命令。

若需要连同数据一起恢复，在 `/opt/firefly` 下选择可信的备份并替换下方路径。先校验和解压，再停止容器。把停机后新产生的数据单独保留，避免覆盖。还原时配合备份对应的镜像版本，确认 `.env` 中的标签正确。

```sh
(
    set -eu
    cd /opt/firefly
    backup=/var/backups/firefly/替换为备份目录名
    (cd "$backup" && sha256sum --check SHA256SUMS)
    restore=$(mktemp -d /var/lib/firefly-restore.XXXXXX)
    tar -xzf "$backup/data.tar.gz" -C "$restore"
    test -s "$restore/firefly/studio.sqlite"
    docker compose stop blog
    mv -T /var/lib/firefly "$restore/before"
    mv -T "$restore/firefly" /var/lib/firefly
    docker compose up -d --force-recreate --wait --wait-timeout 150
    curl -fsS http://127.0.0.1:4321/api/health
    printf '恢复前的目录保留在 %s/before\n' "$restore"
)
```

最后检查最新一篇文章、草稿、评论及附件。若恢复有误，先停止容器，将恢复后的目录另存，再将上一步 `before` 目录移回 `/var/lib/firefly`，用原版本重建容器。
