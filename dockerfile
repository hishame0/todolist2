FROM node:25-alpine3.21

WORKDIR /app

COPY /back/package*.json ./
RUN npm install

COPY ./back .

EXPOSE 7000

CMD ["npm", "run", "dev"]