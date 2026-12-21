# Déploiement

Ce fichier fixe les règles de mise en ligne et d'exploitation, quel que soit l'hébergeur.
Les détails propres à une technologie sont dans les
[profils](../profils/0_index.md).

## Gratuité

- **DEP-001** Seuls les services utilisables dans leur **offre gratuite**
  PEUVENT être utilisés, sauf décision contraire écrite du projet.
- **DEP-002** Aucun moyen de paiement NE DEVRAIT être nécessaire au
  fonctionnement du projet.

## Configuration

- **DEP-010** Les fichiers de configuration versionnés NE DOIVENT contenir
  aucun identifiant de compte. Il est fourni par une variable
  d'environnement ([CONF-012](2_confidentialite.md#secrets-et-identifiants-techniques)).
- **DEP-011** Les secrets de l'application DOIVENT être enregistrés dans le
  gestionnaire de secrets de l'hébergeur, jamais dans un fichier versionné.
- **DEP-012** Les secrets locaux de développement vont dans un fichier
  ignoré par Git (`.env` ou équivalent). Une copie `.example` avec des
  valeurs fictives PEUT être versionnée.

## Déploiement automatique

- **DEP-020** Le déploiement DEVRAIT se faire depuis GitHub Actions, sur la
  branche `main` uniquement, dans l'environnement `production`
  ([GH-050 à GH-052](3_reglages_github.md#dépôt--environments-et-secrets)).
- **DEP-021** Le jeton d'API de l'hébergeur DOIT être limité aux seules
  permissions nécessaires au déploiement, sur le seul compte concerné.
- **DEP-022** Les journaux de déploiement NE DOIVENT afficher aucun
  secret ni identifiant de compte
  ([CONF-032](2_confidentialite.md#périmètre)).
- **DEP-023** Quand l'hébergeur le permet, le déploiement DEVRAIT
  s'authentifier par **OIDC** (*OpenID Connect*) : GitHub fournit au
  workflow un jeton valable quelques minutes, que l'hébergeur accepte pour
  ce seul dépôt et cet environnement. Aucun secret de longue durée n'est
  alors stocké. Sinon, DEP-021 s'applique.

## Production

- **DEP-030** Les fichiers de débogage (sourcemaps, symboles) NE DOIVENT
  PAS être publiés
  ([CONF-024](2_confidentialite.md#traces-du-poste-de-travail)).
- **DEP-031** Chaque déploiement DOIT être traçable jusqu'au commit de
  `main` qui l'a produit.
- **DEP-032** Un artefact (image, paquet) DOIT être construit une seule
  fois, puis promu tel quel d'un environnement à l'autre : ce qui part en
  production est exactement ce qui a été testé.

## Retour arrière

Un **retour arrière** (*rollback*) remet en production la version
précédente après un déploiement raté.

- **DEP-040** Les artefacts DOIVENT être identifiés par le commit qui les a
  produits (DEP-031), jamais seulement par une étiquette mobile comme
  `latest` : la version précédente reste ainsi disponible.
- **DEP-041** La spec du projet DOIT donner la commande exacte du retour
  arrière, essayée une fois hors production avant la première mise en
  ligne.

## Migrations de base de données

Une **migration** fait évoluer le schéma de la base. Pendant un
déploiement, l'ancienne et la nouvelle version du code tournent en même
temps sur la même base.

- **DEP-050** Une migration DOIT rester compatible avec la version
  précédente du code, pour que le retour arrière (DEP-041) fonctionne.
- **DEP-051** Un changement incompatible (renommer, supprimer, rendre
  obligatoire) se fait en plusieurs déploiements : ajouter le nouveau champ
  (*expand*), écrire dans les deux, basculer la lecture, puis supprimer
  l'ancien dans un déploiement ultérieur (*contract*).
- **DEP-052** Une migration DEVRAIT être essayée d'abord sur une copie
  sans donnée personnelle réelle
  ([CONF-040 à CONF-046](2_confidentialite.md#données-de-test-et-exemples)).

## Sauvegardes

- **DEP-060** Une base dont les données ne se reconstruisent pas DOIT être
  sauvegardée automatiquement. La spec du projet fixe la fréquence et la
  durée de conservation.
- **DEP-061** Une sauvegarde DOIT avoir été restaurée avec succès dans un
  environnement jetable avant la première mise en production, puis à
  intervalle régulier : une sauvegarde jamais restaurée n'est pas une
  sauvegarde.
- **DEP-062** Une sauvegarde contient les mêmes données personnelles que la
  base : elle est chiffrée, d'accès restreint, et purgée à sa rotation
  ([DRO-024](19_droits_et_information.md#répondre-aux-demandes)).
- **DEP-063** Une copie DEVRAIT être conservée chez un autre fournisseur que
  la base, dans la limite de l'offre gratuite (DEP-001).

## Surveillance

- **DEP-070** L'application DEVRAIT exposer un point de santé (par exemple
  `/health`) accessible sans authentification, qui répond seulement « ok »
  ou « erreur », sans version, configuration ni état des dépendances.
- **DEP-071** Chaque déploiement DEVRAIT interroger ce point de santé et
  signaler l'échec, afin de déclencher le retour arrière (DEP-041).
- **DEP-072** Les alertes d'erreurs et d'indisponibilité suivent
  [JOU-030 et JOU-031](17_journalisation.md#supervision). Un service externe
  de suivi d'erreurs est un service tiers : il respecte DEP-001, ne reçoit
  aucune donnée personnelle
  ([CONF-051](2_confidentialite.md#application-et-exécution)) et figure au
  registre s'il en reçoit malgré tout
  ([RGPD-041](5_donnees_personnelles.md#sécurité-et-transferts)).
