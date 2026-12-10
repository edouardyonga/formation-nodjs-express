# JOUR 1 — SECTION 5 : Node.js Core
**Horaire :** 13h30 – 14h30

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Utiliser les modules natifs essentiels de Node.js : `fs/promises`, `path` et `process`.
- Lire et configurer des variables d'environnement (`process.env`, `.env.example`, `dotenv`).
- Sauvegarder et relire les FAQ dans un fichier JSON (`data/faqs.json`) de façon asynchrone.

## B. Notions abordées
- Modules natifs de Node.js (fournis directement par Node.js sans installation npm).
- `fs/promises` : lecture (`readFile`), écriture (`writeFile`), création de dossier (`mkdir`).
- `path` : construction sécurisée et multiplateforme de chemins (`path.resolve`, `path.dirname`).
- `process` : informations d'exécution (`process.version`, `process.platform`, `process.pid`, `process.cwd()`, `process.exit()`).
- Variables d'environnement : `process.env`, fichier modèle `.env.example`, package `dotenv` (première dépendance de production dans `dependencies`, nécessaire sous Node.js 18).

## C. Fichiers concernés
- `faq-management/data/faqs.json` (créé — fichier de stockage JSON initial).
- `faq-management/.env.example` (créé — modèle de configuration d'environnement).
- `faq-management/package.json` (modifié — ajout de `dotenv` dans `dependencies`).
- `faq-management/src/services/faq.service.ts` (modifié — lecture/écriture JSON via `fs/promises` et `path`).
- `faq-management/src/index.ts` (modifié — `dotenv/config`, inspection de `process` et test de persistance).

## D. Code source
Voir les fichiers complets dans `faq-management/src/services/faq.service.ts`, `faq-management/src/index.ts`, `faq-management/data/faqs.json` et `faq-management/.env.example`.

## E. Explication pédagogique
1. **Pourquoi `path.resolve(process.cwd(), ...)` ?** Évite les bugs de séparateurs (`\` sur Windows vs `/` sur macOS/Linux) et fonctionne quel que soit l'endroit d'où l'on importe le service (`src/` ou `dist/`).
2. **Pourquoi `fs/promises` plutôt que `fs.readFileSync` ?** En serveur Node.js, bloquer l'Event Loop avec une lecture synchrone bloque tous les autres utilisateurs ; `fs/promises` permet d'utiliser `async / await` proprement.
3. **Gestion de `ENOENT`** : si `data/faqs.json` n'existe pas encore, `readFaqsFile()` renvoie `[]` au lieu de planter.
4. **`.env` vs `.env.example`** : `.env.example` est commité dans Git comme documentation ; `.env` reste local (listé dans `.gitignore`) pour ne jamais exposer de secrets.

## F. Commandes d'exécution
Depuis `jour-1/section-05-nodejs-core/faq-management/` :

```bash
# 1. Installer la dépendance dotenv (si nouveau poste)
npm install dotenv

# 2. (Optionnel) Créer son fichier .env local à partir du modèle
cp .env.example .env

# 3. Compiler et exécuter
npm run dev

# 4. Vérifier la surcharge par variable d'environnement en ligne de commande (macOS/Linux)
APP_ENV=staging npm start
```

## G. Résultat attendu
```text
=== Informations du processus Node.js ===
Version Node.js : v18.x.x
Système         : darwin (ou win32 / linux)
PID             : 12345
Dossier courant : .../faq-management
Environnement   : development
Fichier JSON    : .../faq-management/data/faqs.json

=== FAQ lues depuis le fichier JSON ===
Nombre initial de FAQ : 2

FAQ ajoutée et sauvegardée : { id: 3, question: 'À quoi sert le module path ?', ... }

FAQ relue depuis data/faqs.json : { id: 3, question: 'À quoi sert le module path ?', ... }
```
En ouvrant `data/faqs.json`, la FAQ `#3` est réellement présente sur le disque.

## H. Exercice pratique (15 min)
1. Relancer `npm start` une deuxième fois et observer que le nombre initial de FAQ est passé à `3` (preuve de la persistance).
2. Modifier `src/index.ts` pour supprimer la dernière FAQ ajoutée avec `deleteFaq(...)` et vérifier que `data/faqs.json` est bien mis à jour.
3. Copier `.env.example` vers `.env`, changer `DATA_FILE=data/faqs-test.json`, relancer `npm start` et constater que Node.js crée automatiquement ce nouveau fichier.

## I. Préparation de la suite
Notre logique FAQ lit et écrit désormais dans `data/faqs.json`, mais on ne l'utilise encore que depuis le terminal (`src/index.ts`). En **Section 6 (Serveur HTTP avec Node.js)**, nous allons exposer notre service FAQ sur le réseau via le module natif `http` (`src/server.ts`) !

## J. Éléments à présenter au formateur
- Montrer `package.json` après `npm install dotenv` : `dotenv` apparaît dans `dependencies` (production), contrairement à `typescript` et `@types/node` dans `devDependencies`.
- Montrer `data/faqs.json` ouvert dans VS Code en direct pendant que `npm run dev` tourne : le fichier se met à jour sous les yeux des stagiaires.
- Préciser pourquoi on utilise `dotenv` : sous Node.js 18 (environnement CAMTVET), le chargement natif `--env-file` n'existe pas encore.
