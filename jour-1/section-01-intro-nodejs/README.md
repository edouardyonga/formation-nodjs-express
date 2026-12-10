# JOUR 1 — SECTION 1 : Introduction à Node.js
**Horaire :** 08h00 – 09h30

## A. Objectif pédagogique
- Expliquer ce qu'est Node.js, son architecture (moteur V8 + libuv + Event Loop) et ses différences avec JavaScript dans le navigateur.
- Comprendre que Node.js 18 exécute du JavaScript compilé et non directement du TypeScript.
- Compiler un premier fichier TypeScript (`src/index.ts`) avec `tsc` et exécuter le JavaScript généré avec `node`.

## B. Notions abordées
- Présentation de Node.js et pourquoi l'utiliser.
- Architecture de Node.js : moteur V8, libuv, APIs natives.
- Event Loop et exécution asynchrone non-bloquante.
- Fonctionnement côté serveur vs navigateur (`window`/`document` vs `process`/`fs`/`http`).

## C. Fichiers concernés
- `faq-management/src/index.ts` (code source TypeScript)
- `faq-management/src/index.js` (fichier compilé par `tsc`)

## F. Commandes d'exécution
Depuis `jour-1/section-01-intro-nodejs/faq-management/` :

```bash
node -v
npx --yes -p typescript tsc src/index.ts --target ES2020 --module CommonJS
node src/index.js
```

## G. Résultat attendu
```text
1. Démarrage du script FAQ côté serveur
=== Liste des FAQ (en mémoire) ===
[#1] (Rubrique 1) Qu'est-ce que Node.js ?
   -> Un environnement d'exécution JavaScript côté serveur basé sur le moteur V8.
[#2] (Rubrique 1) Node.js exécute-t-il directement TypeScript ?
   -> Non, avec Node.js 18 on compile d'abord TypeScript en JavaScript avec tsc.
2. Fin du code synchrone
3. [Event Loop] Tâche différée exécutée après le code synchrone
```

## H. Exercice pratique
1. Ajouter une 3e FAQ dans `faqs` avec `rubriqueId: 2`.
2. Écrire `afficherFaqsParRubrique(liste: Faq[], rubriqueId: number): void` et l'appeler pour la rubrique `2`.
3. Ajouter `console.log("window existe-t-il dans Node.js ?", typeof window !== "undefined");`, recompiler et exécuter.

## I. Préparation de la suite
En Section 2 (`jour-1/section-02-environnement/`), nous initialisons `package.json`, `tsconfig.json` et `@types/node` pour séparer `src/` et `dist/` et automatiser la compilation via des scripts npm.

## J. Éléments à présenter au formateur
- Schéma : `Code TS` —(`tsc`)→ `Code JS` —→ `Node.js [ V8 + libuv (Event Loop) ]`.
- Ouvrir `src/index.ts` et `src/index.js` côte à côte après compilation pour montrer la disparition des types.
- Demander à la salle l'ordre d'affichage avant d'exécuter `setTimeout(..., 0)`.
