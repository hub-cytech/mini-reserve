# Changelog

Toutes les modifications importantes du projet sont
documentées dans ce fichier.

## [Non publié] - 2026-12-30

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

- Interface frontend React, TypeScript et Vite avec pages publiques,
  administration et espace client.
- Inscription, connexion, déconnexion et protection des routes par rôle.
- Thèmes clair, sombre et système avec préférence sauvegardée.
- Pages de gestion des clients, du personnel et du restaurant.
- Images optimisées et services frontend centralisés.

### Modifié

- Séparation des routes et des contrôleurs.
- Réorganisation de la structure du backend.
- Configuration de la connexion MySQL avec dotenv.
- Exclusion du fichier .env du dépôt Git.
- Intégration des middlewares dans app.js.
- Amélioration de la gestion des erreurs internes.

- Harmonisation de la palette claire avec Tailwind et daisyUI.
- Refonte de la page d'accueil et de ses sections.
- Navbar sticky avec flou au scroll et adaptation Safari.
- Ombres plus douces et délimitation visuelle des sections.
- Sélecteur de thème icône unique et circulaire.

### Corrigé

- Gestion des doublons de numéros de chambre.
- Gestion des dates de réservation invalides.
- Gestion des chevauchements de réservations.
- Vérification de la disponibilité lors de la
  réactivation d'une réservation annulée.
- Gestion des erreurs HTTP.
- Masquage des détails techniques des erreurs internes
  dans les réponses HTTP 500.

- Correction des classes Tailwind obsolètes dans la page d'accueil.
- Correction du flou de la navbar dans Safari.
- Suppression des bordures bleues au survol hors navbar.
- Réduction et adoucissement des ombres des plats au survol.

### Sécurité

- Remplacement de la connexion MySQL unique par un pool
  et utilisation de transactions sur connexions dédiées.
- Verrous MySQL pour empêcher les chevauchements de
  réservations sous concurrence.
- Sessions avec cookie `HttpOnly`, version de session et
  révocation à la déconnexion.
- Suppression du jeton du `localStorage` et du JSON de
  connexion ou d’inscription.
- Limitation des tentatives de connexion et d’inscription.
- Simulation de paiement distinguée des paiements réels,
  avec unicité par réservation et contrôle du statut.
- Validation des signatures des images et restriction des
  URLs d’images aux ressources locales.
- Messages d’erreur SQL génériques et logs sans query string.
- Ajout des migrations `003_payments_security.sql` et
  `004_auth_security.sql`.
- Vérification des rôles `admin` et `client` sur les routes sensibles.