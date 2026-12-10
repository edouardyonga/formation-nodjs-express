# JOUR 2 — SECTION 8 : Routing
**Horaire :** 09h30 – 10h00

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Structurer ses endpoints dans un routeur Express dédié (`express.Router()`).
- Créer les 5 routes CRUD (`GET`, `POST`, `PUT`, `DELETE`).
- Lire les paramètres de route (`req.params.id`), les paramètres de requête (`req.query.rubriqueId`) et le corps JSON (`req.body`).

## B. Notions abordées
- `express.Router()` et montage sous un préfixe (`app.use("/api/faqs", faqRoutes)`).
- Méthodes HTTP : `GET`, `POST`, `PUT`, `DELETE`.
- Paramètres de route (`/:id` → `req.params.id`, toujours reçu en `string`, à convertir en `Number`).
- Paramètres de requête (`?rubriqueId=1` → `req.query.rubriqueId`).
- Réponses JSON et gestion du `404`.

## C. Fichiers concernés
- `faq-management/src/routes/faq.routes.ts` (créé — les 5 endpoints FAQ).
- `faq-management/src/app.ts` (modifié — allégé, monte `/api/faqs` + gestion 404).
- `faq-management/src/services/faq.service.ts` (modifié — ajout du filtre optionnel `rubriqueId` sur `getAllFaqs`).

## D. Code source
Voir `faq-management/src/routes/faq.routes.ts`, `faq-management/src/app.ts` et `faq-management/src/services/faq.service.ts`.

## E. Explication pédagogique
1. **Préfixe centralisé** : dans `faq.routes.ts`, on écrit `router.get("/")` et `router.get("/:id")`. Comme `app.ts` monte ce routeur sur `/api/faqs`, les URLs finales sont `/api/faqs` et `/api/faqs/:id`.
2. **Différence `req.params` vs `req.query`** :
   - `/api/faqs/2` → `req.params.id` vaut `"2"` (identifie une ressource précise).
   - `/api/faqs?rubriqueId=1` → `req.query.rubriqueId` vaut `"1"` (filtre une collection).
3. **Conversion de type** : dans une URL, tout est chaîne de caractères ; il faut convertir en `Number(...)` et vérifier `Number.isNaN(...)`.

## F. Commandes d'exécution
Depuis `jour-2/section-08-routing/faq-management/` :

```bash
npm run dev
```

Exemples d'appels (Postman, Thunder Client ou `curl`) :
```bash
# Lister toutes les FAQ
curl http://localhost:3000/api/faqs

# Filtrer par rubrique
curl "http://localhost:3000/api/faqs?rubriqueId=1"

# Consulter une FAQ par ID
curl http://localhost:3000/api/faqs/1

# Créer une FAQ
curl -X POST http://localhost:3000/api/faqs \
  -H "Content-Type: application/json" \
  -d '{"question":"À quoi sert Router ?","answer":"À regrouper les routes par domaine métier.","rubriqueId":2}'

# Modifier une FAQ
curl -X PUT http://localhost:3000/api/faqs/1 \
  -H "Content-Type: application/json" \
  -d '{"answer":"Réponse mise à jour avec PUT."}'

# Supprimer une FAQ
curl -X DELETE http://localhost:3000/api/faqs/2
```

## G. Résultat attendu
- `GET /api/faqs?rubriqueId=1` → `200` avec uniquement les FAQ de la rubrique `1`.
- `GET /api/faqs/1` → `200` avec la FAQ `#1` ; `GET /api/faqs/999` → `404`.
- `POST /api/faqs` → `201` avec la FAQ créée.
- `PUT /api/faqs/1` → `200` avec la FAQ modifiée.
- `DELETE /api/faqs/2` → `200` avec `{ "message": "FAQ #2 supprimée." }`.

## H. Exercice pratique (10 min)
1. Ajouter dans `faq.routes.ts` un paramètre de requête optionnel `search` sur `GET /api/faqs` (ex: `GET /api/faqs?search=node`) qui filtre les FAQ dont la `question` contient le texte recherché (insensible à la casse).
2. Tester `GET /api/faqs?search=http` dans Postman / Thunder Client.

## I. Préparation de la suite
Regardez `src/routes/faq.routes.ts` : chaque route contient à la fois la définition d'URL, la validation des champs, des blocs `try/catch` répétitifs et l'appel au service.
Dans la **Section 9 (Express.js approfondi)**, nous allons :
- Extraire la logique HTTP dans un **Controller** (`src/controllers/faq.controller.ts`).
- Ajouter un **middleware personnalisé** (journalisation + validation).
- Centraliser toute la gestion des erreurs dans `src/middlewares/error.middleware.ts`.

## J. Éléments à présenter au formateur
- Montrer que `src/app.ts` ne fait plus que 20 lignes : si demain le projet ajoute un module `rubriques`, il suffira d'ajouter une ligne `app.use("/api/rubriques", rubriqueRoutes)`.
- Souligner la duplication visible des `try/catch` dans `faq.routes.ts` : c'est la motivation directe pour les middlewares d'erreurs en Section 9.
