# Mini Reserve

**Mini Reserve** est un projet pédagogique de développement backend visant à concevoir une API REST de gestion de chambres et de réservations.

Le projet permet de mettre en pratique les notions fondamentales du développement côté serveur avec Node.js, Express.js et MySQL.

## Objectifs du projet

- Comprendre le fonctionnement d'un serveur backend.
- Concevoir une API REST.
- Connecter un serveur backend à une base de données MySQL.
- Effectuer des opérations CRUD.
- Comprendre les relations entre les tables et les clés étrangères.
- Manipuler des requêtes SQL paramétrées.
- Mettre en place des règles de validation métier.
- Organiser le code en routes, contrôleurs et middlewares.
- Tester les endpoints avec Postman.
- Gérer les versions du projet avec Git et GitHub.

## Technologies utilisées

- **Node.js** : environnement d'exécution JavaScript.
- **Express.js** : framework de développement backend.
- **MySQL** : système de gestion de base de données.
- **mysql2** : bibliothèque de connexion à MySQL.
- **dotenv** : gestion des variables d'environnement.
- **Postman** : test des endpoints de l'API.
- **Git et GitHub** : gestion des versions et hébergement du code.

## Fonctionnalités

### Gestion des chambres

- Afficher les chambres.
- Consulter une chambre par son identifiant.
- Ajouter une chambre.
- Modifier une chambre.
- Supprimer une chambre.
- Vérifier la validité des données.
- Empêcher les doublons de numéros de chambre.
- Empêcher la suppression d'une chambre associée à des réservations.

### Gestion des réservations

- Afficher les réservations.
- Consulter une réservation par son identifiant.
- Ajouter une réservation.
- Modifier une réservation.
- Supprimer une réservation.
- Modifier le statut d'une réservation.
- Vérifier la cohérence des dates.
- Vérifier l'existence de la chambre.
- Vérifier la disponibilité de la chambre.
- Empêcher les chevauchements de réservations confirmées.

## Structure du projet

```text
mini-reserv/
│
├── backend/
│   ├── controllers/
│   │   ├── chambresController.js
│   │   └── reservationsController.js
│   │
│   ├── routes/
│   │   ├── chambres.js
│   │   └── reservations.js
│   │
│   ├── app.js
│   ├── db.js
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── JOURNAL.md
│
├── .gitignore
├── README.md
└── CHANGELOG.md
```

Le fichier `.env` est exclu du dépôt Git afin de protéger les informations de connexion.

## Endpoints de l'API

### Chambres

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/chambres | Afficher les chambres |
| GET | /api/chambres/:id | Consulter une chambre |
| POST | /api/chambres | Ajouter une chambre |
| PUT | /api/chambres/:id | Modifier une chambre |
| DELETE | /api/chambres/:id | Supprimer une chambre |

### Réservations

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/reservations | Afficher les réservations |
| GET | /api/reservations/:id | Consulter une réservation |
| POST | /api/reservations | Ajouter une réservation |
| PUT | /api/reservations/:id | Modifier une réservation |
| PATCH | /api/reservations/:id/statut | Modifier le statut |
| DELETE | /api/reservations/:id | Supprimer une réservation |

## Installation et lancement

### 1. Cloner le dépôt

```bash
git clone https://github.com/hub-cytech/mini-reserve.git
```

### 2. Accéder au dossier backend

```bash
cd mini-reserve/backend
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Configurer la base de données

Créer un fichier `.env` dans le dossier `backend` et renseigner les variables suivantes :

```env
DB_HOST=localhost
DB_USER=utilisateur_mysql
DB_PASSWORD=mot_de_passe
DB_NAME=nom_base_de_donnees
```

S'assurer que MySQL est opérationnel et que la base de données est créée.

### 5. Démarrer le serveur

```bash
node app.js
```

Le serveur démarre sur le port 3000.

Adresse de l'API :

```text
http://localhost:3000
```

## Tests

Les endpoints de l'API sont testés avec Postman.

Les tests portent notamment sur :

- Les opérations CRUD.
- La validation des données.
- Les erreurs et les codes de réponse HTTP.
- La disponibilité des chambres.
- Les conflits de réservation.
- Les changements de statut.

## Statut du projet

Projet pédagogique en cours de développement.

### Fonctionnalités réalisées

- [x] Création du serveur Express.
- [x] Connexion à MySQL.
- [x] Gestion des chambres.
- [x] Gestion des réservations.
- [x] Validation des données.
- [x] Gestion des conflits de réservation.
- [x] Séparation des routes et des contrôleurs.
- [x] Configuration avec les variables d'environnement.
- [x] Tests avec Postman.

### Prochaines étapes

- [ ] Approfondir les middlewares.
- [ ] Centraliser la gestion des erreurs.
- [ ] Améliorer la documentation de l'API.

## Démarche d'apprentissage

Ce projet est réalisé progressivement afin de comprendre les mécanismes du backend à travers des exercices pratiques, des tests et la résolution de problèmes.

Les évolutions techniques sont documentées dans le fichier CHANGELOG.md.

Les apprentissages et les difficultés rencontrées sont consignés dans docs/JOURNAL.md.