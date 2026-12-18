# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV CI=true ASTRO_TELEMETRY_DISABLED=1
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install --global "$(node -p "require('./package.json').packageManager")" \
    && pnpm install --frozen-lockfile
COPY . .
RUN pnpm studio:build \
    && test -s dist/server/entry.mjs \
    && test -s dist/client/admin/index.html

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production FIREFLY_DYNAMIC=1 FIREFLY_HOST=0.0.0.0 PORT=4321 \
    FIREFLY_DATA=/data TZ=Asia/Shanghai ASTRO_TELEMETRY_DISABLED=1
# The Markdown worker loads the project's plugins via tsx. Keep the same
# Linux dependencies as the build, including the native image/diagram modules.
COPY --from=build /app/package.json /app/tsconfig.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/server ./server
COPY --from=build /app/src ./src
COPY --from=build /app/public ./public
COPY --from=build /app/dist ./dist
RUN install -d -m 0700 -o node -g node /data
USER node
EXPOSE 4321
HEALTHCHECK --interval=30s --timeout=5s --start-period=90s --retries=3 \
    CMD ["node", "-e", "fetch('http://127.0.0.1:4321/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
CMD ["node", "--import", "tsx", "server/index.ts"]
