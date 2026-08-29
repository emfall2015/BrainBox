## Assistant Intelligent basé sur l'IA

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-000000?style=for-the-badge&logo=ollama&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![MongoDB Driver](https://img.shields.io/badge/MongoDB%20Driver-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

---


## Stack technique

| Domaine | Technologie |
|---|---|
| Frontend | Angular |
| Backend | Node.js + Express |
| Base de données | MongoDB Atlas |
| Accès MongoDB | Driver officiel MongoDB Node.js |
| Intelligence artificielle | Ollama + Qwen2.5:7b |
| Conteneurisation | Docker / Docker Compose |
| Gestion de version | Git |

# Présentation du projet

Ce projet est un assistant intelligent capable de répondre à des questions techniques en s'appuyant sur une base de connaissances et sur un modéle d'intelligence artificielle (IA) exécuté avec **Ollama**.

Lorsqu'un utilisateur soumet une question en langage naturel, le systéme :

1. Analyse la requête de l'utilisateur ;
2. Recherche les documents ou informations les plus pertinents dans la base de connaissances ;
3. Construit un prompt en intégrant le contexte récupéré ;
4. Transmet ce prompt à un modèle d'intelligence artificielle générative ;
5. Restitue à l'utilisateur une réponse contextualisée, précise et basée sur les connaissances disponibles.

---

# Benchmark des modèles IA

Afin de réaliser cet assistant, une étude comparative des modèles d'IA existants répondant à notre besoin a été effectuée.

Les critères d'évaluation retenus sont :

- La qualité et la pertinence des réponses ;
- La compréhension des questions ;
- Les performances (temps de réponse) ;
- L'adéquation avec notre besoin métier.

Pour un chatbot conversationnel, plusieurs modèles sont disponibles. Nous avons testé les modèles les plus populaires actuellement avec **Ollama**.

Le tableau suivant présente une synthèse des modèles évalués selon leur usage :

| Modèle | Taille | Points forts | Idéal pour |
|---|---|---|---|
| Qwen3:8b | 5 Go | Excellent équilibre qualité/vitesse, très bon en français | Assistant conversationnel |
| Llama 3.1:8b | 5 Go | Très conversationnel, fiable, bon raisonnement | Assistant général |
| Gemma 3:12b | 8 Go | Très bonnes performances, multilingue | Chat de haute qualité |
| Mistral:7b | 4 Go | Rapide et léger | Machines avec peu de RAM |
| DeepSeek-R1:8b | 5 Go | Raisonnement avancé, logique, programmation | Assistant technique |
| Phi-4 | 8 Go | Compact mais performant | Agents IA et automatisation |

Après avoir testé ces différents modèles, notre choix s'est porté sur **qwen2.5:7b** pour les raisons suivantes :

- Très naturel en français ;
- Excellente compréhension des questions ;
- Temps de réponse rapide sur une machine disposant d'environ 16 Go de RAM, correspondant à notre environnement de développement.

---

# Architecture du projet

Le projet a été réalisé avec **Docker** (voir le fichier `compose.yaml`).

L'application est composée de trois conteneurs :

- **brain-box** : le backend basé sur une API Express, exposant les ressources nécessaires au fonctionnement de l'application ;
- **ollama** : l'instance Ollama contenant les modèles d'intelligence artificielle utilisés ;
- **angular-app** : le frontend développé avec le framework Angular permettant l'interaction avec l'utilisateur.

---

# Installation

## 1. Préparation de la base de données

Créer une base de données MongoDB à l'aide de **MongoDB Compass** puis importer la collection `connaissance` disponible dans le dossier `/data` du projet.

## 2. Configuration des variables d'environnement

Créer un fichier `.env` à la racine du projet en vous basant sur le fichier `.env.example`.

## 3. Lancement des conteneurs Docker

Exécuter la commande suivante :

```bash
docker compose up --build
```

Une fois le démarrage terminé :

- L'application frontend sera disponible à l'adresse :

```
http://localhost:8081/
```

- L'API backend sera accessible à l'adresse :

```
http://localhost:9002/knowledge
```

---

# Commandes Docker utiles

| Commande | Utilisation |
|---|---|
| `docker compose up --build` | Reconstruit les images Docker et démarre les conteneurs |
| `docker compose up -d` | Démarre les conteneurs en arrière-plan |
| `docker ps` | Vérifie les conteneurs en cours d'exécution (état, ports...) |
| `docker compose down` | Arrête et supprime les conteneurs. Les modèles Ollama sont conservés localement afin d'éviter un nouveau téléchargement au prochain lancement |

---

# Routes disponibles

| Méthode | Route | Description | Body JSON |
|---|---|---|---|
| GET | `/knowledge` | Retourne la liste de toutes les connaissances | Aucun |
| GET | `/knowledge/:id` | Retourne une connaissance spécifique | Aucun |
| POST | `/knowledge` | Ajoute une nouvelle connaissance | ```json { "titre": "Angular et les composants", "contenu": "Angular est un framework frontend basé...", "categorie": "Frontend", "tags": ["angular", "signal", "réactivité", "typescript"], "dateCreation": "2026-07-27" } ``` |
| PUT | `/knowledge/:id` | Modifie une connaissance existante | ```json { "titre": "Angular et les composants", "contenu": "Angular est un framework frontend basé...", "categorie": "Frontend", "tags": ["angular", "signal", "réactivité", "typescript"], "dateCreation": "2026-07-27" } ``` |
| DELETE | `/knowledge/:id` | Supprime une connaissance | Aucun |
| POST | `/knowledge/assistant` | Pose une question à l'assistant IA | ```json { "question": "C'est quoi SQL ?" } ``` |

---

# Aperçu de l'application

Voici quelques captures d'écran de l'application.

## Page d'accueil

![accueil](./screenshots/accueil.png)

## Liste des connaissances

![all_connaissance](./screenshots/all_connaissance.png)

## Enregistrement d'une nouvelle connaissance via le formulaire

![add_connaissance](./screenshots/add_connaissance.png)

## Enregistrement d'une nouvelle connaissance via le chat

![add_connaissance_chat](./screenshots/add_connaissance_chat.png)

---

# Roadmap

- Ajout de connaissances via le chat

- Ajout d'une authentification 

- Ajout de plusieurs utilisateurs 

- Ajout d'autres modèles 

- Gestion du contexte et de l'historique des conversations

- Import et analyse de documents

- Recherche sémantique avec embeddings

- Citation des sources utilisées par l'IA

- Amélioration de l'expérience utilisateur Angular

- Gestion des utilisateurs et authentification

- Évaluation et optimisation des réponses IA