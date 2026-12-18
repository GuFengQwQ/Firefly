# 迁移到 blog.gufengqwq.top

访客继续使用 Firefly，管理入口是 `/admin/`。动态模式由一个 Node.js 24 进程提供网页和 API，Markdown 渲染按需启动子进程。SQLite、上传文件和导入文章的附件统一放在宿主机 `/var/lib/firefly`。仅运行一个实例，避免两套进程的登录状态和数据缓存不同步。

下面的操作留到迁移时执行。目标环境为 Ubuntu 24.04、2 核 2 GB、Docker Compose v2 和宿主机已有的 Caddy。**先备份旧站配置，确认新站可读，再切换 DNS。** 无需停掉其他站点，也无需给公网开放 4321。

## 在开发机上打包

在仓库根目录用支持 Linux 容器的 Docker BuildKit 构建。示例使用 x86-64，若迁移目标为 ARM 服务器，将平台改为 `linux/arm64`。每次更新换一个镜像标签，便于回退。

```powershell
docker build --platform linux/amd64 -f deploy/Dockerfile -t firefly-blog:r1 .
docker image save --output ../firefly-r1.tar firefly-blog:r1
Get-FileHash ../firefly-r1.tar -Algorithm SHA256
```

镜像内部运行 `pnpm studio:build`，使用项目锁定的 pnpm 和 Linux 原生依赖。直接上传 Windows 的 `node_modules` 会导致图片等模块无法加载。默认的 `pnpm build` 仍用于静态站点。镜像含项目源码，按私有文件保管。

用可信的文件传输方式将 `firefly-r1.tar`、`deploy/compose.yaml`、`deploy/backup.sh` 和 `deploy/Caddyfile.blog` 放到目标机器的 `/opt/firefly/`。不需要上传本地环境变量文件。以下主机命令在 root shell 中执行。

## 初始化并检查

第一次部署使用空数据目录。若已经在本地后台写了文章，需要先关闭本地进程，将实际的 `FIREFLY_DATA` 目录（默认 `.firefly`）的**全部内容**复制到空的 `/var/lib/firefly`，并把复制后目录内的文件属主改为 UID/GID 1000。已有数据的服务器请先备份，避免合并两个数据库目录。

```sh
cd /opt/firefly
sha256sum firefly-r1.tar
# 核对与开发机的 SHA-256 一致后继续
docker image load --input firefly-r1.tar
install -d -m 0700 -o 1000 -g 1000 /var/lib/firefly
umask 077
if [ ! -e .env ]; then
    printf 'FIREFLY_IMAGE=firefly-blog:r1\nFIREFLY_PASSWORD=%s\n' "$(openssl rand -hex 24)" > .env
fi
chmod 600 .env
docker compose config --quiet
docker compose up -d --wait --wait-timeout 150
docker compose ps
curl -fsS http://127.0.0.1:4321/api/health
curl -fsS -H 'Host: blog.gufengqwq.top' http://127.0.0.1:4321/posts/segtree/segtree/ -o /dev/null
curl -fsS -H 'Host: blog.gufengqwq.top' http://127.0.0.1:4321/admin/ -o /dev/null
```

在安全的本机终端读取 `.env` 中的管理密码并保存到密码管理器。密码至少 14 个字符，修改后运行 `docker compose up -d --force-recreate --wait`，旧会话会失效。避免公开 `docker compose config` 的完整输出。

首次启动会导入线段树文章、其引用的本地资源及原友链配置。往后以 SQLite 为准，换镜像不会重置稿件或友链。原有 Giscus 讨论仍在 GitHub，动态模式只管理新评论。首次启动失败时查看 `docker compose logs --tail 80 blog`，尤其注意文件权限和磁盘空间。Compose 默认限制容器使用 1 GB 内存，升级后可结合 `docker stats --no-stream` 调整 `.env` 中的 `FIREFLY_MEMORY`。上传大图片或编辑复杂图表时注意观察峰值。

## 接入现有 Caddy 和 DNS

1. 记录 `blog` 原来的 CNAME 和 TTL。若希望缩短切换时间，可提前调低 TTL 并等待原 TTL 过期。先保留 GitHub Pages 和自定义域名配置。
2. 确认目标机 80 和 443 端口可从公网访问。备份现有 Caddyfile，将 `Caddyfile.blog` 作为独立站点块合并，避免重复声明域名。示例在 `/etc/caddy/Caddyfile` 顶层单独添加一行 `import /etc/caddy/Caddyfile.blog`，不要覆盖原文件。该片段使用 [Caddy 请求体上限](https://caddyserver.com/docs/caddyfile/directives/request_body) 为附件和 multipart 头留出空间。

```sh
cd /opt/firefly
cp -a /etc/caddy/Caddyfile "/etc/caddy/Caddyfile.before-firefly-$(date +%s)"
install -m 0644 Caddyfile.blog /etc/caddy/Caddyfile.blog
# 手工合并上述 import 后验证完整配置
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
```

3. 验证通过后，在计划的切换窗口把 `blog` 的 CNAME 改为指向**迁移后服务器公网 IPv4** 的 A 记录。仅在目标经过验证支持 IPv6 时添加 AAAA。随后执行 `systemctl reload caddy`，检查 `journalctl -u caddy -n 60 --no-pager` 中的证书签发情况。DNS 传播和签发期间可能短暂不可用。
4. 从外网打开 `https://blog.gufengqwq.top/`、`/friends/` 和 `/admin/`，核对文章、图片、搜索和登录。保存一篇草稿并用未登录窗口检查其不可见。后台按 `FIREFLY_ORIGIN` 校验请求来源，使用正式 HTTPS 域名登录。若需要回退到 GitHub Pages，先保留新站数据，恢复原 CNAME，等待缓存过期后再停新站。静态站不会显示迁移后新增的内容。

## 备份、升级和恢复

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
