# RECLA

**RECLA** est un projet pédagogique fullstack de gestion hôtelière. Il permet de gérer les chambres, les réservations, les clients, le personnel et le restaurant, avec des espaces publics, client et administration.

Le projet met en pratique le développement backend avec Node.js, Express.js et MySQL, ainsi que le développement frontend avec React, TypeScript et Vite.

## Objectifs du projet

- Concevoir et consommer une API REST.
- Connecter le frontend à l'API et l'API à MySQL.
- Effectuer des opérations CRUD et respecter les règles métier.
- Mettre en place l'authentification et les rôles `admin` et `client`.
- Protéger les routes et les données côté backend.
- Construire une interface responsive avec React et Tailwind CSS.
- Tester les endpoints avec Postman et vérifier le frontend avec lint/build.
- Gérer les versions du projet avec Git et GitHub.

## Technologies utilisées

- **Backend** : Node.js, Express.js, MySQL, mysql2 et dotenv.
- **Frontend** : React, TypeScript, Vite, React Router et Lucide React.
- **Styles** : Tailwind CSS 4 et daisyUI 5.
- **Tests** : Postman pour l'API, `npm run lint` et `npm run build` pour le frontend.
- **Git et GitHub** : gestion des versions, des branches et de l'historique.

## Fonctionnalités

### Espaces et authentification

- Pages publiques pour l'accueil, les chambres et le restaurant.
- Inscription, connexion, déconnexion et consultation du profil.
- Rôles `admin` et `client` vérifiés par le backend.
- Routes privées protégées dans React et dans l'API.
- Session dans un cookie `HttpOnly`, sans jeton dans le `localStorage`.

### Gestion hôtelière

- Gestion des chambres et prévention des doublons de numéros.
- Gestion des réservations, des statuts et des chevauchements.
- Pages de gestion des clients, du personnel et du restaurant.
- Upload d'images JPG, PNG, WebP ou GIF de 5 Mo maximum pour l'administration.
- Simulation de paiement liée à une réservation, sans vrai prestataire financier.

### Interface frontend

- Accueil recensant les espaces de l'hôtel et les informations pratiques.
- Tableau de bord et pages d'administration.
- Espace client pour les chambres, réservations, restaurant et profil.
- Thèmes clair, sombre et système avec préférence sauvegardée.
- Images optimisées, ombres douces et sections visuellement délimitées.

## Structure du projet

```text
mini-reserv/
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── migrations/
│   ├── routes/
│   ├── scripts/
│   ├── app.js
│   ├── db.js
│   └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   └── package.json
├── docs/
│   ├── DEPLOYMENT.md
│   └── JOURNAL.md
├── .gitignore
├── README.md
└── CHANGELOG.md
```

Le fichier `.env` est exclu du dépôt Git afin de protéger les informations de connexion.

La session utilise un cookie `HttpOnly` signé par le backend. Le jeton n'est pas
stocké dans le `localStorage` du navigateur. `AUTH_SECRET` doit être configuré
en production, et la déconnexion révoque la version de session de l'utilisateur.

## Endpoints de l'API

Les routes protégées nécessitent le cookie de session. Les opérations
d'administration sont réservées au rôle `admin`.

### Authentification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Créer un compte client |
| POST | /api/auth/login | Ouvrir une session |
| POST | /api/auth/logout | Fermer la session |
| GET | /api/auth/me | Obtenir l'utilisateur connecté |
| PUT | /api/auth/profile | Modifier le profil |

### Chambres

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/chambres | Afficher les chambres |
| POST | /api/chambres | Ajouter une chambre — admin |
| PUT | /api/chambres/:id | Modifier une chambre — admin |
| DELETE | /api/chambres/:id | Supprimer une chambre — admin |

### Réservations

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/reservations | Afficher les réservations autorisées |
| POST | /api/reservations | Créer une réservation authentifiée |
| PUT | /api/reservations/:id | Modifier une réservation — admin |
| PATCH | /api/reservations/:id/statut | Modifier le statut |
| DELETE | /api/reservations/:id | Supprimer une réservation — admin |

### Clients, personnel et restaurant

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/clients | Lister les clients — admin |
| PUT | /api/clients/:id | Modifier un client — admin |
| DELETE | /api/clients/:id | Supprimer un client — admin |
| GET | /api/personnel | Lister le personnel — admin |
| POST | /api/personnel | Ajouter un membre du personnel — admin |
| PUT | /api/personnel/:id | Modifier un membre du personnel — admin |
| DELETE | /api/personnel/:id | Supprimer un membre du personnel — admin |
| GET | /api/restaurant | Afficher les éléments du restaurant |
| POST | /api/restaurant | Ajouter un élément — admin |
| PUT | /api/restaurant/:id | Modifier un élément — admin |
| DELETE | /api/restaurant/:id | Supprimer un élément — admin |

