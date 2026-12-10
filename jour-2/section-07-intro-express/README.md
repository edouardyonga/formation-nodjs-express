# JOUR 2 — SECTION 7 : Introduction à Express.js
**Horaire :** 08h00 – 09h30

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Expliquer ce qu'est Express.js et pourquoi il simplifie la création d'API par rapport au module natif `http`.
- Installer Express 4 et ses types TypeScript (`express@4`, `@types/express@4`).
- Séparer `src/app.ts` (configuration Express) et `src/server.ts` (démarrage du serveur).
- Utiliser `express.json()` et définir des routes `app.get()` / `app.post()`.

## B. Notions abordées
- Présentation d'Express.js (micro-framework web minimaliste au-dessus du module `http` de Node.js).
- Pourquoi utiliser Express.js ? Routing lisible, parsing JSON natif (`express.json()`), middlewares, compatibilité directe avec CAMTVET (Express 4).
- Installation (`npm install express@4`, `npm install -D @types/express@4`).
- Configuration de `app.ts` vs `server.ts`.
- Middleware `app.use(express.json())` et objet `req.body`.
- Méthodes `res.status(...).json(...)`.

## C. Fichiers concernés
- `faq-management/package.json` (modifié — ajout de `express` dans `dependencies` et `@types/express` dans `devDependencies`).
- `faq-management/src/app.ts` (créé — configuration Express et routes initiales).
- `faq-management/src/server.ts` (modifié — simplifié : démarre `app.listen(PORT)`).
- *(Inchangés : `src/models/faq.model.ts`, `src/services/faq.service.ts`, `data/faqs.json`, `tsconfig.json`, `.env.example`.)*

## D. Code source
Voir `faq-management/src/app.ts` et `faq-management/src/server.ts`.

## E. Explication pédagogique
1. **Avant / Après Section 6 → Section 7** :
   - Les 25 lignes de `readJsonBody(req)` disparaissent → remplacées par `app.use(express.json())`.
   - `sendJson(res, 200, faqs)` devient `res.status(200).json(faqs)`.
   - Les `if (method === "GET" && url === ...)` deviennent `app.get("/api/faqs", ...)`.
2. **Séparation `app.ts` / `server.ts`** : `app.ts` définit l'application Express sans écouter de port ; `server.ts` lit `PORT` et appelle `app.listen()`. C'est la convention standard en entreprise (et utile pour tester `app` sans ouvrir de port).
3. **`faq.service.ts` toujours intact** : on a changé toute la couche serveur (`http` → Express) sans modifier la logique métier.

## F. Commandes d'exécution
Depuis `jour-2/section-07-intro-express/faq-management/` :

```bash
# 1. Installer Express 4 et ses types (si nouveau projet)
npm install express@4
npm install --save-dev @types/express@4

# 2. Compiler et démarrer le serveur
npm run dev
```

Tests dans un autre terminal ou Postman / Thunder Client :
```bash
curl http://localhost:3000/
curl http://localhost:3000/api/faqs
curl -X POST http://localhost:3000/api/faqs \
  -H "Content-Type: application/json" \
  -d '{"question":"Pourquoi Express.js ?","answer":"Pour simplifier le routing, le JSON et les middlewares.","rubriqueId":2}'
```

## G. Résultat attendu
- `GET /` → `200 OK` avec le message de bienvenue et la liste des endpoints.
- `GET /api/faqs` → `200 OK` + tableau JSON des FAQ.
- `POST /api/faqs` → `201 Created` + nouvelle FAQ enregistrée dans `data/faqs.json`.

## H. Exercice pratique (15 min)
1. Ajouter dans `src/app.ts` une route `GET /api/health` qui renvoie `200` avec `{ status: "ok", timestamp: new Date().toISOString() }`.
2. Ajouter un `console.log(req.body)` dans `POST /api/faqs`, puis commenter temporairement `app.use(express.json())`, relancer `npm run dev` et envoyer un `POST` : observer que `req.body` vaut `undefined`. Réactiver ensuite `app.use(express.json())`.

## I. Préparation de la suite
Nous avons pour l'instant uniquement `GET /api/faqs` et `POST /api/faqs`, déclarés directement dans `src/app.ts`.
Dans la **Section 8 (Routing)**, nous allons isoler les routes dans un routeur dédié (`src/routes/faq.routes.ts`) et ajouter toutes les opérations : `GET /:id`, `PUT /:id`, `DELETE /:id`, ainsi que le filtrage par `?rubriqueId=`.

## J. Éléments à présenter au formateur
- Ouvrir `jour-1/section-06-serveur-http/faq-management/src/server.ts` et `jour-2/section-07-intro-express/faq-management/src/app.ts` côte à côte : le gain de lisibilité avec Express saute immédiatement aux yeux.
- Insister sur `app.use(express.json())` : 90 % des bugs des débutants sur `POST`/`PUT` viennent de l'oubli de cette ligne (ou de l'oubli de l'en-tête `Content-Type: application/json` dans Postman).
