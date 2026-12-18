# Dépendances et chaîne d'approvisionnement

La **chaîne d'approvisionnement logicielle** regroupe tout ce qui entre
dans l'application sans être écrit par le projet : bibliothèques, outils de
build, actions GitHub. Une seule pièce compromise suffit à compromettre
l'ensemble.

## Bibliothèques

- **CHA-001** Chaque nouvelle dépendance DOIT être justifiée dans la PR qui
  l'ajoute. Moins il y a de dépendances, moins il y a de risques.
- **CHA-002** Le fichier de verrouillage (`package-lock.json` ou
  équivalent) DOIT être versionné : il fige les versions exactes.
- **CHA-003** L'installation en CI DOIT utiliser le fichier de
  verrouillage (`npm ci`).
- **CHA-004** Les scripts d'installation des paquets DEVRAIENT être
  désactivés (`ignore-scripts=true` dans `.npmrc`) sauf besoin justifié.
- **CHA-005** Seul le registre public officiel PEUT être utilisé.

## Mises à jour

- **CHA-010** Dependabot DOIT être configuré pour les dépendances et pour
  les actions GitHub ([GH-021](3_reglages_github.md#dépôt--advanced-security)).
- **CHA-011** La CI DOIT bloquer une PR qui ajoute une dépendance
  vulnérable connue (*dependency review*).

## Actions GitHub

- **CHA-020** Chaque action DOIT être épinglée par son SHA complet, avec la
  version en commentaire ([GH-031](3_reglages_github.md#dépôt--actions--general)).
- **CHA-021** Chaque workflow DOIT déclarer `permissions:` au plus juste.
- **CHA-022** Chaque action tierce autorisée DOIT être listée dans
  [GH-030](3_reglages_github.md#dépôt--actions--general).

## Évaluation

- **CHA-030** Le dépôt DEVRAIT être évalué par OpenSSF Scorecard, un outil
  qui note les bonnes pratiques de sécurité d'un projet open source. Le
  workflow `scorecard.yml` le lance chaque semaine ; les résultats sont
  dans l'onglet *Security > Code scanning*.
- **CHA-031** Les versions publiées DEVRAIENT viser le niveau 2 de SLSA
  (*Supply-chain Levels for Software Artifacts*) : build automatisé et
  attestation de provenance.

## Références

- [OpenSSF Scorecard](https://scorecard.dev/)
- [SLSA](https://slsa.dev/)
