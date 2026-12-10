# JOUR 1 — SECTION 3 : Écosystème Node.js
**Horaire :** 10h30 – 11h30

## A. Objectif pédagogique
- Comprendre le fonctionnement de NPM, de `package.json`, de `package-lock.json` et de `node_modules/`.
- Distinguer clairement `dependencies` et `devDependencies`.
- Découper une application Node.js/TypeScript en modules réutilisables et comprendre comment ils communiquent (`export` / `import` compilés en CommonJS `exports` / `require`).

## B. Notions abordées
- NPM (registre de paquets, `npm install`, `npm install -D`, `npm uninstall`).
- `package.json` et `package-lock.json`.
- Différence entre `dependencies` (nécessaires en production : ex. `express`, `dotenv`) et `devDependencies` (outils de développement : ex. `typescript`, `@types/node`).
- Modules et imports (`export` / `import` en TypeScript → `require()` / `exports` en CommonJS).
- Organisation des fichiers par responsabilité (`models/`, `services/`, `index.ts`).

## C. Fichiers concernés
- `faq-management/src/models/faq.model.ts` (créé)
- `faq-management/src/services/faq.service.ts` (créé)
- `faq-management/src/index.ts` (modifié — utilise les modules)

## F. Commandes d'exécution
Depuis `jour-1/section-03-ecosysteme-modules/faq-management/` :

```bash
npm install
npm run build
npm start
# ou en une commande :
npm run dev
```

## G. Résultat attendu
Affichage dans la console des 6 étapes CRUD en mémoire (liste initiale, création FAQ #3, lecture FAQ #3, modification FAQ #2, suppression FAQ #1, liste finale contenant les FAQ #2 et #3).

## H. Exercice pratique
1. Ajouter dans `src/services/faq.service.ts` une fonction exportée `getFaqsByRubrique(rubriqueId: number): Faq[]` qui renvoie uniquement les FAQ d'une rubrique donnée.
2. L'importer dans `src/index.ts` et afficher les FAQ de la rubrique `2`.
3. Recompiler (`npm run dev`) et ouvrir `dist/index.js` pour observer les appels `require("./services/faq.service")` générés par `tsc`.

## I. Préparation de la suite
Toutes nos fonctions du service sont encore synchrones (lecture directe d'un tableau en RAM). En Section 4 (`jour-1/section-04-asynchrone/`), nous les ferons évoluer vers des opérations asynchrones (`Promise`, `async/await`, `try/catch`) pour préparer la lecture de fichiers et les requêtes réseau.

## J. Éléments à présenter au formateur
- Ouvrir `dist/index.js` et `dist/services/faq.service.js` pour montrer la traduction `import/export` → `require()/exports` (CommonJS).
- Rappeler que le tableau `faqs` n'est **pas exporté** de `faq.service.ts` : c'est l'encapsulation par module (seules les fonctions CRUD sont exposées).
- Faire le lien avec la structure finale et CAMTVET (`models/`, `services/`).
