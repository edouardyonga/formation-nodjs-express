# JOUR 2 — SECTION 12 : Intégration Angular et API
**Horaire :** 14h30 – 16h00

## A. Objectif pédagogique
À la fin de cette section, le participant est capable de :
- Configurer **CORS** côté Express.js pour autoriser les appels depuis un frontend Angular (`http://localhost:4200`).
- Créer un service Angular utilisant `HttpClient` (`GET`, `POST`, `PUT`, `DELETE`) typé avec l'interface `Faq`.
- Connecter un composant Angular minimaliste à notre API Express et gérer les réponses et les erreurs réseau/HTTP.

## B. Notions abordées
- Requête HTTP entre deux origines différentes : `http://localhost:4200` (Angular) → `http://localhost:3000` (Express).
- Politique **CORS** (Cross-Origin Resource Sharing) et configuration du middleware `cors` côté Express.
- Configuration de `HttpClient` dans Angular (`provideHttpClient()` dans `app.config.ts`).
- Définition d'une interface partagée (`Faq`) et création d'un service Angular (`FaqService`).
- Appels `http.get<Faq[]>`, `http.post<Faq>`, `http.put<Faq>`, `http.delete<void>` et souscription (`subscribe({ next, error })`).
- Gestion des erreurs (`HttpErrorResponse`) et affichage dans le composant.

## C. Fichiers concernés

### Backend (`jour-2/section-12-integration-angular/faq-management/`)
- `package.json` (modifié — ajout de `cors` dans `dependencies` et `@types/cors` dans `devDependencies`).
- `.env.example` (modifié — ajout de `CORS_ORIGIN=http://localhost:4200`).
- `src/app.ts` (modifié — activation du middleware `cors(...)` avant les routes).

### Frontend Angular minimaliste (`jour-2/section-12-integration-angular/faq-frontend/`)
- `src/app/app.config.ts` — enregistrement de `provideHttpClient()`.
- `src/app/models/faq.model.ts` — interface `Faq` identique au backend.
- `src/app/services/faq.service.ts` — appels `GET`, `POST`, `PUT`, `DELETE` vers `http://localhost:3000/api/faqs`.
- `src/app/app.component.ts` / `.html` / `.css` — formulaire d'ajout/édition et liste des FAQ avec bouton supprimer.

## D. Code source
Voir les fichiers complets dans `faq-management/src/app.ts` et `faq-frontend/src/app/`.

## E. Explication pédagogique
1. **Pourquoi CORS est indispensable ?** Le navigateur bloque par sécurité les appels JavaScript faits depuis `http://localhost:4200` vers `http://localhost:3000` (ports différents = origines différentes), sauf si le serveur Express renvoie l'en-tête `Access-Control-Allow-Origin: http://localhost:4200`. Le middleware `cors()` gère cet en-tête et les requêtes préliminaires (`OPTIONS`).
2. **Même modèle TypeScript des deux côtés** : l'interface `Faq` (`id`, `question`, `answer`, `rubriqueId`) est identique côté Express et côté Angular — c'est l'un des grands atouts d'une stack Fullstack TypeScript.
3. **Séparation des rôles côté Angular** :
   - `FaqService` encapsule tous les appels `HttpClient`.
   - `AppComponent` gère l'affichage, le formulaire et les messages d'erreur (`err.status === 0` si le backend est éteint ou si CORS bloque, `err.error?.message` pour nos erreurs `400`/`404` Express).

## F. Commandes d'exécution

### Terminal 1 — Démarrer l'API Express (avec CORS)
```bash
cd jour-2/section-12-integration-angular/faq-management
npm install
npm run dev
```
Le backend écoute sur `http://localhost:3000`.

### Terminal 2 — Démarrer l'application Angular
```bash
cd jour-2/section-12-integration-angular/faq-frontend
npm install
npm start
```
Ouvrir ensuite **`http://localhost:4200`** dans le navigateur.

## G. Résultat attendu
1. Au chargement de `http://localhost:4200`, la liste des 3 FAQ s'affiche (appel `GET /api/faqs` visible dans l'onglet **Network** des DevTools).
2. Remplir le formulaire et cliquer sur **Ajouter** déclenche `POST /api/faqs` (`201`) : la FAQ apparaît immédiatement dans la liste et est persistée dans `faq-management/data/faqs.json`.
3. Cliquer sur **Modifier**, changer la réponse et cliquer sur **Enregistrer** déclenche `PUT /api/faqs/:id` (`200`).
4. Cliquer sur **Supprimer** déclenche `DELETE /api/faqs/:id` (`204`) et retire la FAQ de la liste et du fichier JSON.

## H. Exercice pratique (20 min)
1. **Démonstration CORS** : commenter temporairement `app.use(cors(...))` dans `faq-management/src/app.ts`, redémarrer le backend, recharger `http://localhost:4200` et observer l'erreur CORS dans la console du navigateur. Réactiver ensuite CORS.
2. **Filtre par rubrique dans Angular** : ajouter un champ `<input type="number">` ou un `<select>` de filtre par `rubriqueId` dans `AppComponent` et appeler `GET /api/faqs?rubriqueId=...` depuis `FaqService.getAll(rubriqueId?: number)`.

## I. Clôture de la formation
En 2 jours, le même projet fil rouge **FAQ Management** est passé par toutes les étapes d'une application Fullstack moderne :
`TypeScript/Node.js` → `Modules` → `Asynchrone` → `fs/path/process` → `Serveur HTTP` → `Express 4` → `Architecture en couches + API REST` → `Rapprochement CAMTVET` → `Client Angular (HttpClient + CORS)`.

## J. Éléments à présenter au formateur
- Garder l'onglet **Réseau (Network / Fetch/XHR)** des DevTools Chrome ouvert pendant toute la démonstration : les apprenants voient en direct chaque `GET`, `POST`, `PUT`, `DELETE`, les requêtes `OPTIONS` (preflight CORS), les statuts `200`/`201`/`204`, et le JSON échangé.
- Couper volontairement le serveur Express 10 secondes pour montrer la gestion propre de l'erreur `status === 0` dans l'interface Angular.
- Faire un dernier parallèle avec CAMTVET : sur le projet réel, le `FaqService` Angular fonctionne exactement pareil, avec en plus un `HttpInterceptor` qui ajoute l'en-tête `Authorization: Bearer <token>` pour passer les Guards JWT !
