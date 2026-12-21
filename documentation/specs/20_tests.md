# Tests

Ce fichier fixe les règles de test des projets issus du modèle. Un **test
automatisé** est un programme qui vérifie qu'un comportement attendu est
respecté. C'est le premier capteur du travail d'un agent d'IA
([IA-022](10_agents_ia.md#production-de-contenu)) : un agent ne vaut que ce
que valent les tests qui le contrôlent. Le modèle n'a pas de code
applicatif : ces règles s'appliquent au projet dérivé.

## Niveaux

- **TST-001** Les tests DEVRAIENT suivre cette répartition :
  - beaucoup de tests **unitaires**, qui vérifient une fonction de logique
    pure, sans réseau ni disque ;
  - des tests d'**intégration** pour le reste : l'application avec sa vraie
    base de données, de la requête à la réponse ;
  - peu de tests **de bout en bout**, qui pilotent un vrai navigateur, pour
    les parcours critiques seulement.
- **TST-002** Un test d'intégration DEVRAIT utiliser une vraie base de
  données jetable plutôt qu'un simulacre. Les simulacres (*mocks*) sont
  réservés à ce qui sort du système : paiement, courriel, service d'IA.
- **TST-003** La boucle locale (`npm run check` et les commandes de test
  de [AGENTS.md](../../AGENTS.md)) DEVRAIT durer moins d'une minute. Les
  tests lents sont marqués et ne tournent qu'en CI.

## Isolation et données

- **TST-010** Un test NE DOIT JAMAIS lire ni écrire dans la base ou un
  service de développement ou de production. La configuration de test DOIT
  refuser de démarrer si l'adresse de la base ne désigne pas une base de
  test.
- **TST-011** Les données d'un test sont fictives
  ([CONF-040 à CONF-046](2_confidentialite.md#données-de-test-et-exemples)).
- **TST-012** Un test DOIT être indépendant des autres, de leur ordre et de
  l'heure : aucun état partagé, horloge et hasard injectés ou figés (graine
  fixe).
- **TST-013** Un test NE DOIT PAS appeler un service externe réel : le
  réseau est simulé, ou remplacé par un serveur local.

## Non-régression

- **TST-020** Une correction de bogue DEVRAIT commencer par un test qui
  reproduit le bogue et échoue avant la correction. Ce test reste ensuite
  dans la suite.
- **TST-021** Les critères d'acceptation d'une fonctionnalité se traduisent
  en tests ([FON-004 et FON-007](13_specifier_une_fonctionnalite.md#exigences)).
  Les règles d'accès ont les leurs
  ([SEC-063](4_securite.md#contrôle-daccès)).
- **TST-022** Un agent écrit les tests d'après la spec, pas d'après son
  propre code : un test qui décrit le code tel qu'il a été écrit ne détecte
  pas un besoin mal compris.

## Fiabilité

- **TST-030** Un test **instable** (qui échoue parfois sans changement de
  code) DOIT être corrigé, ou mis en quarantaine avec une issue et une
  échéance. Une relance automatique jusqu'au succès est interdite : elle
  masque la cause et apprend à ignorer le rouge.
- **TST-031** Un test NE DOIT PAS être supprimé, ignoré ou affaibli pour
  obtenir un résultat vert
  ([IA-024](10_agents_ia.md#production-de-contenu)). Le relecteur vérifie
  ce point ([PR-023](7_pull_requests.md#avant-la-fusion)).

## Couverture

- **TST-040** Le projet DEVRAIT fixer un seuil minimal de couverture,
  vérifié en CI. Au départ, c'est la valeur mesurée, arrondie à l'entier
  inférieur : le seuil empêche la baisse, il ne prouve pas la qualité.
  La **couverture** est la part du code que les tests exécutent.
- **TST-041** Le code critique (droits d'accès, argent, données
  personnelles) est relu ligne à ligne pour ses tests, quel que soit le
  taux global.

## CI

- **TST-050** La CI DOIT lancer les mêmes commandes de test que le poste
  ([CTL-007](11_controles.md#exigences)). Ce contrôle est ajouté aux
  contrôles obligatoires du ruleset
  ([GH-044](3_reglages_github.md#dépôt--rules--rulesets)) et à
  [la liste des contrôles](11_controles.md#ci), sans filtre `paths`
  ([CTL-009](11_controles.md#exigences)).

## Contrôles

Le modèle ne contient pas de code applicatif, donc aucun contrôle
automatique de ces règles. Chaque projet les vérifie par sa CI (TST-050) et
par la relecture ([PR-023](7_pull_requests.md#avant-la-fusion)).
