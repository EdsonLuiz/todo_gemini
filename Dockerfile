# Estágio 1: Build do Frontend
FROM node:18-alpine AS build

WORKDIR /app

# Copia os arquivos de manifesto de dependências
COPY package.json package-lock.json* ./

# Instala as dependências
RUN npm install

# Copia o restante dos arquivos da aplicação
COPY . .

# Compila o CSS para produção
RUN npm run build:css

# Estágio 2: Servidor de Produção
FROM nginx:1.25-alpine

# Copia os arquivos estáticos do estágio de build
COPY --from=build /app/index.html /usr/share/nginx/html/
COPY --from=build /app/dist/ /usr/share/nginx/html/dist/
COPY --from=build /app/src/ /usr/share/nginx/html/src/
COPY --from=build /app/manifest.json /usr/share/nginx/html/
COPY --from=build /app/sw.js /usr/share/nginx/html/
COPY --from=build /app/icons/ /usr/share/nginx/html/icons/

# Expõe a porta 80
EXPOSE 80

# Comando para iniciar o Nginx
CMD ["nginx", "-g", "daemon off;"]
