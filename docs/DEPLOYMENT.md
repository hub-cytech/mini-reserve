# Déploiement de RECLA

Cette checklist décrit une mise en production sur un serveur avec Node.js,
MySQL et HTTPS. Les valeurs ci-dessous sont des exemples à remplacer localement.

## 1. Prérequis

- [ ] Node.js 22 et npm sont disponibles sur le serveur.
- [ ] MySQL 8.4 est accessible et une sauvegarde de la base est faite.
- [ ] Un certificat HTTPS est configuré.
- [ ] Un reverse proxy redirige `/api` et `/uploads` vers le backend sur le port `3000`.
- [ ] Le dossier `backend/uploads` est persistant, accessible en écriture et sauvegardé.

## 2. Configuration du backend

Créer `backend/.env` sur le serveur, sans jamais le committer :

```env
NODE_ENV=production
AUTH_SECRET=une_cle_aleatoire_longue_et_secrete
DB_HOST=localhost
DB_USER=utilisateur_mysql
DB_PASSWORD=mot_de_passe_mysql
DB_NAME=mini_reserv
FRONTEND_URL=https://votre-domaine.example
```

- [ ] `AUTH_SECRET` est long, aléatoire et unique.
- [ ] `FRONTEND_URL` correspond exactement à l’URL HTTPS du frontend.
- [ ] Les permissions du fichier `.env` sont limitées à son propriétaire (`600`).
- [ ] Si le rate limiting se trouve derrière un proxy de confiance, configurer
  `trust proxy` uniquement pour ce proxy connu.

## 3. Base de données

### Nouvelle base

- [ ] Exécuter une seule fois `backend/schema.sql`.
- [ ] Vérifier que les tables `chambres`, `users`, `clients`, `reservations`,
  `payments`, `personnel` et `restaurant_items` existent.

### Base existante

- [ ] Faire une sauvegarde SQL avant toute modification.
- [ ] Appliquer dans l’ordre `002_images.sql`, `003_payments_security.sql`
  et `004_auth_security.sql`, uniquement si elles ne sont pas déjà appliquées.
- [ ] Ne pas exécuter `schema.sql` sur une base existante déjà migrée.
- [ ] Vérifier la présence de `users.token_version`, `payments.est_simulation`
  et de l’index unique `uq_payments_reservation`.

## 4. Backend

```bash
cd backend
npm ci
npm start
```

- [ ] Le serveur écoute sur le port `3000` avec `NODE_ENV=production`.
- [ ] Les cookies de session ont bien l’attribut `Secure` en HTTPS.
- [ ] Les images uploadées restent accessibles après un redémarrage.

## 5. Frontend

```bash
cd frontend
npm ci
npm run build
```

- [ ] Servir `frontend/dist` en HTTPS.
- [ ] Configurer le reverse proxy pour `/api` et `/uploads` vers le backend.
- [ ] Préférer l’URL same-origin `/api` pour les cookies de session.
- [ ] Si une API séparée est utilisée, définir `VITE_API_URL` avec une URL HTTPS
  et adapter la configuration CORS/cookies en conséquence.

## 6. Tests avant mise en ligne

- [ ] `npm run lint` et `npm run build` réussissent dans `frontend`.
- [ ] Les fichiers JavaScript backend passent `node --check`.
- [ ] Connexion, déconnexion et expiration de session fonctionnent.
- [ ] Un client ne voit que ses réservations et paiements.
- [ ] Les routes admin retournent `403` pour un client.
- [ ] Deux réservations simultanées ne créent pas de chevauchement.
- [ ] Une deuxième simulation de paiement est refusée.
- [ ] Un upload non-image est refusé et une image valide est affichée.
- [ ] Les erreurs SQL ne révèlent pas de détails internes.

## 7. Derniers contrôles

- [ ] Aucun `.env`, mot de passe ou secret n’est présent dans Git.
- [ ] HTTPS, HSTS, `nosniff` et la protection contre l’embedding sont actifs.
- [ ] Les logs ne contiennent ni query string sensible ni secret.
- [ ] Les limites restantes sont documentées : vérification email à l’inscription
  et décodage complet des images avec une bibliothèque dédiée si souhaité.
- [ ] Créer un tag de release seulement après validation en production.

## 8. Retour arrière

- [ ] Conserver le commit ou tag de la version précédente.
- [ ] Conserver la sauvegarde SQL et les fichiers uploadés.
- [ ] En cas de problème, restaurer la version applicative précédente et la
  sauvegarde de base selon la procédure de l’hébergeur.
- [ ] Ne pas utiliser de force push ni de réécriture d’historique sans accord.
