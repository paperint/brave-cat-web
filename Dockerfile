FROM --platform=linux/amd64 node:20-alpine as builder
WORKDIR /app

# COPY package.json package-lock.json ./
COPY package.json ./
# COPY .env ./.env
# COPY public ./public
COPY prisma ./prisma
RUN npm install
RUN npx prisma generate
COPY . .
RUN npm run build

FROM --platform=linux/amd64 node:20-alpine as runner
WORKDIR /app
COPY --from=builder /app/package.json .
COPY --from=builder /app/public ./public
COPY --from=builder /app/.env ./env
COPY --from=builder /app/prisma ./prisma
# COPY --from=builder /app/package-lock.json .
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
ENV PORT=3000
# ENTRYPOINT ["npm", "start"]

ENTRYPOINT ["node", "server.js"]

# FROM --platform=linux/amd64 node:20-alpine

# WORKDIR /app

# RUN cd /app && npm install --arch=x64 --platform=linux next bcrypt @prisma/client

# ENV NODE_ENV=production
 
# RUN addgroup --system --gid 1001 nodejs
# RUN adduser --system --uid 1001 nextjs

 
# COPY ./prisma /app/prisma
# RUN npx prisma generate

# COPY ./public /app/public
# COPY --chown=nextjs:nodejs ./.next/standalone /app
# COPY --chown=nextjs:nodejs ./.next/static /app/.next/static

# USER nextjs

# EXPOSE 3000

# ENV PORT=3000

# CMD ["node", "server.js"]