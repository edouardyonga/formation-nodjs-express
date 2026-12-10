# JOUR 1 — SECTION 2 : Mise en place de l'environnement
**Horaire :** 09h30 – 10h00

## A. Objectif pédagogique
- Vérifier Node.js / npm et préparer Visual Studio Code.
- Initialiser un projet Node.js + TypeScript propre (`package.json`, `tsconfig.json`, `.gitignore`).
- Séparer `src/` (TypeScript) et `dist/` (JavaScript compilé) et utiliser les scripts npm (`build`, `start`, `dev`).

## B. Notions abordées
- Vérification de Node.js et npm (`node -v`, `npm -v`).
- Configuration de Visual Studio Code (terminal intégré, Prettier, Thunder Client).
- Initialisation d'un projet (`npm init -y`).
- Installation de `typescript` et `@types/node` en `devDependencies`.
- Présentation de `package.json` et configuration minimale de `tsconfig.json` (`CommonJS`, `rootDir`, `outDir`, `types: ["node"]`).

## C. Fichiers concernés
- `faq-management/package.json`
- `faq-management/tsconfig.json`
- `faq-management/.gitignore`
- `faq-management/src/index.ts`
- `faq-management/dist/index.js` (généré par `npm run build`)

## F. Commandes d'exécution
Depuis `jour-1/section-02-environnement/faq-management/` :

```bash
npm install
npm run build
npm start
# ou en une seule commande :
npm run dev
```

## G. Résultat attendu
```text
Environnement prêt — Node.js v18.x.x
FAQ ajoutée : { id: 3, question: 'Comment exécuter ce projet ?', ... }
Toutes les FAQ : [ ... 3 FAQ ... ]
FAQ #2 : { id: 2, question: 'À quoi sert tsconfig.json ?', ... }
```

## H. Exercice pratique
1. Ajouter `deleteFaq(id: number): boolean` dans `src/index.ts`.
2. Appeler `deleteFaq(1)` puis réafficher `getAllFaqs()`.
3. Lancer `npm run dev` et vérifier la mise à jour de `dist/index.js`.

## I. Préparation de la suite
En Section 3 (`jour-1/section-03-ecosysteme-modules/`), nous découpons `src/index.ts` en plusieurs modules (`models/faq.model.ts`, `services/faq.service.ts`, `index.ts`) et complétons le CRUD en mémoire.

## J. Éléments à présenter au formateur
- Ne jamais éditer `dist/` à la main ni versionner `dist/` / `node_modules/`.
- Sous Node.js 18, on peut épingler `npm install --save-dev typescript@5 @types/node@18` si nécessaire.
- Vérifier que 100 % des postes réussissent `npm run dev` avant la pause.
