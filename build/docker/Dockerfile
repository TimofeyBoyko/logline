ARG NODE_VERSION=20
ARG APP_NAME=api

FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /repo
ENV CI=1
RUN apk add --no-cache libc6-compat

FROM base AS deps
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY tsconfig.json biome.json ./
COPY apps/*/package.json ./apps/
COPY packages/*/package.json ./packages/

RUN pnpm install --frozen-lockfile

FROM base AS build
RUN corepack enable

COPY --from=deps /repo/node_modules ./node_modules
COPY --from=deps /repo/apps ./apps
COPY --from=deps /repo/packages ./packages
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json biome.json ./
COPY apps ./apps
COPY packages ./packages

ARG APP_NAME
RUN pnpm -C apps/${APP_NAME} build

FROM node:${NODE_VERSION}-alpine AS runtime-nest
WORKDIR /app
ENV NODE_ENV=production

RUN apk add --no-cache libc6-compat
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps ./apps
COPY packages ./packages

RUN pnpm install --prod --frozen-lockfile

ARG APP_NAME
COPY --from=build /repo/apps/${APP_NAME}/dist ./apps/${APP_NAME}/dist

CMD ["node", "apps/api/dist/main.js"]

FROM node:${NODE_VERSION}-alpine AS runtime-next
WORKDIR /app
ENV NODE_ENV=production

RUN apk add --no-cache libc6-compat
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps ./apps
COPY packages ./packages

RUN pnpm install --prod --frozen-lockfile

COPY --from=build /repo/apps/web/.next ./apps/web/.next
COPY --from=build /repo/apps/web/public ./apps/web/public

EXPOSE 3000
CMD ["pnpm", "-C", "apps/web", "start"]

FROM runtime-nest AS final
