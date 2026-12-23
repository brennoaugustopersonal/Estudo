FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# As versões exatas testadas; npm install buscaria versões novas a cada publicação
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json server.ts firebase-applet-config.json ./
# Utilitários importados pelo server.ts (a pasta inteira evita quebrar o boot quando surgir um import novo)
COPY src/utils ./src/utils
COPY src/config ./src/config
EXPOSE 8080
CMD ["npx", "tsx", "server.ts"]
