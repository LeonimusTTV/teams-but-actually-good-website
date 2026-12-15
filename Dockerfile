# syntax=docker/dockerfile:1
# --- Build : installe les dépendances et compile le site --------------------
FROM oven/bun:1.4.5-alpine AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
ENV NODE_ENV=production
RUN bun run build

# --- Image finale : uniquement les fichiers du site, servis par nginx ---------
# Pas de Bun, pas de node_modules, pas d'outils de build : rien de tout ça n'est
# exposé en production.
FROM nginxinc/nginx-unprivileged:1.31-alpine
# Correctifs de sécurité de l'image qui tourne vraiment.
# nginx tourne sans root (utilisateur 101) : on repasse root juste pour l'upgrade.
USER root
RUN apk upgrade --no-cache
USER 101
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 4173
