# --- Stage 1: Build stage ---
FROM node:20-alpine AS build
WORKDIR /app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias ignorando conflictos de peer dependencies
RUN npm install --legacy-peer-deps

# Copiamos el resto del código y generamos el build
COPY . .
RUN npm run build

# --- Stage 2: Production stage ---
FROM nginx:alpine

# Copiamos los archivos estáticos generados en la etapa anterior a Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Exponemos el puerto 80
EXPOSE 80

# Arrancamos Nginx
CMD ["nginx", "-g", "daemon off;"]