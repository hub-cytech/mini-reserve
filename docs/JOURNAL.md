# Journal pédagogique

Ce journal retrace les différentes étapes
d'apprentissage du projet RECLA, aussi appelé Mini Reserve.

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

## 10. Frontend fullstack et authentification

### Notions apprises
- Structurer une application React avec des pages, layouts et services.
- Centraliser les appels HTTP avec `fetch` et `credentials: 'include'`.
- Utiliser les contexts pour l'authentification et le thème.
- Protéger les routes frontend selon les rôles.
- Garder le backend comme autorité pour les validations et autorisations.

### Difficultés rencontrées
- Conserver une organisation compatible avec Fast Refresh.
- Éviter de stocker le jeton de session dans le `localStorage`.
- Ne pas confondre une protection visuelle React avec une sécurité backend.

### Résultats obtenus
- Pages publiques, administration et espace client présents.
- Inscription, connexion, déconnexion et profil reliés à l'API.
- Services frontend centralisés pour les chambres, réservations,
  clients, personnel, restaurant, paiements et images.

## 11. Design system et thèmes

### Notions apprises
- Utilisation de Tailwind CSS et daisyUI avec des couleurs sémantiques.
- Définition d'une palette claire personnalisée avec des variables CSS.
- Adaptation du mode sombre avec une variante `dark`.
- Utilisation de `backdrop-filter` et de box-shadows douces.

### Difficultés rencontrées
- Safari nécessite une attention particulière pour le flou d'une navbar
  sticky ; `transform-gpu` a permis de corriger le rendu.
- Certains fonds daisyUI restent opaques sans `color-mix`, ce qui masque
  l'effet du flou.
- Éviter de réintroduire du CSS classique lorsque Tailwind suffit.

### Résultats obtenus
- Sélecteur de thème Clair, Sombre et Système avec une icône unique.
- Préférence sauvegardée dans `localStorage` sous `recla-theme`.
- Palette claire harmonisée, ombres adoucies et sections délimitées.
- Suppression des bordures bleues au survol hors navbar.

## 12. Git, GitHub et préparation du déploiement

### Notions apprises
- Travaille sur une branche de fonctionnalité avant de fusionner dans `main`.
- Une fusion fast-forward ne crée pas de commit de merge supplémentaire.
- Conserver les tags et utiliser `git revert` pour annuler un commit sans
  réécrire l'historique.
- Ne jamais committer `.env`, les mots de passe ou les secrets.

### Résultats obtenus
- Commit `783f757` poussé sur `feat/design-accueil`.
- Fusion fast-forward dans `main`, puis push de `origin/main`.
- Checklist de déploiement disponible dans `docs/DEPLOYMENT.md`.
- Aucun déploiement en production n'a encore été effectué.

### Prochaines étapes
- Ajouter la vérification de l'adresse email à l'inscription.
- Ajouter des tests automatisés backend.
- Remplacer les contenus de démonstration par les informations réelles.
- Valider la checklist de déploiement avant la mise en production.