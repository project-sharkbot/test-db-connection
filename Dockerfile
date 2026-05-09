FROM node:20.12-alpine

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm install --production

COPY test-db-connection.js ./
COPY ./src ./src/

CMD ["node", "test-db-connection.js"]
