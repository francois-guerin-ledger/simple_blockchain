# Module D — Git et travail en équipe

## Objectif

Comprendre comment plusieurs développeurs collaborent sur un même projet grâce à
Git.

## Notions

- **Dépôt** : le dossier du projet suivi par Git. Ce projet en est un.
- **Commit** : un enregistrement de modifications, accompagné d'un message qui
  les décrit.
- **Branche** : une ligne de travail séparée, pour modifier le projet sans
  toucher à la version principale.
- **Pull request** : une demande d'intégration d'une branche dans la version
  principale, soumise à relecture.
- **Revue de code** : la relecture des modifications par d'autres développeurs
  avant intégration.

## Démarche

Quelques commandes utiles, à exécuter dans le dossier du projet :

```bash
git status                 # voir les fichiers modifiés
git log --oneline          # voir l'historique des commits
git checkout -b ma-branche # créer une branche et s'y placer
git add <fichier>          # préparer un fichier pour le commit
git commit -m "message"    # enregistrer les modifications
```

Exercice type, en lien avec le projet :

1. Créer une branche dédiée à une modification (par exemple l'implémentation
   d'un module).
2. Modifier le code, puis enregistrer le travail avec un commit au message
   clair.
3. Consulter l'historique avec `git log` pour vérifier que le commit apparaît.

Si un dépôt distant (GitHub, GitLab) est configuré, la branche peut être poussée
puis soumise en pull request afin d'illustrer la revue de code.

## À retenir

Le code est enregistré par commits, relu, puis partagé avant d'être intégré au
projet. Git permet de travailler à plusieurs sans se gêner.

## Vérification

1. Quelle est la différence entre `git add` et `git commit` ?
2. À quoi sert une branche ?
3. Que se passe-t-il lors d'une revue de code ?
