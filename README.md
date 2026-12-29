# RECLA

**RECLA** est un projet pédagogique de développement backend visant à concevoir une API REST de gestion de chambres et de réservations.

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
- Ajouter une chambre.
- Modifier une chambre.
- Supprimer une chambre.
- Vérifier la validité des données.
- Empêcher les doublons de numéros de chambre.
- Empêcher la suppression d'une chambre associée à des réservations.
- Ajouter facultativement une photo à une chambre.

### Photos des chambres et du restaurant

Les administrateurs peuvent ajouter une image JPG, PNG, WebP ou GIF de 5 Mo
maximum via `POST /api/uploads`. Les fichiers sont enregistrés localement
dans `backend/uploads` et ce dossier est ignoré par Git. Les pages
publices et client affichent la photo lorsqu'elle est disponible.

### Gestion des réservations

- Afficher les réservations.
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
│   ├── middlewares/
│   │   ├── logger.js
│   │   ├── maintenance.js
│   │   └── errorHandler.js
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

La session utilise un cookie `HttpOnly` signé par le backend. Le jeton n'est pas
stocké dans le `localStorage` du navigateur. `AUTH_SECRET` doit être configuré
en production, et la déconnexion révoque la version de session de l'utilisateur.

## Endpoints de l'API

### Chambres

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/chambres | Afficher les chambres |
| POST | /api/chambres | Ajouter une chambre |
| PUT | /api/chambres/:id | Modifier une chambre |
| DELETE | /api/chambres/:id | Supprimer une chambre |

### Réservations

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/reservations | Afficher les réservations |
| POST | /api/reservations | Ajouter une réservation |
| PUT | /api/reservations/:id | Modifier une réservation |
| PATCH | /api/reservations/:id/statut | Modifier le statut |
| DELETE | /api/reservations/:id | Supprimer une réservation |

## Middlewares

Le backend utilise plusieurs middlewares pour gérer
les requêtes HTTP et les erreurs.

### Logger

- Journalise la méthode et l'URL de chaque requête.
- Transmet la requête au middleware suivant.

### Maintenance

- Permet de rendre temporairement un service indisponible.
- Retourne un statut HTTP 503.
- Son activation est facultative dans app.js.

### Gestion centralisée des erreurs

- Centralise le traitement des erreurs HTTP.
- Gère les routes inexistantes avec un statut 404.
- Retourne un statut 500 par défaut.
- Masque les détails techniques des erreurs internes
  dans les réponses envoyées au client.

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
AUTH_SECRET=une_cle_secrete_locale_longue_et_aleatoire
ADMIN_NOM=Administrateur
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=mot_de_passe_admin_local
```

S'assurer que MySQL est opérationnel et que la base de données est créée.

### Initialiser les nouvelles tables

Pour une nouvelle base, exécuter une seule fois `backend/schema.sql`. Le script
crée toutes les tables dans le bon ordre, avec les clés étrangères et les
contraintes de dates, de session et de paiement.

Pour une base existante créée avant ces migrations, appliquer dans l'ordre :
`002_images.sql`, `003_payments_security.sql` et `004_auth_security.sql`.
Ne jamais relancer une migration déjà appliquée sur la base actuelle.

Créer ensuite le premier administrateur depuis le dossier `backend` :

```bash
node scripts/createAdmin.js
```

Le script utilise les variables locales `ADMIN_NOM`, `ADMIN_EMAIL` et `ADMIN_PASSWORD`. Aucun mot de passe n'est écrit dans le code source.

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

## Déploiement

La checklist de mise en production est disponible dans
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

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
- [x] Création du middleware logger.
- [x] Création du middleware de maintenance.
- [x] Gestion centralisée des erreurs.
- [x] Gestion des routes inexistantes.
- [x] Protection des détails des erreurs internes.

### Prochaines étapes

- [ ] Finaliser la documentation de l'API.
- [ ] Préparer le développement du frontend.
- [ ] Connecter le frontend à l'API.

## Versions et retour à une version

Le tag `v1.0.0` marque la version publiée sur GitHub.

Pour consulter cette version localement :

```bash
git fetch --tags
git checkout v1.0.0
```

Pour revenir à la branche principale :

```bash
git checkout main
```

Pour annuler un commit sans réécrire l'historique, utiliser `git revert <commit>`.

## Démarche d'apprentissage

Ce projet est réalisé progressivement afin de comprendre les mécanismes du backend à travers des exercices pratiques, des tests et la résolution de problèmes.

Les évolutions techniques sont documentées dans le fichier CHANGELOG.md.

Les apprentissages et les difficultés rencontrées sont consignés dans docs/JOURNAL.md.