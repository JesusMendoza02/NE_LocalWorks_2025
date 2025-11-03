# Usamos una imagen oficial de Node.js (versión 20)
FROM node:20-alpine

# Establecemos el directorio de trabajo
WORKDIR /app

# Copiamos package.json y package-lock.json (o yarn.lock)
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código del frontend
COPY . .

# Exponemos el puerto 5173 de Vite
EXPOSE 5173

# Comando para iniciar el servidor de desarrollo de Vite
# Usamos --host para que sea accesible desde fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host"]