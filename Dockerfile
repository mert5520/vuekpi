FROM node:20-alpine AS build
WORKDIR /app

# Bağımlılıkları kur
COPY package*.json ./
RUN npm ci

# Kaynak kodu kopyala ve derle
COPY . .
RUN npm run build

# Üretim imajı
FROM node:20-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
ENV NITRO_PORT=3000
ENV NITRO_HOST=0.0.0.0
EXPOSE 3000

# Derlenmiş çıktıyı kopyala
COPY --from=build /app/.output ./.output

CMD ["node", ".output/server/index.mjs"]
