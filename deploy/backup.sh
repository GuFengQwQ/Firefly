#!/bin/sh
# Run on the host as root. The whole data directory must match the SQLite snapshot.
set -eu
umask 077
cd /opt/firefly
test -s /var/lib/firefly/studio.sqlite
docker compose ps --status running --services | grep -qx blog || {
	echo "Firefly is not running. No service changes were made." >&2
	exit 1
}

install -d -m 0700 /var/backups/firefly
backup=$(mktemp -d "/var/backups/firefly/$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX")
docker compose images -q blog > "$backup/image-id"

trap 'docker compose start blog' EXIT
trap 'exit 1' HUP INT TERM
docker compose stop blog
tar -C /var/lib -cf "$backup/data.tar" firefly
docker compose start blog
trap - EXIT HUP INT TERM

cd "$backup"
gzip -1 data.tar
gzip -t data.tar.gz
sha256sum data.tar.gz > SHA256SUMS
printf 'Backup ready in %s\n' "$backup"
