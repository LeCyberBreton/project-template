# Commits

Ce fichier décrit comment écrire, signer et vérifier les commits.
Un **commit** est un enregistrement d'une modification dans l'historique
Git.

## Identité

- **COM-001** L'identité Git DOIT être configurée ainsi dans chaque clone :

  ```sh
  git config user.name "LeCyberBreton"
  git config user.email "<id>+LeCyberBreton@users.noreply.github.com"
  ```

  L'adresse exacte, avec son numéro `<id>`, est affichée dans
  *Settings > Emails* sur GitHub.
- **COM-002** Les règles d'identité et de contenu des commits sont celles
  de [CONF-001 à CONF-004](2_confidentialite.md#identité-et-historique-git).

## Signature

Signer un commit prouve qu'il vient bien de son auteur. GitHub affiche
alors le badge **Verified**.

- **COM-010** Les commits créés sur le poste DEVRAIENT être signés avec une
  clé SSH. Si aucune clé n'existe, la créer avec le pseudonyme comme
  commentaire (par défaut, le commentaire contient le nom du poste) :

  ```sh
  ssh-keygen -t ed25519 -C "LeCyberBreton"
  ```

  Puis configurer Git :

  ```sh
  git config gpg.format ssh
  git config user.signingkey ~/.ssh/id_ed25519.pub
  git config commit.gpgsign true
  ```

  La clé publique est ensuite ajoutée sur GitHub comme **Signing key**
  ([GH-003](3_reglages_github.md#compte-settings-du-profil)).
- **COM-011** La branche `main` NE DOIT contenir que des commits signés.
  C'est garanti par la fusion obligatoire en *Squash and merge* : GitHub
  crée et signe alors le seul commit qui arrive sur `main`
  ([GH-042 et GH-043](3_reglages_github.md#dépôt--rules--rulesets)). Les
  commits des branches de travail PEUVENT ne pas être signés.

## Format des messages

- **COM-020** Les messages DOIVENT être en anglais et suivre
  [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/) :
  `type: description courte`.
- **COM-021** Types autorisés : `feat`, `fix`, `docs`, `chore`, `refactor`,
  `test`, `ci`, `build`, `perf`, `security`.
- **COM-022** La première ligne NE DOIT PAS dépasser 72 caractères.
- **COM-023** Un commit DEVRAIT traiter un seul sujet.

## Date

- **COM-030** Pour les commits faits en ligne de commande, définir le fuseau
  UTC ([CONF-003](2_confidentialite.md#identité-et-historique-git)) :

  ```sh
  export TZ=UTC
  ```

## Contrôles

Voir [les contrôles](11_controles.md) : hooks locaux `pre-commit` et
`commit-msg`, puis vérification de chaque commit de la pull request en CI.
