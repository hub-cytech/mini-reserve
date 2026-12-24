# Journal de développement - Mini Reserv

Ce journal retrace les différentes étapes de réalisation du projet pédagogique Mini Reserv.

Il permet de conserver une trace du travail effectué, des notions étudiées, des difficultés rencontrées et des résultats obtenus.

---

## Séance 1 - Initialisation de l'environnement backend

### Objectif
Préparer l'environnement de développement et mettre en place un premier serveur backend fonctionnel.

### Environnement utilisé
- Système : macOS
- Environnement local : ServBay
- Node.js : v22.22.2
- npm : 10.9.7
- MySQL : 8.4.10

### Travail réalisé
- Création du dossier `mini-reserv`.
- Création du dossier `backend`.
- Initialisation du projet Node.js avec `npm init -y`.
- Installation d'Express avec `npm install express`.
- Création du fichier `app.js`.
- Mise en place d'une première route HTTP `GET /`.
- Démarrage du serveur sur le port 3000.

### Résultat
Le serveur a démarré correctement et la route principale a renvoyé le message :

`Bienvenue sur MiniRéserv !`

### Notions étudiées
- Rôle de Node.js.
- Fonctionnement d'Express.
- Notion de serveur backend.
- Route HTTP et méthode GET.
- Démarrage d'un serveur avec `node app.js`.

---

## Séance 2 - Connexion à MySQL et gestion des chambres

### Objectif
Connecter l'application backend à MySQL et apprendre à manipuler les données d'une table depuis Express.

### Travail réalisé
- Configuration de la connexion à MySQL dans `db.js`.
- Mise en place de la récupération des chambres depuis MySQL avec GET.
- Création d'une route POST pour ajouter une chambre.
- Création d'une route PUT pour modifier une chambre.
- Création d'une route DELETE pour supprimer une chambre.
- Nettoyage et organisation du fichier `app.js`.

### Notions étudiées
- Connexion entre Node.js et MySQL.
- Requêtes SQL exécutées depuis le backend.
- Opérations CRUD :
  - Create : création de données.
  - Read : lecture de données.
  - Update : modification de données.
  - Delete : suppression de données.
- Utilisation des méthodes HTTP GET, POST, PUT et DELETE.

### Résultat
Les opérations de gestion des chambres ont été réalisées et validées au fil des exercices.

---

## Séance 3 - Création et compréhension des relations entre les tables

### Objectif
Comprendre comment relier plusieurs tables dans une base de données relationnelle.

### Travail réalisé
- Création de la table `reservations`.
- Mise en place d'une clé étrangère reliant les réservations aux chambres.
- Étude du fonctionnement des relations entre les tables.
- Compréhension de la jointure SQL `INNER JOIN`.
- Création d'une route GET permettant d'afficher les réservations avec les informations des chambres associées.

### Notions étudiées
- Clé primaire.
- Clé étrangère.
- Relation entre tables.
- Jointure SQL avec `INNER JOIN`.
- Récupération de données provenant de plusieurs tables.

### Résultat
L'API permet de récupérer les réservations en associant les informations des chambres correspondantes.

---

## Séance 4 - Gestion complète des réservations

### Objectif
Mettre en place les opérations de gestion des réservations et introduire des contrôles métier.

### Travail réalisé
- Création de la route POST pour ajouter une réservation.
- Création de la route PUT pour modifier une réservation.
- Création de la route DELETE pour supprimer une réservation.
- Vérification de la cohérence des dates d'arrivée et de départ.
- Vérification de l'existence de la chambre concernée.
- Contrôle des chevauchements entre les périodes de réservation.
- Vérification de la disponibilité avant l'enregistrement ou la modification d'une réservation.

### Notions étudiées
- Validation des données reçues par le serveur.
- Requêtes SQL paramétrées.
- Vérification des conflits de réservation.
- Gestion des réponses HTTP et des codes de statut.
- Utilisation des résultats des requêtes SQL, notamment `insertId` et `affectedRows`.

### Résultat
Les principales opérations CRUD des réservations ont été mises en place, avec des contrôles destinés à éviter les réservations incompatibles.

---

## Séance 5 - Versionnement et publication sur GitHub

### Objectif
Apprendre à versionner le projet et à le publier sur une plateforme distante.

### Travail réalisé
- Création du dépôt GitHub `mini-reserv`.
- Configuration du fichier `.gitignore`.
- Organisation du dépôt Git.
- Configuration du dépôt distant avec `git remote`.
- Création du premier commit.
- Publication du projet sur GitHub avec `git push`.

### Difficulté rencontrée
Une difficulté liée à la présence d'un dépôt Git imbriqué dans le dossier `backend` a empêché l'ajout normal des fichiers au dépôt principal.

### Résolution
Le dépôt Git imbriqué a été retiré afin de permettre au dépôt principal de gérer l'ensemble du projet.

### Résultat
Le dépôt Mini Reserv a été publié sur GitHub et le premier commit a été envoyé avec succès.

---

## Suite du projet

Les prochaines évolutions et les nouvelles notions étudiées seront ajoutées progressivement à ce journal.

