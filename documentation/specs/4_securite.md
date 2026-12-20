# Sécurité applicative

Ce fichier fixe les exigences de sécurité du code. Il s'appuie sur
l'**OWASP ASVS** (*Application Security Verification Standard*), un
référentiel qui liste ce qu'une application doit vérifier pour être sûre.

## Niveau visé

- **SEC-001** Toute application issue de ce modèle DOIT viser au minimum le
  **niveau 1** de l'ASVS 5.0, et le **niveau 2** si elle traite des
  données personnelles.
- **SEC-002** Une exigence ASVS non applicable DEVRAIT être signalée comme
  telle dans la spec du projet, avec la raison.

## Entrées et sorties

- **SEC-010** Toute donnée reçue (corps de requête, paramètres, en-têtes)
  DOIT être validée par un schéma explicite avant usage. Ce qui n'est pas
  prévu par le schéma est rejeté.
- **SEC-011** Les requêtes en base de données DOIVENT être paramétrées.
  Construire une requête SQL par concaténation de texte est interdit.
- **SEC-012** Tout contenu affiché dans une page DOIT être échappé selon
  son contexte (HTML, attribut, URL, JavaScript).

## Authentification et sessions

- **SEC-020** Les mots de passe, s'il y en a, DOIVENT être hachés avec un
  algorithme dédié (Argon2id, scrypt ou PBKDF2), jamais chiffrés ni stockés
  en clair.
- **SEC-021** Les cookies de session DOIVENT porter les attributs `Secure`,
  `HttpOnly` et `SameSite=Lax` ou `Strict`.
- **SEC-022** Les jetons DOIVENT être générés par le générateur
  cryptographique du langage (par exemple `crypto.getRandomValues` en
  JavaScript, le module `secrets` en Python), jamais par un générateur
  aléatoire ordinaire.

## En-têtes HTTP

- **SEC-030** Chaque réponse DOIT envoyer une politique de sécurité du
  contenu (`Content-Security-Policy`) restrictive.
- **SEC-031** Chaque réponse DOIT envoyer `Strict-Transport-Security`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy` et
  `Permissions-Policy`.
- **SEC-032** Le partage entre origines (CORS) DOIT lister explicitement
  les origines autorisées. Le joker `*` est interdit sur une route
  authentifiée.

## Erreurs et journaux

- **SEC-040** Les erreurs internes DOIVENT être journalisées côté serveur
  et renvoyer un message générique à l'utilisateur
  (voir [CONF-051 et CONF-052](2_confidentialite.md#application-et-exécution)).

## Secrets

- **SEC-050** Les secrets DOIVENT être fournis par l'environnement
  d'exécution (secrets de l'hébergeur, secrets GitHub), jamais par le code
  (voir [CONF-010](2_confidentialite.md#secrets-et-identifiants-techniques)).

## Contrôles

- Analyse statique CodeQL dans la CI ([GH-023](3_reglages_github.md#dépôt--advanced-security)).
- Tests automatisés des en-têtes HTTP sur l'application déployée.

## Références

- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
