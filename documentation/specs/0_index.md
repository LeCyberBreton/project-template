# Index des spécifications

Point d'entrée unique de la documentation. Toute nouvelle spec doit être
ajoutée ici (voir [les règles de rédaction](1_introduction.md)).

## Spécifications en vigueur

| Fichier | Sujet | Préfixe des exigences |
| --- | --- | --- |
| [1_introduction.md](1_introduction.md) | Règles de création et de maintien des specs | `DOC` |
| [2_confidentialite.md](2_confidentialite.md) | Critères de confidentialité et données de test | `CONF` |
| [3_reglages_github.md](3_reglages_github.md) | Réglages du compte et du dépôt GitHub | `GH` |

## Spécifications prévues

Ces sujets seront traités dans des fichiers dédiés, ajoutés au tableau
ci-dessus lors de leur création :

- sécurité applicative (référentiel OWASP ASVS) ;
- protection des données personnelles (RGPD) ;
- commits et signature ;
- pull requests et revue ;
- déploiement (Cloudflare Workers, offre gratuite) ;
- dépendances et chaîne d'approvisionnement logicielle ;
- usage des agents d'IA.

## Contrôles automatisés

Les vérifications associées aux exigences se trouveront dans `test/privacy`.
