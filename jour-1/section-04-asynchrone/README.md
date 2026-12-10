# JOUR 1 — SECTION 4 : Programmation asynchrone
**Horaire :** 12h30 – 13h30

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Comprendre pourquoi Node.js privilégie les opérations asynchrones non-bloquantes.
- Lire et comprendre l'évolution : Callbacks → Promises (`.then/.catch`) → `async / await`.
- Gérer proprement les erreurs asynchrones avec `try / catch`.

## B. Notions abordées
- Fonctionnement asynchrone (ne pas bloquer le thread principal pendant une attente I/O).
- Callbacks (convention *error-first callback* : `(error, result) => ...`).
- Promises (`new Promise`, `resolve`, `reject`, `.then()`, `.catch()`).
- `async` / `await` (sucre syntaxique au-dessus des Promises).
- `try / catch` et gestion des erreurs asynchrones (`throw new Error(...)`).

## C. Fichiers concernés
- `faq-management/src/services/faq.service.ts` (modifié — opérations CRUD transformées en fonctions asynchrones avec délai simulé et gestion d'erreurs).
- `faq-management/src/index.ts` (modifié — démonstration des 3 styles : Callback, Promise, `async/await` + `try/catch`).
- *(Inchangés : `src/models/faq.model.ts`, `package.json`, `tsconfig.json`, `.gitignore`.)*

## D. Code source
Voir les fichiers complets dans `faq-management/src/services/faq.service.ts` et `faq-management/src/index.ts`.

## E. Explication pédagogique
1. **`simulateDelay(ms)`** encapsule `setTimeout` dans une `Promise` : cela simule un temps de lecture fichier ou requête base de données, sans aucune dépendance externe.
2. **`getFaqByIdCallback`** illustre le style historique Node.js où le premier paramètre est toujours `error` (`null` en cas de succès).
3. **`async function ...(): Promise<...>`** garantit que chaque fonction du service retourne une `Promise`. Un `throw new Error(...)` dans une fonction `async` rejette automatiquement la promesse.
4. **`try / catch` autour de `await`** permet d'intercepter proprement les erreurs (ex. `FAQ #99 introuvable`) sans faire planter le processus Node.js.

## F. Commandes d'exécution
Depuis `jour-1/section-04-asynchrone/faq-management/` :

```bash
npm install
npm run dev
```

## G. Résultat attendu
```text
=== 1. Démonstration Callback ===

=== 2. Démonstration Promise (.then/.catch) ===
Résultat (callback) : Qu'est-ce que Node.js ?
Résultat (Promise) : Pourquoi utiliser async/await ?

=== 3. Démonstration async/await + try/catch ===
FAQ créée : { id: 3, question: "Qu'est-ce qu'une Promise ?", ... }
FAQ modifiée : { id: 3, ..., rubriqueId: 3 }
Nombre total de FAQ : 3

Tentative de lecture d'une FAQ inexistante (#99)...
Erreur capturée dans try/catch : FAQ #99 introuvable

FAQ #1 supprimée. FAQ restantes : [ 2, 3 ]
```

## H. Exercice pratique (15 min)
1. Dans `src/index.ts`, appeler `await createFaq({ question: "", answer: "Test", rubriqueId: 1 })` dans un bloc `try / catch` et vérifier que l'erreur de validation est bien interceptée.
2. Écrire une fonction asynchrone `searchFaqs(keyword: string): Promise<Faq[]>` dans `faq.service.ts` (avec `await simulateDelay(200)`) qui retourne les FAQ dont la question contient `keyword` (insensible à la casse).
3. Tester `searchFaqs("promise")` dans `main()` et lancer `npm run dev`.

## I. Préparation de la suite
Nos opérations sont désormais asynchrones, mais les données restent en mémoire (perdues dès que le programme s'arrête). En **Section 5 (Node.js Core)**, nous remplacerons `simulateDelay` par de vraies opérations asynchrones sur le disque avec `fs/promises`, `path` et `process.env`.

## J. Éléments à présenter au formateur
- Insister sur le fait que `demoCallback()` démarre avant `demoPromise()` sans bloquer la suite : c'est exactement l'asynchronisme non-bloquant.
- Expliquer le problème du *Callback Hell* lorsqu'on enchaîne 4 opérations dépendantes, pour faire apprécier la clarté de `async/await`.
- Rappeler que `await` ne s'utilise que dans une fonction `async` (d'où la fonction `async function main()`).
