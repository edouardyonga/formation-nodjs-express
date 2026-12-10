# Support visuel — De notre API pédagogique au backend CAMTVET

> **Référence** : *Manuel de conception du backend CamTVET* — Chapitre 3 (sections 3.1, 3.2, 3.5, 3.6) et Chapitre 4 (Module FAQ et rubriques).

## 1. Parcours d'une requête dans CAMTVET (Section 3.6)

```mermaid
flowchart LR
    A["Frontend Angular<br/>(HttpClient)"] --> B["Routes<br/>(faq.routes.js)"]
    B --> C["Middlewares & Guards<br/>(JWT / Droits / Validation)"]
    C --> D["Controller<br/>(faq.controller.js)"]
    D --> E["Service<br/>(faq.service)"]
    E --> F["Models Sequelize 6<br/>(faqs & rubriques)"]
    F --> G[("MySQL / MariaDB 10.6")]
    G --> F --> E --> D --> A
```

## 2. Correspondance directe fichier par fichier (Module FAQ)

```mermaid
flowchart TD
    subgraph PEDA["Projet pédagogique (Section 10)"]
        P1["src/routes/faq.routes.ts"]
        P2["src/middlewares/faq.middleware.ts"]
        P3["src/controllers/faq.controller.ts"]
        P4["src/services/faq.service.ts"]
        P5["src/models/faq.model.ts + data/faqs.json"]
        P6["src/middlewares/error.middleware.ts"]
        P1 --> P2 --> P3 --> P4 --> P5
    end

    subgraph CAM["Backend réel CAMTVET"]
        C1["faq.routes.js"]
        C2["Middlewares & Guards (JWT / Rôles)"]
        C3["faq.controller.js (+ DTO)"]
        C4["faq.service"]
        C5["Models Sequelize 6 (faqs, rubriques) + MariaDB 10.6"]
        C6["Gestion centralisée des erreurs"]
        C1 --> C2 --> C3 --> C4 --> C5
    end

    P1 -.-> C1
    P2 -.-> C2
    P3 -.-> C3
    P4 -.-> C4
    P5 -.-> C5
    P6 -.-> C6
```

## 3. Fiche à compléter en séance avec le Manuel CAMTVET

| Élément à relever dans le manuel | Section du manuel | Notes / Valeurs documentées |
|---|---|---|
| Endpoints exacts du module FAQ | Chapitre 4 | `[À compléter depuis le Manuel CAMTVET]` |
| Colonnes des tables `faqs` et `rubriques` | Chapitre 4 | `[À compléter depuis le Manuel CAMTVET]` |
| Guards / Rôles JWT appliqués aux FAQ | Section 3.5 | `[À compléter depuis le Manuel CAMTVET]` |
| Architecture de déploiement production | Section 3.2 | `[À compléter depuis le Manuel CAMTVET]` |
