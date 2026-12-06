# OctoMaths

Les maths du lycée, à huit bras : cours, exercices corrigés générés à l'infini, annales du bac, forum et fiches, de la Seconde à la Terminale.

Site statique (HTML + JavaScript, aucune compilation). Les comptes Google, le forum, la progression et le panel admin passent par **Firebase** (Authentication + Firestore). Sans Firebase configuré, le site fonctionne quand même : cours, exercices et annales restent accessibles, seuls les comptes et le forum sont désactivés.

## Mise en ligne

### 1. Firebase (comptes Google et base de données)

1. Va sur <https://console.firebase.google.com> et crée un projet (par exemple `octomaths`). Google Analytics n'est pas nécessaire.
2. **Authentication** → Commencer → onglet *Sign-in method* → active **Google**.
3. **Firestore Database** → Créer une base de données → mode **production**, région `europe-west`.
4. Firestore → onglet **Règles** : colle le contenu de [`firestore.rules`](firestore.rules) en remplaçant `ADMIN_EMAIL` par ton adresse Google, puis **Publier**.
5. Paramètres du projet (roue dentée) → *Vos applications* → icône **Web** `</>` → enregistre une app → copie l'objet `firebaseConfig` dans [`config.js`](config.js), et remplace `ADMIN_EMAIL` par la même adresse.
6. Authentication → *Settings* → **Domaines autorisés** → ajoute le domaine du site (par exemple `ton-pseudo.github.io`).

### 2. Hébergement : GitHub Pages (automatique)

Le dépôt contient déjà le workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

1. Sur GitHub : *Settings* → *Pages* → *Source* : **GitHub Actions**.
2. Chaque `git push` sur `main` publie le site à l'adresse `https://ton-pseudo.github.io/octomaths/`.

### Ou : Firebase Hosting

```bash
npm install -g firebase-tools
```

```bash
firebase login
```

```bash
firebase use --add
```

```bash
firebase deploy
```

`firebase deploy` publie le site **et** les règles Firestore (voir [`firebase.json`](firebase.json)). L'adresse sera `https://ton-projet.web.app`.

## Administrateur

L'administrateur est le compte Google dont l'adresse figure dans `config.js` (affichage du panel) **et** dans `firestore.rules` (droit de lire les statistiques). Il voit le panel admin : visiteurs uniques, connexions par jour, pages vues, exercices réussis, liste des visiteurs. Ses propres visites ne sont pas comptées.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Interface, styles et logique du site |
| `config.js` | Configuration Firebase et liste des admins |
| `fb.js` | Connexion Google et accès Firestore |
| `firestore.rules` | Règles de sécurité de la base |
| `cours.js` | Cours par chapitre |
| `exos.js`, `lib.js`, `ex_*.js` | Générateurs d'exercices |
| `bac.js`, `ex_bq.js`, `sujets.js`, `annales.js` | Bac : questions types, sujets intégrés, annales |
| `octo.js` | Mascotte animée |
