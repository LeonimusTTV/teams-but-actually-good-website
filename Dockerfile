FROM oven/bun:1.4.5

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5173

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

EXPOSE 4173

CMD ["bun", "run", "preview"]