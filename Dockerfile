FROM node:latest
WORKDIR /app
COPY . .
RUN npm install || true
CMD ["npm", "start"]

