# 1. Usar Node oficial
FROM node:20-alpine

# 2. Crear directorio de la app
WORKDIR /app

# 3. Copiar package.json y package-lock.json
COPY package*.json ./

# 4. Instalar dependencias
RUN npm install

# 5. Copiar todo el código fuente
COPY . .

# 6. Generar Prisma Client
RUN npx prisma generate

# 7. Compilar TypeScript
RUN npm run build

# 8. Exponer puerto de la app
EXPOSE 3000

# 9. Comando para correr la app
CMD ["node", "dist/main.js"]
