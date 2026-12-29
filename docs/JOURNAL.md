# Journal pédagogique

Ce journal retrace les différentes étapes
d'apprentissage du projet Mini Reserve.

## 1. Création du serveur backend

### Notions apprises
- Initialisation d'un projet Node.js.
- Installation des dépendances avec npm.
- Création d'un serveur avec Express.
- Utilisation du port 3000.

## 2. Connexion à MySQL

### Notions apprises
- Connexion à MySQL avec mysql2.
- Utilisation des requêtes SQL.
- Gestion des résultats et des erreurs.
- Utilisation des requêtes paramétrées.

## 3. Création de l'API REST

### Notions apprises
- GET : consulter les données.
- POST : ajouter des données.
- PUT : modifier des données.
- PATCH : modifier partiellement une ressource.
- DELETE : supprimer des données.
- Utilisation de Postman.

## 4. Gestion des chambres

### Notions apprises
- Création des opérations CRUD.
- Validation des données reçues.
- Gestion des numéros de chambre en double.
- Différence entre id et numéro de chambre.
- Gestion des codes de réponse HTTP.

## 5. Gestion des réservations

### Notions apprises
- Relations entre les tables.
- Utilisation des clés étrangères.
- Vérification des dates de réservation.
- Détection des conflits de réservation.
- Modification du statut d'une réservation.
- Vérification de la disponibilité lors
  de la réactivation d'une réservation.

## 6. Organisation du backend

### Notions apprises
- Séparation des routes et des contrôleurs.
- Organisation des fichiers du backend.
- Utilisation de dotenv.
- Configuration des variables d'environnement.
- Gestion des versions avec Git.

## 7. Les middlewares

### Notions apprises
- Comprendre le rôle d'un middleware.
- Comprendre les paramètres req, res et next.
- Créer un middleware logger.
- Journaliser les requêtes HTTP.
- Créer un middleware de maintenance.
- Comprendre le statut HTTP 503.
- Activer et désactiver un middleware.

## 8. Gestion centralisée des erreurs

### Notions apprises
- Comprendre le fonctionnement de next(error).
- Créer un middleware de gestion des erreurs.
- Comprendre l'ordre d'exécution des middlewares.
- Gérer les routes inexistantes avec le statut 404.
- Utiliser le statut 500 pour les erreurs internes.
- Masquer les détails techniques dans les réponses
  envoyées au client.
- Journaliser les erreurs dans le terminal.

### Difficultés rencontrées
- Comprendre la différence entre un middleware
  classique et un middleware de gestion des erreurs.
- Positionner correctement les middlewares.
- Distinguer les erreurs 4xx et 5xx.

### Résultats obtenus
- Gestion des routes inexistantes fonctionnelle.
- Gestion centralisée des erreurs fonctionnelle.
- Tests réalisés avec Postman.

## Difficultés rencontrées

- Comprendre les relations entre les tables.
- Distinguer l'identifiant et le numéro
  d'une chambre.
- Gérer les conflits de réservation.
- Vérifier les dates de manière cohérente.
- Organiser progressivement le code.

## Prochaines notions à étudier

- Finalisation de la documentation API.
- Architecture du frontend.
- Communication entre frontend et backend.
- Consommation d'une API REST.

## 9. Audit et correction de la sécurité

### Notions apprises
- Différence entre une connexion MySQL unique et un pool.
- Utilité des transactions et des verrous `FOR UPDATE`.
- Protection d’une session avec un cookie `HttpOnly`.
- Révocation d’une session et version de jeton.
- Différence entre paiement réel et paiement simulé.
- Limitation des tentatives de connexion.

### Difficultés rencontrées
- Éviter les chevauchements lorsque deux requêtes arrivent
  simultanément.
- Empêcher les paiements multiples sans bloquer la simulation
  pédagogique.
- Migrer l’authentification sans exposer de secret ni casser
  l’historique Git.

### Résultats obtenus
- Tests de concurrence : une réservation acceptée et l’autre
  refusée.
- Simulation de paiement unique et refus après annulation.
- Cookie de session valide, puis ancien cookie invalidé après
  déconnexion.
- Migrations `003_payments_security.sql` et
  `004_auth_security.sql` appliquées localement.

### Limites restantes
- Un workflow de vérification email reste à implémenter pour
  supprimer complètement l’énumération des emails à
  l’inscription.
- Un décodage complet des images avec une bibliothèque dédiée
  resterait un durcissement complémentaire.