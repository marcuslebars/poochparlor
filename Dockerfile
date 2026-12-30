FROM node:22-alpine AS build
WORKDIR /site
COPY . .
# Set LAUNCH=true in Railway to publish the indexable site. The build fails while required details are missing.
ARG LAUNCH=false
RUN if [ "$LAUNCH" = "true" ]; then node build.mjs --launch; else node build.mjs; fi

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /site/dist /srv
