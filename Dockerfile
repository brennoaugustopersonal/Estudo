FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json server.ts firebase-applet-config.json ./
COPY src/utils/stripeWebhookSync.ts ./src/utils/stripeWebhookSync.ts
COPY src/utils/aiProvider.ts ./src/utils/aiProvider.ts
COPY src/utils/securityHardening.ts ./src/utils/securityHardening.ts
EXPOSE 8080
CMD ["npx", "tsx", "server.ts"]
