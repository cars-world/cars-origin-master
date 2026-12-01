# @license
# Copyright (c) 2026 Rljson
#
# Use of this source code is governed by terms that can be
# found in the LICENSE file in the root of this package.

# The container cars-origin-master: the master data server on Node, as uid 1000.

FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
# @cars-world/cars-master comes from GitHub Packages; the build passes a
# .npmrc with a token that may read it as the secret npmrc, which never
# lands in a layer of the image
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc \
    pnpm install --frozen-lockfile
COPY . .
RUN pnpm exec vite build && pnpm prune --prod

FROM node:22-alpine
# The master runs with node alone: npm, npx, corepack and yarn of the base
# image are not needed at runtime and bring vulnerable packages along;
# apk upgrade picks up fixes of Alpine published after the base image
RUN apk upgrade --no-cache \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
       /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
       /opt/yarn-* /usr/local/bin/yarn /usr/local/bin/yarnpkg
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
# The image node:22-alpine has the user node with uid 1000
USER 1000
EXPOSE 3000
CMD ["node", "--input-type=module", "-e", "import('./dist/cars-origin-master.js').then((m) => m.start())"]
