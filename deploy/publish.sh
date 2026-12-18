#!/usr/bin/env bash
# Keep a linear history for efficient fetches. The server never receives a PAT.
set -euo pipefail
test -s dist/client/admin/index.html
test -s dist/server/entry.mjs
test -n "$GH_TOKEN"
case "$GITHUB_REF" in
    refs/heads/master|refs/heads/feat/firefly-studio) ;;
    *) exit 1 ;;
esac
url="https://github.com/$GITHUB_REPOSITORY.git"
export GIT_TERMINAL_PROMPT=0
export GIT_CONFIG_COUNT=1
export GIT_CONFIG_KEY_0=http.https://github.com/.extraheader
export GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $(printf 'x-access-token:%s' "$GH_TOKEN" | base64 -w0)"
echo "::add-mask::${GIT_CONFIG_VALUE_0}"
unset GH_TOKEN
test "$(git ls-remote "$url" "$GITHUB_REF" | cut -f1)" = "$GITHUB_SHA" || exit 0
parent=()
if [[ -n "$(git ls-remote "$url" refs/heads/swas-build)" ]]; then
    git fetch --no-tags --depth=1 "$url" refs/heads/swas-build
    parent=(-p FETCH_HEAD)
    previous=$(git show FETCH_HEAD:.release-run)
    if (( previous >= GITHUB_RUN_NUMBER )); then exit 0; fi
fi
# A separate index prevents old assets and unrelated files from leaking into the build.
export GIT_INDEX_FILE="$RUNNER_TEMP/swas.index"
git read-tree --empty
printf '%s\n' "$GITHUB_SHA" > .release-sha
printf '%s\n' "$GITHUB_REF" > .release-ref
printf '%s\n' "$GITHUB_RUN_NUMBER" > .release-run
git -c core.autocrlf=false add -f -- dist server src public package.json tsconfig.json pnpm-lock.yaml pnpm-workspace.yaml .release-sha .release-ref .release-run
if git ls-files | grep -Ei '(^|/)(\.env($|\.)|node_modules/|\.firefly)|\.(sqlite[0-9]*|key|pem|db)$'; then
    echo 'Unexpected private or dependency file in build'
    exit 1
fi
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
commit=$(git commit-tree "$(git write-tree)" "${parent[@]}" -m "Build $GITHUB_SHA ($GITHUB_RUN_NUMBER)")
git push "$url" "$commit:refs/heads/swas-build"
