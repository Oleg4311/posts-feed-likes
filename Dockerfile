FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY . .
RUN mkdir -p sessions && chown node:node sessions
USER node
ENV PORT=3000 BABEL_DISABLE_CACHE=1
EXPOSE 3000
CMD ["sh", "-c", "npx sequelize-cli db:migrate && exec node src/app.js"]
