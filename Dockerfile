# Usar Node.js para construir la aplicación
FROM node:20 as build

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos y generar la build
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# Usar Nginx para servir la app
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html

# Exponer el puerto 80
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
