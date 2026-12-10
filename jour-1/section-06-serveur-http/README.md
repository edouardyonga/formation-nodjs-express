# JOUR 1 — SECTION 6 : Serveur HTTP avec Node.js
**Horaire :** 14h30 – 16h00

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Expliquer le cycle requête / réponse du protocole HTTP (méthode, URL, en-têtes, corps, code de statut).
- Créer un serveur HTTP avec le module natif `http` de Node.js.
- Lire un corps de requête JSON sur un `POST` et renvoyer des réponses JSON avec les bons codes HTTP (`200`, `201`, `400`, `404`).

## B. Notions abordées
- Protocole HTTP : requêtes (`GET`, `POST`), URL, en-têtes (`Content-Type: application/json`), corps (body), réponses.
- Module natif `http` (`http.createServer`, `server.listen`).
- Objets `req` (`IncomingMessage`) et `res` (`ServerResponse`).
- Codes de réponse HTTP essentiels : `200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`.
- Lecture manuelle du flux de données (`req.on("data")`, `req.on("end")`) et parsing JSON (`JSON.parse` / `JSON.stringify`).

## C. Fichiers concernés
- `faq-management/src/server.ts` (créé — remplace le script CLI `src/index.ts` par un serveur HTTP natif).
- `faq-management/package.json` (modifié — `main`, `start` et `dev` pointent désormais vers `dist/server.js`).
- `faq-management/data/faqs.json` (repris de la Section 5).
- *(Inchangés : `src/models/faq.model.ts`, `src/services/faq.service.ts`, `tsconfig.json`, `.env.example`, `.gitignore`.)*

## D. Code source
Voir `faq-management/src/server.ts` et `faq-management/package.json`.

## E. Explication pédagogique
1. **Réutilisation directe de `faq.service.ts`** : aucune ligne de `faq.service.ts` n'a eu besoin d'être modifiée ! Notre séparation en modules porte déjà ses fruits.
2. **`sendJson(res, statusCode, data)`** : factorise l'en-tête `Content-Type: application/json; charset=utf-8` et la sérialisation `JSON.stringify(data)`.
3. **`readJsonBody(req)`** : en Node.js natif, le corps d'une requête `POST` arrive par morceaux (*chunks* / flux). On les concatène sur l'événement `"data"` puis on parse le JSON sur `"end"`.
4. **Routing manuel par `if (method === ... && url === ...)`** : fonctionne pour 2 ou 3 routes, mais devient vite répétitif dès qu'on veut gérer `PUT`, `DELETE`, les paramètres `:id` ou `?rubriqueId=`.

## F. Commandes d'exécution
Depuis `jour-1/section-06-serveur-http/faq-management/` :

```bash
# 1. Compiler et démarrer le serveur HTTP
npm run dev
```

Dans un second terminal (ou dans Postman / Thunder Client) :

```bash
# Consulter toutes les FAQ
curl http://localhost:3000/faqs

# Consulter une FAQ par ID
curl http://localhost:3000/faqs/1

# Ajouter une FAQ (POST JSON)
curl -X POST http://localhost:3000/faqs \
  -H "Content-Type: application/json" \
  -d '{"question":"Qu'\''est-ce qu'\''un code 201 ?","answer":"Il indique qu'\''une ressource a été créée.","rubriqueId":2}'
```

## G. Résultat attendu
- `GET http://localhost:3000/faqs` → `200 OK` + tableau JSON des FAQ.
- `GET http://localhost:3000/faqs/1` → `200 OK` + objet JSON de la FAQ `#1`.
- `POST http://localhost:3000/faqs` → `201 Created` + objet JSON créé (avec `"id": 3`, sauvegardé dans `data/faqs.json`).
- `GET http://localhost:3000/inconnu` → `404 Not Found` + `{ "message": "Route GET /inconnu non trouvée." }`.

## H. Exercice pratique (20 min)
1. Ajouter une route `GET /health` qui renvoie `200` avec `{ "status": "ok" }`.
2. Ajouter la gestion de `DELETE /faqs/:id` dans `src/server.ts` en appelant `deleteFaq(id)` depuis `faq.service.ts` (renvoyer `200` si supprimée, `404` si introuvable).
3. Tester `GET /health` et `DELETE /faqs/1` avec `curl`, Postman ou Thunder Client.

## I. Préparation de la suite
À la fin du Jour 1, notre serveur natif fonctionne mais demande beaucoup de code technique à la main :
- Lire le body JSON avec `req.on("data")` / `req.on("end")`.
- Découper les URLs avec `url.startsWith("/faqs/")`.
- Écrire `res.writeHead` + `JSON.stringify` partout.

Demain matin (**Jour 2 — Section 7 : Introduction à Express.js**), nous allons faire évoluer ce serveur vers **Express 4** pour supprimer toute cette plomberie manuelle.

## J. Éléments à présenter au formateur
- Faire volontairement remarquer la lourdeur de `readJsonBody(req)` et des `if (method === ... && url.startsWith(...))` : c'est la meilleure transition possible vers Express.js demain matin.
- Montrer qu'on n'a pas touché une seule ligne de `faq.service.ts` : l'architecture en couches isole déjà la logique métier du protocole HTTP.
- Rappeler `Ctrl + C` dans le terminal pour arrêter le serveur HTTP avant de modifier/recompiler.
