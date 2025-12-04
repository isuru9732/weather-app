FROM node:18.17-alpine

WORKDIR /app

COPY package.json package-lock.json /app/

RUN npm install

COPY . .


ARG BUILDCMD
RUN npm run $BUILDCMD

EXPOSE 3000

CMD ["npm", "start"]