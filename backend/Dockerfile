# ─── Stage 1: dependências ───────────────────────────────────────────────────
FROM node:22-alpine AS deps
WORKDIR /app

# Corepack ativa o pnpm gerenciado pelo Node — sem instalar globalmente
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ─── Stage 2: build ──────────────────────────────────────────────────────────
FROM node:22-alpine AS builder
WORKDIR /app

RUN corepack enable

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm run build

# ─── Stage 3: produção ───────────────────────────────────────────────────────
FROM node:22-alpine AS production
WORKDIR /app

RUN corepack enable

# Copia apenas o necessário para rodar — sem devDependencies, sem src
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

COPY --from=builder /app/dist ./dist

# Roda como usuário não-root por segurança
RUN addgroup -S nexus && adduser -S nexus -G nexus
USER nexus

EXPOSE 3000
CMD ["node", "dist/main"]
