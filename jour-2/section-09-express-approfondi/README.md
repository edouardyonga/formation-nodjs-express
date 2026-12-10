# JOUR 2 — SECTION 9 : Express.js approfondi
**Horaire :** 10h30 – 11h30

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Expliquer le fonctionnement de la chaîne des middlewares Express et le rôle de `next()`.
- Écrire un middleware personnalisé (journalisation, validation de données).
- Séparer clairement les responsabilités entre **Routes**, **Controllers**, **Services** et **Middlewares**.
- Centraliser toute la gestion des erreurs dans un middleware d'erreur unique.

## B. Notions abordées
- Fonctionnement des middlewares Express (`(req, res, next) => ...`).
- Ordre d'enregistrement des middlewares dans `app.ts`.
- Création de middlewares personnalisés (`requestLogger`, `validateCreateFaq`).
- Rôle du **Controller** (gère HTTP : `req`, `res`, `next`) vs **Service** (gère la logique métier et les données, sans connaître HTTP).
- Validation des données entrantes avant le controller.
- Gestion centralisée des erreurs (`next(error)` → `errorMiddleware(err, req, res, next)` à 4 paramètres).

## C. Fichiers concernés
- `faq-management/src/middlewares/error.middleware.ts` (créé — `HttpError`, `notFoundMiddleware`, `errorMiddleware`).
- `faq-management/src/middlewares/faq.middleware.ts` (créé — `requestLogger`, `validateCreateFaq`).
- `faq-management/src/controllers/faq.controller.ts` (créé — les 5 handlers HTTP extraits de `faq.routes.ts`).
- `faq-management/src/routes/faq.routes.ts` (modifié — réduit à une table de routage ultra lisible).
- `faq-management/src/app.ts` (modifié — enregistre les middlewares globaux, routes, 404 et gestion d'erreur).

## D. Code source
Voir `src/middlewares/error.middleware.ts`, `src/middlewares/faq.middleware.ts`, `src/controllers/faq.controller.ts`, `src/routes/faq.routes.ts` et `src/app.ts`.

## E. Explication pédagogique
1. **Chaîne d'une requête dans `app.ts`** :
   `Requête` → `requestLogger` → `express.json()` → `faq.routes.ts` → (`validateCreateFaq`) → `faq.controller.ts` → `faq.service.ts` → `Réponse` (ou `errorMiddleware` si `next(err)`).
2. **`faq.routes.ts` en 10 lignes** : en ouvrant ce fichier, on voit immédiatement tous les endpoints de la ressource FAQ sans bruit technique.
3. **Middleware d'erreur à 4 paramètres** : Express identifie un middleware de gestion d'erreurs uniquement parce que sa fonction possède exactement 4 arguments `(err, req, res, next)` et qu'il est déclaré **après** toutes les routes.
4. **Séparation Controller / Service** : `faq.service.ts` ne contient aucun import d'`express`. Il pourrait être appelé aussi bien par un script CLI que par une API Express.

## F. Commandes d'exécution
Depuis `jour-2/section-09-express-approfondi/faq-management/` :

```bash
npm run dev
```

Tests rapides :
```bash
# Test du middleware de validation (question vide -> 400 géré par errorMiddleware)
curl -X POST http://localhost:3000/api/faqs \
  -H "Content-Type: application/json" \
  -d '{"question":"","answer":"Réponse","rubriqueId":1}'

# Test de la 404 centralisée
curl http://localhost:3000/api/faqs/999
```

## G. Résultat attendu
- Dans la console serveur : chaque requête affiche `[2026-...] POST /api/faqs` grâce à `requestLogger`.
- `POST` invalide → `400 Bad Request` : `{ "message": "Le champ 'question' est obligatoire (chaîne non vide)." }`.
- `GET /api/faqs/999` → `404 Not Found` : `{ "message": "FAQ #999 introuvable." }`.

## H. Exercice pratique (15 min)
1. Ajouter dans `src/middlewares/faq.middleware.ts` un middleware `validateIdParam` qui vérifie que `req.params.id` est bien un entier positif, sinon appelle `next(new HttpError(400, "ID invalide."))`.
2. Brancher `validateIdParam` sur les routes `GET /:id`, `PUT /:id` et `DELETE /:id` dans `src/routes/faq.routes.ts`.
3. Tester `GET /api/faqs/abc` et vérifier que la réponse est bien `400`.

## I. Préparation de la suite
Notre architecture en couches est en place ! Dans la **Section 10 (Développement d'une API REST)**, nous allons finaliser tous les détails REST (validation `PUT`, recherche + filtrage combinés, JSON malformé, statut `204 No Content` sur `DELETE`, format homogène des erreurs et collection Postman prête à tester).

## J. Éléments à présenter au formateur
- Dessiner le pipeline au tableau : `Request → Logger → express.json() → Router → Validation → Controller → Service → JSON` (avec une flèche de déviation `next(err) → ErrorMiddleware`).
- Montrer que cette structure (`routes/`, `middlewares/`, `controllers/`, `services/`, `models/`) est déjà presque identique à celle du backend CAMTVET que les participants découvriront à 13h30 !
