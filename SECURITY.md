# Politique de sécurité

## Signaler une vulnérabilité

Ne publiez **pas** de vulnérabilité dans une issue publique.

Utilisez le signalement privé de GitHub : onglet **Security**, puis
**Report a vulnerability**, ou directement
[ce formulaire](https://github.com/LeCyberBreton/project-template/security/advisories/new).
Seul le mainteneur du dépôt voit le rapport.

Merci d'indiquer :

- la partie concernée (fichier, route, configuration) ;
- les étapes pour reproduire le problème ;
- l'impact estimé.

N'incluez aucune donnée personnelle réelle dans le rapport. Utilisez les
valeurs fictives décrites dans
[les critères de confidentialité](documentation/specs/2_confidentialite.md).

## Versions prises en charge

Seule la dernière version de la branche `main` reçoit des correctifs.

## Traitement

1. Accusé de réception du signalement.
2. Analyse et correctif dans un avis de sécurité privé.
3. Publication de l'avis une fois le correctif disponible.
