# Multi-stage build: compile and pre-render with Node, serve the static result
# with nginx. No Node runtime, database or application secrets are needed.
FROM node:22-alpine AS build

WORKDIR /app
RUN corepack enable && corepack prepare pnpm@11.25.0 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
ARG SITE_URL=https://stonebrookeinstitute.org
ENV SITE_URL=$SITE_URL
RUN pnpm build

FROM nginx:1.29-alpine AS runtime

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
