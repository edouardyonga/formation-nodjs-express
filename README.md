# Formation Pratique — Node.js, Express.js et Angular avec CAMTVET

Projet fil rouge : **FAQ Management** (gestion de questions/réponses avec `id`, `question`, `answer`, `rubriqueId`).

Chaque section dispose de **son propre dossier autonome** contenant :
- `README.md` : fiche complète au format pédagogique (Objectif, Notions, Fichiers, Code, Explications, Commandes, Résultat attendu, Exercice, Préparation, Guide formateur).
- `faq-management/` : état complet, compilable et exécutable du projet à cette étape exacte (évoluant progressivement de la Section 1 à la Section 12).

---

## Jour 1 — Introduction à Node.js et développement côté serveur

| Section | Horaire | Dossier | Livrable |
|---|---|---|---|
| **1. Introduction à Node.js** | 08h00 – 09h30 | `jour-1/section-01-intro-nodejs/` | Premier script TS FAQ compilé avec `tsc` et exécuté avec `node` + démo Event Loop |
| **2. Mise en place de l'environnement** | 09h30 – 10h00 | `jour-1/section-02-environnement/` | `package.json`, `tsconfig.json` (`src/` → `dist/`), `@types/node`, scripts npm |
| **3. Écosystème Node.js** | 10h30 – 11h30 | `jour-1/section-03-ecosysteme-modules/` | Découpage en modules (`models/faq.model.ts`, `services/faq.service.ts`) + CRUD mémoire |
| **4. Programmation asynchrone** | 12h30 – 13h30 | `jour-1/section-04-asynchrone/` | Callbacks, Promises, `async/await`, `try/catch` avec opérations simulées |
| **5. Node.js Core** | 13h30 – 14h30 | `jour-1/section-05-nodejs-core/` | Persistance `data/faqs.json` via `fs/promises`, `path`, `process.env`, `dotenv` |
| **6. Serveur HTTP avec Node.js** | 14h30 – 16h00 | `jour-1/section-06-serveur-http/` | Serveur HTTP natif (`http`) : `GET /faqs`, `GET /faqs/:id`, `POST /faqs` |

## Jour 2 — Express.js, API REST, CAMTVET et intégration Angular

| Section | Horaire | Dossier | Livrable |
|---|---|---|---|
| **7. Introduction à Express.js** | 08h00 – 09h30 | `jour-2/section-07-intro-express/` | Migration vers Express 4 (`app.ts` / `server.ts`, `express.json()`) |
| **8. Routing** | 09h30 – 10h00 | `jour-2/section-08-routing/` | Routeur dédié `routes/faq.routes.ts` (`GET`, `POST`, `PUT`, `DELETE`, `:id`, `?rubriqueId=`) |
| **9. Express.js approfondi** | 10h30 – 11h30 | `jour-2/section-09-express-approfondi/` | Architecture en couches : `routes`, `middlewares`, `controllers`, `services`, erreurs centralisées |
| **10. Développement d'une API REST** | 12h30 – 13h30 | `jour-2/section-10-api-rest/` | API REST complète + validation + `204` + collection Postman (`postman/`) |
| **11. Architecture backend CAMTVET** | 13h30 – 14h30 | `jour-2/section-11-architecture-camtvet/` | Analyse comparative projet pédagogique vs CAMTVET (Express 4, Sequelize 6, MariaDB 10.6, JWT, Guards) |
| **12. Intégration Angular et API** | 14h30 – 16h00 | `jour-2/section-12-integration-angular/` | Backend Express avec **CORS** + frontend Angular minimaliste (`faq-frontend/`) connecté via `HttpClient` |
