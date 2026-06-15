FROM node:20-slim

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npx prisma generate

USER node

EXPOSE 5000

CMD ["npm", "start"]