# 📤 Guide : Upload Complet vers GitHub

## Problème
Le drag-and-drop sur GitHub ne prend pas toute la structure des dossiers.

## ✅ Solution : Utiliser Git en ligne de commande

### Étape 1 : Préparez votre dossier

1. **Décompressez** le fichier `anna-vassileva-website.zip`
2. **Ouvrez un terminal** (ou Command Prompt sur Windows)
3. **Naviguez** vers le dossier :

```bash
cd chemin/vers/anna-vassileva
```

### Étape 2 : Créez un repo sur GitHub

1. Allez sur **github.com**
2. Cliquez sur le **bouton vert "New"** (ou "+")
3. Nommez le repo : `anna-vassileva-website`
4. **Ne cochez RIEN** (pas de README, pas de .gitignore)
5. Cliquez **"Create repository"**
6. **Gardez cette page ouverte** (vous aurez besoin de l'URL)

### Étape 3 : Upload TOUT avec Git

Dans votre terminal, tapez ces commandes **une par une** :

```bash
# 1. Initialisez Git
git init

# 2. Ajoutez TOUS les fichiers
git add .

# 3. Créez le premier commit
git commit -m "Initial commit: Anna Vassileva website"

# 4. Renommez la branche en 'main'
git branch -M main

# 5. Connectez à votre repo GitHub
# REMPLACEZ VOTRE-USERNAME et VOTRE-REPO par les vrais noms
git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git

# 6. Envoyez TOUT vers GitHub
git push -u origin main
```

### 📝 Exemple concret

Si votre username GitHub est `patrice` et votre repo est `anna-vassileva-website` :

```bash
git init
git add .
git commit -m "Initial commit: Anna Vassileva website"
git branch -M main
git remote add origin https://github.com/patrice/anna-vassileva-website.git
git push -u origin main
```

### ⚠️ Si on vous demande de vous connecter

GitHub va demander vos identifiants :
- **Username** : votre nom d'utilisateur GitHub
- **Password** : utilisez un **Personal Access Token** (pas votre mot de passe)

#### Comment créer un Token :
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Cochez "repo"
4. Copiez le token et utilisez-le comme mot de passe

### ✅ Vérification

Après `git push`, allez sur GitHub et actualisez la page.
Vous devriez voir :
- ✅ Le dossier `app/` avec tous les sous-dossiers
- ✅ Le dossier `components/`
- ✅ Tous les fichiers de configuration
- ✅ Tous les fichiers .md de documentation

## 🚀 Ensuite : Déployer sur Vercel

Une fois sur GitHub, c'est facile :

1. Allez sur **vercel.com**
2. Cliquez **"Add New Project"**
3. Importez votre repo GitHub
4. Vercel détecte automatiquement Next.js
5. Cliquez **"Deploy"**
6. Attendez 1-2 minutes
7. ✅ Votre site est en ligne !

## 🆘 Alternative : GitHub Desktop (plus facile)

Si vous n'êtes pas à l'aise avec le terminal :

1. Téléchargez **GitHub Desktop** : https://desktop.github.com
2. Installez-le
3. Connectez-vous à votre compte GitHub
4. Cliquez **"Add" → "Add Existing Repository"**
5. Sélectionnez le dossier `anna-vassileva`
6. Cliquez **"Publish repository"**
7. ✅ Tout est uploadé !

## 📋 Checklist de vérification

Après l'upload, vérifiez sur GitHub que vous avez :

- [ ] Dossier `app/` avec 10 sous-dossiers (about, book-club, contact, etc.)
- [ ] Dossier `components/` avec 4 fichiers .tsx
- [ ] Fichier `package.json`
- [ ] Fichier `tailwind.config.ts`
- [ ] Fichier `tsconfig.json`
- [ ] Fichier `next.config.js`
- [ ] 6-7 fichiers .md (documentation)

Si tout est là → ✅ Succès ! Vous pouvez déployer sur Vercel.

## 💡 Conseil

**Utilisez GitHub Desktop** si vous n'êtes pas habitué au terminal.
C'est beaucoup plus simple et visuel !
