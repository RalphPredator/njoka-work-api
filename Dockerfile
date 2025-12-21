# --- BASE ---
FROM node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml ./

# --- DEVELOPMENT ---
# Cette étape installe toutes les dépendances et garde le code source
FROM base AS development
RUN pnpm install
COPY . .
EXPOSE 3333
CMD ["pnpm", "dev"]

# --- BUILD (intermédiaire) ---
FROM base AS build
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# --- PRODUCTION ---
# Image finale légère sans code source TS, uniquement le build JS
FROM base AS production
ENV NODE_ENV=production
RUN pnpm install --prod --frozen-lockfile
COPY --from=build /app/build ./build
EXPOSE 3333
CMD ["node", "build/bin/server.js"]