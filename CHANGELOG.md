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
- Consultation des ressources par identifiant.
- Modification du statut des réservations avec PATCH.
- Validation des données des chambres.
- Validation des dates de réservation.
- Vérification de l'existence des chambres.
- Détection des conflits de réservation.
- Protection contre la suppression des chambres
  associées à des réservations.
- Tests des endpoints avec Postman.
- Création de la documentation du projet.

### Modifié

- Séparation des routes et des contrôleurs.
- Réorganisation de la structure du backend.
- Configuration de la connexion MySQL avec dotenv.
- Exclusion du fichier .env du dépôt Git.

### Corrigé

- Gestion des doublons de numéros de chambre.
- Gestion des dates de réservation invalides.
- Gestion des chevauchements de réservations.
- Vérification de la disponibilité lors de la
  réactivation d'une réservation annulée.
- Gestion des erreurs HTTP.