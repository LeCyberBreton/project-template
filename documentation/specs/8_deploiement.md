# Déploiement

Ce fichier décrit comment l'application est mise en ligne sur
**Cloudflare Workers**, un service qui exécute du code sur les serveurs de
Cloudflare, sans serveur à gérer soi-même.

## Gratuité

- **DEP-001** Seuls les services utilisables dans leur **offre gratuite**
  PEUVENT être utilisés. Les limites à jour sont sur
  [la page de tarifs de Workers](https://developers.cloudflare.com/workers/platform/pricing/).
- **DEP-002** Aucun moyen de paiement NE DOIT être nécessaire au
  fonctionnement du projet.

## Configuration

- **DEP-010** Le fichier de configuration `wrangler.toml` NE DOIT PAS
  contenir `account_id`. L'identifiant de compte est fourni par la
  variable d'environnement `CLOUDFLARE_ACCOUNT_ID`
  ([CONF-012](2_confidentialite.md#secrets-et-identifiants-techniques)).
- **DEP-011** Les secrets de l'application DOIVENT être créés avec
  `wrangler secret put`, jamais écrits dans `wrangler.toml`.
- **DEP-012** Les secrets locaux de développement vont dans `.dev.vars`,
  ignoré par Git. Un `.dev.vars.example` avec des valeurs fictives PEUT
  être versionné.

## Déploiement automatique

- **DEP-020** Le déploiement DOIT se faire depuis GitHub Actions, sur la
  branche `main` uniquement, dans l'environnement `production`
  ([GH-050 à GH-052](3_reglages_github.md#dépôt--environments-et-secrets)).
- **DEP-021** Le jeton d'API Cloudflare DOIT être limité à la permission
  *Workers Scripts: Edit* sur le seul compte concerné.
- **DEP-022** Les journaux de déploiement NE DOIVENT afficher aucun
  secret ni identifiant de compte. Seule l'adresse `workers.dev` avec le
  pseudonyme PEUT apparaître
  ([CONF-032](2_confidentialite.md#périmètre)).

## Production

- **DEP-030** Les sourcemaps NE DOIVENT PAS être publiées
  ([CONF-024](2_confidentialite.md#traces-du-poste-de-travail)).
- **DEP-031** Chaque déploiement DOIT être traçable jusqu'au commit de
  `main` qui l'a produit.
