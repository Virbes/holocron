# syntax=docker/dockerfile:1.7

ARG NODE_VER=22

FROM node:${NODE_VER}-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# Vite con el código montado por el compose de desarrollo.
FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

FROM deps AS build
COPY . .
RUN npm run build

# Estáticos + proxy de /api hacia el gateway. Lo usa docker-compose.prod.yml.
FROM nginx:1.27-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
