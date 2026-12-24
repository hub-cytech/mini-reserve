# Mini Reserve

**Mini Reserv** est un projet pédagogique de développement backend visant à concevoir une API REST de gestion de chambres et de réservations.

Le projet permet de mettre en pratique les notions fondamentales du développement côté serveur, notamment la création de routes HTTP, la manipulation d'une base de données relationnelle et la gestion des opérations CRUD.

## Objectifs du projet

- Comprendre le fonctionnement d'un serveur backend.
- Créer une API REST avec Node.js et Express.
- Établir une connexion entre une application backend et une base de données MySQL.
- Effectuer des opérations CRUD (Create, Read, Update, Delete).
- Comprendre les relations entre les tables et l'utilisation des clés étrangères.
- Manipuler les requêtes SQL avec des paramètres.
- Mettre en place des contrôles de validation et de disponibilité des chambres.

## Technologies utilisées

- **Node.js** : environnement d'exécution JavaScript.
- **Express.js** : framework utilisé pour construire le serveur et les routes API.
- **MySQL** : système de gestion de base de données relationnelle.
- **mysql2** : bibliothèque permettant la connexion à MySQL depuis Node.js.
- **Git et GitHub** : gestion des versions et hébergement du projet.

## Fonctionnalités

### Gestion des chambres
- Afficher les chambres.
- Ajouter une chambre.
- Modifier une chambre.
- Supprimer une chambre.

### Gestion des réservations
- Afficher les réservations avec les informations des chambres associées.
- Ajouter une réservation.
- Modifier une réservation.
- Supprimer une réservation.
- Vérifier la cohérence des dates.
- Vérifier la disponibilité d'une chambre avant une réservation.

## Structure du projet

```text
mini-reserv/
│
├── backend/
│   ├── app.js
│   ├── db.js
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

## Installation et lancement

### 1. Cloner le dépôt

```bash
git clone URL_DU_DEPOT
```

### 2. Accéder au dossier backend

```bash
cd mini-reserv/backend
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Configurer la base de données

Configurer les informations de connexion à MySQL dans le fichier `db.js` et s'assurer que le serveur MySQL est opérationnel.

### 5. Démarrer le serveur

```bash
node app.js
```

Le serveur démarre sur le port 3000.

## Statut du projet

Projet pédagogique en cours de développement.

## Démarche d'apprentissage

Ce projet est réalisé progressivement afin de comprendre les mécanismes du backend à travers des exercices pratiques, des tests et la résolution de problèmes.