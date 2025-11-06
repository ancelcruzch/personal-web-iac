FROM node:18-alpine
WORKDIR /app

# Instala deps primero para cacheo
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Copia el resto
COPY . .

EXPOSE 3000
# CRA/Vite funcionarán; si usas Vite, puedes cambiar el script "start" a "vite"
CMD ["yarn","start"]
