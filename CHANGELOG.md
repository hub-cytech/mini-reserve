# Changelog

Toutes les modifications importantes du projet sont
documentées dans ce fichier.

## [Non publié]

### Ajouté

- Création du serveur avec Node.js et Express.js.
- Connexion à la base de données MySQL.
- Création des routes de gestion des chambres.
- Création des routes de gestion des réservations.
- Implémentation des opérations CRUD.
- Modification du statut des réservations avec PATCH.
- Validation des données des chambres.
- Validation des dates de réservation.
- Vérification de l'existence des chambres.
- Détection des conflits de réservation.
- Protection contre la suppression des chambres
  associées à des réservations.
- Tests des endpoints avec Postman.
- Création de la documentation du projet.
- Création du middleware logger.
- Création du middleware de maintenance.
- Création du middleware de gestion des erreurs.
- Gestion des routes inexistantes avec le statut 404.
- Gestion centralisée des erreurs HTTP.

### Modifié

- Séparation des routes et des contrôleurs.
- Réorganisation de la structure du backend.
- Configuration de la connexion MySQL avec dotenv.
- Exclusion du fichier .env du dépôt Git.
- Intégration des middlewares dans app.js.
- Amélioration de la gestion des erreurs internes.

### Corrigé

- Gestion des doublons de numéros de chambre.
- Gestion des dates de réservation invalides.
- Gestion des chevauchements de réservations.
- Vérification de la disponibilité lors de la
  réactivation d'une réservation annulée.
- Gestion des erreurs HTTP.
- Masquage des détails techniques des erreurs internes
  dans les réponses HTTP 500.