### Paiements et images

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/payments | Afficher les paiements autorisés |
| POST | /api/payments/simulate | Simuler un paiement |
| POST | /api/uploads | Envoyer une image — admin |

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
cd mini-reserve
```

### 2. Configurer le backend

Depuis `backend`, installer les dépendances :

```bash
cd backend
npm install
```

Créer `backend/.env` avec des valeurs locales, sans jamais le committer :

```env
NODE_ENV=development
DB_HOST=localhost
DB_USER=utilisateur_mysql
DB_PASSWORD=mot_de_passe
DB_NAME=mini_reserv
AUTH_SECRET=une_cle_secrete_locale_longue_et_aleatoire
FRONTEND_URL=http://localhost:5173
ADMIN_NOM=Administrateur
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=mot_de_passe_admin_local
```

S'assurer que MySQL est opérationnel et que la base de données est créée.

### 3. Initialiser la base et l'administrateur

Pour une nouvelle base, exécuter une seule fois `backend/schema.sql`. Le script
crée les tables, les clés étrangères et les contraintes nécessaires.

Pour une base existante créée avant ces migrations, appliquer dans l'ordre,
uniquement si elles ne sont pas déjà appliquées :

- `backend/migrations/002_images.sql` ;
- `backend/migrations/003_payments_security.sql` ;
- `backend/migrations/004_auth_security.sql`.

Ne jamais relancer une migration déjà appliquée sur la base actuelle.

Créer ensuite le premier administrateur depuis `backend` :

```bash
node scripts/createAdmin.js
```

Le script utilise `ADMIN_NOM`, `ADMIN_EMAIL` et `ADMIN_PASSWORD` depuis l'environnement local.

### 4. Démarrer le backend

```bash
npm run dev
```

L'API répond sur `http://localhost:3000/api`.

### 5. Démarrer le frontend

Dans un second terminal, depuis `frontend` :

```bash
cd frontend
npm install
npm run dev
```

Le frontend Vite répond sur `http://localhost:5173`.

Par défaut, le frontend utilise `http://localhost:3000/api` en développement.
Pour le personnaliser, créer `frontend/.env` :

```env
VITE_API_URL=http://localhost:3000/api
```

En production, privilégier une URL same-origin `/api` ou une URL HTTPS configurée
avec `VITE_API_URL`.

## Tests et vérifications

Les endpoints de l'API sont testés avec Postman. Les scénarios couvrent notamment :

- les opérations CRUD et les codes HTTP ;
- la validation des données et les erreurs ;
- la disponibilité des chambres et les chevauchements ;
- les changements de statut et la réactivation ;
- l'authentification, les rôles et la révocation de session ;
- la simulation de paiement et les uploads d'images.

Pour le frontend :

```bash
cd frontend
npm run lint
npm run build
```

Les tests automatisés backend ne sont pas encore configurés dans `package.json`.

## Déploiement

La checklist de mise en production est disponible dans
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Statut du projet

Projet pédagogique fullstack en cours de développement.

### Fonctionnalités réalisées

- [x] Serveur Express et connexion MySQL.
- [x] Gestion des chambres et des réservations avec règles métier.
- [x] Authentification, rôles `admin` et `client`, routes protégées.
- [x] Pages publiques, administration et espace client dans React.
- [x] Services frontend centralisés pour communiquer avec l'API.
- [x] Thèmes clair, sombre et système.
- [x] Upload d'images administrateur et paiement simulé côté backend.
- [x] Vérifications `npm run lint` et `npm run build` du frontend.
- [x] Documentation de déploiement dans `docs/DEPLOYMENT.md`.

### Limites et prochaines étapes

- [ ] Ajouter une vérification de l'adresse email à l'inscription.
- [ ] Prévoir un décodage complet des images avec une bibliothèque dédiée si nécessaire.
- [ ] Ajouter des tests automatisés backend.
- [ ] Remplacer les contenus de démonstration par les informations réelles de l'hôtel.
- [ ] Valider et effectuer le déploiement en production.

## Versions et retour à une version

Le tag `v1.0.0` correspond à une release précédente. Les commits suivants sont
disponibles sur `main` ; aucun nouveau tag n'a été créé pour la version courante.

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