# Changelog

Ce fichier retrace les principales évolutions du projet Mini Reserv.

Les modifications sont regroupées par fonctionnalités et par étapes de développement.

## [En développement]

### Initialisation du projet
- Création du dépôt GitHub `mini-reserv`.
- Mise en place de l'environnement Node.js.
- Installation et configuration d'Express.
- Création du serveur backend.
- Mise en place de la connexion à la base de données MySQL.
- Création du fichier `.gitignore`.

### Gestion des chambres
- Ajout de la route permettant d'afficher les chambres.
- Ajout de la route permettant d'enregistrer une chambre.
- Ajout de la route permettant de modifier une chambre.
- Ajout de la route permettant de supprimer une chambre.

### Gestion des réservations
- Création de la table `reservations`.
- Mise en place de la relation entre les réservations et les chambres à l'aide d'une clé étrangère.
- Utilisation de `INNER JOIN` pour récupérer les informations associées aux chambres.
- Ajout des routes CRUD pour les réservations.
- Mise en place de la validation des dates.
- Vérification de l'existence des chambres.
- Vérification des conflits de réservation et de la disponibilité des chambres.