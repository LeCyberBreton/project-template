# project-template

Modèle de dépôt pour démarrer des applications sur une base standardisée,
conçue selon les bonnes pratiques de cybersécurité, de confidentialité et de
protection des données personnelles.

## Utilisation

1. Cliquer sur **Use this template** pour créer un nouveau dépôt.
2. Lire [la documentation des spécifications](documentation/specs/0_index.md).
3. Appliquer [les réglages GitHub recommandés](documentation/specs/3_reglages_github.md).

## Principes

- **Confidentialité d'abord** : aucune donnée personnelle, aucun secret,
  aucune trace du poste de travail dans le dépôt
  ([critères](documentation/specs/2_confidentialite.md)).
- **Spécifications comme source de vérité** : chaque règle est écrite une
  seule fois dans `documentation/specs` et vérifiée automatiquement
  dans `test/privacy`.
- **Gratuité** : uniquement des services utilisables dans leur offre gratuite.

## Contribuer et signaler une faille

- [Guide de contribution](CONTRIBUTING.md)
- [Politique de sécurité](SECURITY.md)

## Licence

[GNU Affero General Public License v3.0](LICENSE).
