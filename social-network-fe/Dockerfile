FROM node:alpine AS build
WORKDIR /app
COPY package*.json .
RUN npm install
COPY . .
EXPOSE 4000
ENTRYPOINT [ "npm","start" ]