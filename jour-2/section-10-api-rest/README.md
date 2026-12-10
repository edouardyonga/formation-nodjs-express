# JOUR 2 — SECTION 10 : Développement d'une API REST
**Horaire :** 12h30 – 13h30

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Appliquer les principes d'une API REST (ressources au pluriel, verbes HTTP, absence d'état, codes HTTP explicites).
- Combiner `req.params`, `req.query`, `req.body` et `res.json()` dans une API CRUD complète.
- Valider proprement toutes les entrées (y compris JSON malformé) et uniformiser les réponses d'erreur.
- Tester systématiquement tous les endpoints (cas nominaux + erreurs) avec Postman ou Thunder Client.

## B. Notions abordées
- Principes REST : ressources (`/api/faqs`), verbes (`GET`, `POST`, `PUT`, `DELETE`), statuts HTTP (`200`, `201`, `204`, `400`, `404`, `500`).
- Opérations CRUD complètes sur la ressource FAQ.
- `req.params` (`/:id`), `req.query` (`?rubriqueId=2&search=REST`), `req.body` (JSON `POST`/`PUT`).
- Gestion des réponses et format uniforme d'erreur (`{ error: true, statusCode, message }`).
- Tests manuels structurés avec Postman ou Thunder Client (collection fournie).

## C. Fichiers concernés
- `faq-management/src/services/faq.service.ts` (modifié — filtres combinables `rubriqueId` + `search`).
- `faq-management/src/middlewares/faq.middleware.ts` (modifié — ajout de `validateIdParam` et `validateUpdateFaq`).
- `faq-management/src/middlewares/error.middleware.ts` (modifié — gestion JSON malformé `400` + format uniforme).
- `faq-management/src/controllers/faq.controller.ts` (modifié — `req.query.search` + `DELETE` renvoie `204 No Content`).
- `faq-management/src/routes/faq.routes.ts` (modifié — branche `validateIdParam` et `validateUpdateFaq`).
- `faq-management/src/app.ts` (modifié — ajout de `GET /api/health`).
- `faq-management/data/faqs.json` (enrichi à 3 FAQ sur 2 rubriques).
- `postman/faq-management.postman_collection.json` (créé — collection prête à importer dans Postman / Thunder Client).

## D. Code source
Voir les fichiers dans `faq-management/src/` et la collection `postman/faq-management.postman_collection.json`.

## E. Explication pédagogique
1. **Tableau récapitulatif de notre API REST** :

| Méthode | URL | Entrée | Succès | Erreurs |
|---|---|---|---|---|
| `GET` | `/api/faqs` | `?rubriqueId=&search=` | `200 OK` (`Faq[]`) | `400` |
| `GET` | `/api/faqs/:id` | `req.params.id` | `200 OK` (`Faq`) | `400`, `404` |
| `POST` | `/api/faqs` | `req.body` | `201 Created` (`Faq`) | `400` |
| `PUT` | `/api/faqs/:id` | `params.id` + `body` | `200 OK` (`Faq`) | `400`, `404` |
| `DELETE` | `/api/faqs/:id` | `req.params.id` | `204 No Content` | `400`, `404` |

2. **Pourquoi `204 No Content` sur `DELETE` ?** C'est la convention REST standard : l'opération a réussi et il n'y a plus de ressource à renvoyer dans le corps de la réponse.
3. **Interception des JSON cassés** : si un client envoie un JSON invalide (ex. virgule en trop), `express.json()` passe une `SyntaxError` au `errorMiddleware`, qui renvoie proprement un `400` au lieu d'un `500`.

## F. Commandes d'exécution
Depuis `jour-2/section-10-api-rest/faq-management/` :

```bash
npm run dev
```

Puis importer `jour-2/section-10-api-rest/postman/faq-management.postman_collection.json` dans **Postman** (ou Thunder Client) et exécuter les 9 requêtes dans l'ordre.

## G. Résultat attendu
- Requêtes 1 à 7 : codes `200`, `200`, `200`, `200`, `201`, `200`, `204`.
- Requête 8 (`question: ""`) : `400 Bad Request` avec :
  ```json
  {
    "error": true,
    "statusCode": 400,
    "message": "Le champ 'question' est obligatoire (chaîne non vide)."
  }
  ```
- Requête 9 (`GET /api/faqs/999`) : `404 Not Found` avec `{ "error": true, "statusCode": 404, "message": "FAQ #999 introuvable." }`.

## H. Exercice pratique (15 min)
1. Importer la collection Postman et exécuter le scénario complet CRUD (`POST` → `GET` → `PUT` → `DELETE`), puis vérifier `data/faqs.json`.
2. Tester un `PUT /api/faqs/1` avec un corps vide `{}` et vérifier le retour `400`.
3. Tester un `POST /api/faqs` avec un JSON volontairement malformé (`{ "question": "test", }`) et observer la réponse `400` propre.

## I. Préparation de la suite
Notre API REST pédagogique est maintenant complète et robuste !
Dans la **Section 11 (Architecture backend CAMTVET)**, nous allons comparer cette API pédagogique à l'architecture réelle du backend **CAMTVET** (Express 4, Sequelize 6, MariaDB/MySQL, JWT, Guards, DTO, module FAQ réel).

## J. Éléments à présenter au formateur
- Projeter Postman / Thunder Client en direct et insister sur la lecture des **3 zones clés** : méthode + URL, code de statut HTTP (vert `2xx` / orange `4xx` / rouge `5xx`), et corps JSON de la réponse.
- Rappeler qu'une API REST bien conçue renvoie toujours des codes HTTP sémantiques (ne jamais renvoyer `200 OK` avec `{ success: false }` pour une ressource introuvable).
