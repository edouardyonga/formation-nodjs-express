# JOUR 2 — SECTION 11 : Architecture backend CAMTVET
**Horaire :** 13h30 – 14h30

> **Note importante sur le document de référence** : le fichier *« Manuel de conception du backend CamTVET »* n'étant pas encore déposé dans le dossier `Formation/`, cette fiche s'appuie **strictement** sur les informations confirmées dans le cahier des charges de la formation. Aucun nom de fichier, d'endpoint ou de colonne non fourni n'a été inventé : les emplacements marqués **`[À compléter depuis le Manuel CAMTVET]`** pourront être complétés automatiquement dès que le manuel sera ajouté au dossier.

---

## A. Objectif pédagogique

À la fin de cette section, le participant est capable de :
- Reconnaître dans le backend réel **CAMTVET** toutes les notions pratiquées pendant la formation (Node.js 18, Express 4, routes, middlewares, controllers, services, modèles).
- Expliquer les briques supplémentaires propres à un projet de production (Sequelize 6, MySQL / MariaDB 10.6, DTO, Guards, authentification JWT, déploiement).
- Tracer le parcours complet d'une requête depuis le frontend Angular jusqu'à la base de données MariaDB/MySQL, en prenant le **module FAQ** comme fil conducteur.

---

## B. Notions abordées

### Stack technique réelle de CAMTVET
- **Runtime** : Node.js 18 (CommonJS)
- **Framework HTTP** : Express 4
- **ORM** : Sequelize 6
- **Base de données** : MySQL / MariaDB 10.6 en production
- **Frontend** : Angular

### Chapitres du Manuel de conception CAMTVET à exploiter en séance
- **Chapitre 3 — Architecture générale**
  - **Section 3.1 — Couches** : Routes, Middlewares & Guards, Controllers, Services, Models, DTO, Gestion des erreurs.
  - **Section 3.2 — Déploiement** : organisation de l'environnement de production Node.js 18 + MariaDB 10.6 *(détails d'infrastructure précis : `[À compléter depuis le Manuel CAMTVET — section 3.2]`)*.
  - **Section 3.5 — Sécurité et droits d'accès** : authentification JWT, middlewares/guards de contrôle d'accès *(rôles et permissions exacts : `[À compléter depuis le Manuel CAMTVET — section 3.5]`)*.
  - **Section 3.6 — Parcours d'une requête** : flux complet de bout en bout.
- **Chapitre 4 — Module FAQ et rubriques** : fichiers réels (`faq.routes.js`, `faq.controller.js`, `faq.service`, modèles associés aux tables `faqs` et `rubriques`) et endpoints documentés *(liste exacte des routes et schémas de tables : `[À compléter depuis le Manuel CAMTVET — chapitre 4]`)*.

---

## C. Fichiers concernés

Cette section est une **section d'analyse architecturale** (le code pédagogique de la Section 10 n'est pas modifié).
- `jour-2/section-11-architecture-camtvet/README.md` (cette fiche formateur complète).
- `jour-2/section-11-architecture-camtvet/comparatif-pedagogique-vs-camtvet.md` (support visuel projetable en salle : schémas + tableau comparatif).

---

## D. Schémas et comparatif de référence

### 1. Parcours complet d'une requête dans CAMTVET (Section 3.6)

```text
Frontend Angular (HttpClient)
       │  Requête HTTP (JSON + En-tête Authorization: Bearer <JWT>)
       ▼
Routes (ex: faq.routes.js)
       │  Associe URL + verbe HTTP
       ▼
Middlewares / Guards (Sécurité JWT, droits d'accès, validation)
       │  next() si autorisé et valide (sinon 401 / 403 / 400)
       ▼
Controller (ex: faq.controller.js)
       │  Lit req.params / req.query / req.body (DTO), appelle le service
       ▼
Service (ex: faq.service)
       │  Exécute la logique métier
       ▼
Sequelize 6 (Models : faqs, rubriques)
       │  Traduit les appels JS en requêtes SQL
       ▼
Base de données (MySQL / MariaDB 10.6)
       │  Retourne les enregistrements
       ▼
Réponse HTTP JSON (200 / 201 / 204 ou gestion centralisée d'erreurs)
       │
       ▼
Frontend Angular (mise à jour de l'interface)
```

### 2. Comparatif : Projet pédagogique FAQ vs Backend réel CAMTVET

| Couche / Aspect | Notre projet pédagogique (Section 10) | Backend réel CAMTVET |
|---|---|---|
| **Runtime & Framework** | Node.js 18 (CommonJS) + Express 4 | Node.js 18 + Express 4 |
| **Langage source** | TypeScript compilé en JS (`tsc` → `dist/`) | JavaScript (`faq.routes.js`, `faq.controller.js`...) `[À confirmer dans le manuel]` |
| **Routes** | `src/routes/faq.routes.ts` | `faq.routes.js` |
| **Middlewares / Guards** | `requestLogger`, `validateIdParam`, `validateCreateFaq`, `validateUpdateFaq` | Middlewares + Guards d'authentification **JWT** et contrôle des droits d'accès *(Section 3.5)* |
| **Controllers** | `src/controllers/faq.controller.ts` | `faq.controller.js` |
| **Services** | `src/services/faq.service.ts` | `faq.service` |
| **Modèles / Données** | `interface Faq` (`faq.model.ts`) | Modèles **Sequelize 6** mappés sur les tables `faqs` et `rubriques` *(Chapitre 4)* |
| **DTO** | Non séparés (validation sur `req.body`) | Objets **DTO** dédiés au formatage/contrat des entrées et sorties *(Section 3.1)* |
| **Persistance** | Fichier JSON (`data/faqs.json`) via `fs/promises` | Base relationnelle **MySQL / MariaDB 10.6** via **Sequelize 6** |
| **Relation Rubriques** | Champ simple `rubriqueId: number` | Table dédiée `rubriques` reliée à la table `faqs` via clé étrangère *(Chapitre 4)* |
| **Gestion des erreurs** | `HttpError` + `errorMiddleware` centralisé | Gestion centralisée des erreurs *(Section 3.1)* |
| **Endpoints FAQ documentés** | `/api/faqs` (`GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`) | `[À compléter avec les endpoints exacts du Chapitre 4 du Manuel CAMTVET]` |

