# --- STAGE 1: BUILDER (Compilación de TypeScript) ---
FROM node:20 as builder

WORKDIR /app

# Copia e instala dependencias, incluyendo devDependencies para la compilación
COPY package.json package-lock.json ./
RUN npm install

# Copia el código fuente y compila
COPY . .
# Asume que 'npm run build' compila a 'dist/'
RUN npm run build


# --- STAGE 2: RUNNER (Ejecución Ligera) ---
FROM node:20-alpine

WORKDIR /app

# Copia solo los archivos necesarios de producción
COPY package.json package-lock.json ./
COPY --from=builder /app/dist ./dist

# Instala solo las dependencias de producción (más ligero)
RUN npm install --omit=dev

# Comando de inicio del servidor JavaScript compilado
CMD ["node", "dist/server.js"]