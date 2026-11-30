# ==============================================================================
# Stage 1: Build TypeScript -> JavaScript (dist/)
# ==============================================================================
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package manifests trước để tận dụng Docker layer cache
COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ==============================================================================
# Stage 2: Production Runtime (nhẹ, chỉ chứa production dependencies & dist/)
# ==============================================================================
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /app/dist ./dist

EXPOSE 5000

CMD ["node", "dist/server.js"]
