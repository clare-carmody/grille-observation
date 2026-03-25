# Grille d'observation — Web App

Application web pour enregistrer et suivre les comportements observés, avec envoi automatique vers Google Sheets.

---

## Déploiement sur GitHub Pages

### 1. Créer le dépôt GitHub

1. Allez sur [github.com/new](https://github.com/new)
2. Nommez le dépôt (ex: `grille-observation`)
3. Cochez **Public**
4. Cliquez **Create repository**

### 2. Uploader les fichiers

Uploadez ces 3 fichiers dans le dépôt :
- `index.html`
- `style.css`
- `app.js`

> Via l'interface GitHub : cliquez **Add file → Upload files**

### 3. Activer GitHub Pages

1. Allez dans **Settings → Pages**
2. Source : **Deploy from a branch**
3. Branch : **main**, dossier : **/ (root)**
4. Cliquez **Save**

Votre app sera disponible à : `https://[votre-username].github.io/[nom-du-repo]`

---

## Connexion à Google Sheets

### Étape A — Créer le Google Sheet

1. Allez sur [sheets.google.com](https://sheets.google.com) et créez un nouveau classeur
2. Renommez-le (ex: `Observations comportements`)

### Étape B — Créer l'Apps Script

1. Dans le classeur, allez dans **Extensions → Apps Script**
2. Effacez le contenu par défaut
3. Copiez-collez tout le contenu du fichier `google-apps-script.gs`
4. Cliquez **Enregistrer** (icône disquette)

### Étape C — Déployer l'Apps Script

1. Cliquez **Déployer → Nouveau déploiement**
2. Type : **Application Web**
3. Paramètres :
   - **Exécuter en tant que** : Moi (votre compte Google)
   - **Qui a accès** : Tout le monde
4. Cliquez **Déployer**
5. Autorisez l'accès si demandé
6. **Copiez l'URL de déploiement** (commence par `https://script.google.com/macros/s/...`)

### Étape D — Configurer l'app

1. Ouvrez votre app sur GitHub Pages
2. Cliquez sur la bannière jaune en haut du formulaire
3. Collez l'URL copiée à l'étape C
4. Cliquez **Enregistrer**

✅ Chaque nouvelle observation sera maintenant envoyée vers votre Google Sheet.

---

## Fonctionnalités

- **4 étapes** guidées avec validation
- **Sélecteurs visuels** (chips) pour tous les champs à choix
- **Antécédents multi-sélection**
- **Sauvegarde locale** (les données restent même sans internet)
- **Historique** des entrées avec suppression
- **Export CSV** pour traitement local
- **Sync Google Sheets** en temps réel
- **Mode sombre** automatique
- **Responsive** mobile/tablette/desktop

---

## Partager avec l'équipe

Une fois déployé sur GitHub Pages, partagez simplement l'URL avec :
- L'enseignant(e)
- Le/la spécialiste
- Les parents

Chacun peut utiliser l'app depuis son téléphone ou ordinateur. Toutes les entrées arrivent dans le même Google Sheet.

---

## Structure des données (Google Sheet)

| Colonne | Contenu |
|---------|---------|
| A | Date et heure |
| B | Lieu / Moment |
| C | Antécédents |
| D | Comportement |
| E | Personnes concernées |
| F | Intensité |
| G | Durée |
| H | Réaction de l'adulte |
| I | Fonction supposée |
| J | Commentaires |
| K | Enregistré le (horodatage serveur) |
