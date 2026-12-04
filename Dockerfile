FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@11.0.8 --activate
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG NEXT_PUBLIC_BASE_URL=https://marvelcord.com
ARG NEXT_PUBLIC_POLLS_BASE_URL=https://polls.marvelcord.com
ARG INVITE_URL
ARG POST_OFFICE_INVITE_URL
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL \
    NEXT_PUBLIC_POLLS_BASE_URL=$NEXT_PUBLIC_POLLS_BASE_URL \
    INVITE_URL=$INVITE_URL \
    POST_OFFICE_INVITE_URL=$POST_OFFICE_INVITE_URL
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
