# -------------------------------------------
# 1. Build l'app angular
# --------------------------------------------

ARG NODE_VERSION=24.15.0-alpine
ARG NGINX_VERSION=alpine3.22

# Use a lightweight Node.js image for building
FROM node:${NODE_VERSION} AS builder

# répertoire de travail dans le dossier app
WORKDIR /app

# Copy les dépendences dans package.json
COPY ./Front/package.json ./Front/*package-lock.json* ./

# Install les dépendences
RUN npm ci
# Copy le reste de l'app dans le source code
COPY ./Front .

# Build l'app
RUN npm run build

# -------------------------------------------
# 2. Prepare Nginx pour les fichiers statiques (build)
# -------------------------------------------

FROM nginxinc/nginx-unprivileged:${NGINX_VERSION} AS runner

# Copie la config nginx
COPY ./Front/nginx.conf /etc/nginx/nginx.conf

# Copie le dossier build vers le répertoire HTML de Nginx.
COPY --chown=nginx:nginx --from=builder /app/dist/*/browser /usr/share/nginx/html

# Utilise un utilisateur non root
USER nginx

# Expose l'app sur le port 8081
EXPOSE 8081

# Forcer Angular à vérifier les fichiers toutes les 2 secondes. "--poll", "2000"
# Rend Angular accessible depuis l'exterieur du conteneur   "--host", "0.0.0.0"

#CMD ["npm", "start", "--", "--host", "0.0.0.0", "--poll", "2000"]

# Affiche l'URL puis démarre nginx avec une config custom
ENTRYPOINT ["/bin/sh", "-c", "echo 'Application angular démarrée sur http://localhost:8081/' && exec nginx -c /etc/nginx/nginx.conf -g 'daemon off;'"]