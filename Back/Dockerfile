# -------------------------------------------
# Image Node.js
# -------------------------------------------
FROM node:latest

WORKDIR /app


# Copier les dépendances
COPY ./Back/package*.json ./

# Installer les dépendances
RUN npm install


# Installer nodemon
RUN npm install -g nodemon

# Copier le code source
COPY ./Back .

# Exposer le port Express
EXPOSE 3000



# Démarrer avec nodemon
CMD ["nodemon", "-L", "index.js"] 