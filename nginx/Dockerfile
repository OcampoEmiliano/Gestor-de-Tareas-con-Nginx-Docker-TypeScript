# --- Stage 1: Build the React application ---
FROM node:20-alpine AS build

WORKDIR /app

# Rutas corregidas: El contexto es la raíz, por lo que usamos 'frontend/...'
COPY frontend/package*.json ./
RUN npm install

COPY frontend/ .
RUN npm run build # Genera la carpeta 'dist' de archivos estáticos


# --- Stage 2: Serve the application using Nginx ---
FROM nginx:alpine

# Rutas corregidas: El archivo de configuración está en 'nginx/nginx.conf'
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Copia los archivos estáticos desde la etapa de construcción
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80