---

## E. Explication pédagogique

1. **Pourquoi notre projet fil rouge a été conçu ainsi** :
   - Dès le Jour 1, nous avons ajouté `rubriqueId` dans `Faq` pour préparer directement la relation `faqs` ↔ `rubriques` de CAMTVET.
   - Le découpage `routes → middlewares → controllers → services → models` est **strictement le même squelette** que dans CAMTVET.
2. **Ce que Sequelize 6 remplace** :
   - Dans notre projet, `faq.service.ts` appelle `readFaqsFile()` / `writeFaqsFile()` sur `data/faqs.json`.
   - Dans CAMTVET, `faq.service` appelle les modèles **Sequelize 6** (`findAll`, `findByPk`, `create`, `update`, `destroy`) qui exécutent les requêtes SQL sur MySQL / MariaDB 10.6.
   - **Point clé** : ni `faq.routes.js` ni `faq.controller.js` n'ont besoin de connaître SQL ; seule la couche d'accès aux données change !
3. **Ce que les Guards & JWT ajoutent** :
   - Avant d'entrer dans `faq.controller.js` (notamment sur les routes d'administration : création, modification, suppression), un middleware/guard vérifie la présence et la validité du jeton **JWT** (`Authorization: Bearer <token>`) ainsi que les droits d'accès de l'utilisateur.
   - En cas d'échec, la requête est stoppée immédiatement (`401 Unauthorized` ou `403 Forbidden`) sans jamais atteindre le controller ni la base de données.
4. **Rôle des DTO (Data Transfer Objects)** :
   - Définissent précisément les données attendues en entrée ou exposées en sortie, afin de ne jamais exposer directement des colonnes internes sensibles de la base de données.

---

## F. Commandes / Activité en séance

Pas de commande serveur nouvelle ici : cette heure est une **séance d'analyse guidée** en ouvrant côte à côte :
1. Le dossier `jour-2/section-10-api-rest/faq-management/src/` dans VS Code.
2. Le **Manuel de conception du backend CamTVET** (Chapitre 3 et Chapitre 4).

---

## G. Résultat attendu

À l'issue de la séance, chaque apprenant sait :
- Situer chaque fichier de CAMTVET (`faq.routes.js`, `faq.controller.js`, `faq.service`, modèles `faqs`/`rubriques`) dans le schéma en couches.
- Expliquer sans hésitation la différence entre **notre persistance JSON** et **Sequelize + MariaDB**.
- Expliquer où intervient l'authentification **JWT** dans le cycle d'une requête.

---

## H. Exercice pratique (15 min — Atelier de lecture du Manuel CAMTVET)

En binôme, avec le *Manuel de conception du backend CamTVET* ouvert sur le Chapitre 3 et le Chapitre 4 :
1. Lister tous les endpoints documentés du **module FAQ** et noter lesquels sont publics (lecture) et lesquels sont protégés par JWT/Guards (écriture).
2. Pour l'endpoint de création d'une FAQ dans CAMTVET, tracer sur papier la séquence exacte des fichiers/couches traversés (de `faq.routes.js` jusqu'à la table `faqs`).
3. Identifier deux différences concrètes entre la table `faqs` réelle de CAMTVET (ex. relation `rubriques`, timestamps, colonnes supplémentaires) et notre interface pédagogique `Faq`.

---

## I. Préparation de la suite

Nous maîtrisons maintenant le côté backend (API REST + architecture CAMTVET). Il ne reste plus qu'à relier le tout au **frontend Angular** !
Dans la **Section 12 (Intégration Angular et API)**, nous allons :
- Activer **CORS** sur notre serveur Express (Section 10).
- Créer un service Angular utilisant `HttpClient` et un composant minimaliste connecté en direct à `http://localhost:3000/api/faqs`.

---

## J. Éléments à présenter au formateur

- **Avant la séance** : compléter les emplacements `[À compléter depuis le Manuel CAMTVET]` en ouvrant le manuel officiel (ou en le déposant dans `/Users/edouard/Desktop/Formation` pour que je mette à jour cette fiche automatiquement sans rien inventer).
- **Message rassurant pour les stagiaires** : un backend de production comme CAMTVET peut impressionner par son nombre de fichiers, mais **80 % de sa structure repose exactement sur ce qu'ils viennent de coder en 2 jours**.
- **Rappel de portée** : bien distinguer ce qui relève du projet pédagogique (sans BDD, sans JWT) de ce qui relève de CAMTVET en production (Sequelize 6, MariaDB 10.6, JWT, Guards, DTO).
