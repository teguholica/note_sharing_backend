# STAGE 1: Development
FROM node:24.14.0-alpine3.23 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# STAGE 2: Production
FROM node:24.14.0-alpine3.23 AS runner
WORKDIR /app
RUN apk add --no-cache netcat-openbsd

ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/src ./src
COPY --from=builder /app/migrations ./migrations

USER node

CMD ["node", "--max-old-space-size=256", "src/server.js"]