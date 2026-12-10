// Section 9 : Architecture complète en couches (middlewares -> routes -> controllers -> services)
import express, { Request, Response } from "express";
import faqRoutes from "./routes/faq.routes";
import { requestLogger } from "./middlewares/faq.middleware";
import { notFoundMiddleware, errorMiddleware } from "./middlewares/error.middleware";

const app = express();

// 1. Middlewares globaux
app.use(requestLogger);
app.use(express.json());

// 2. Routes métier
app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "API FAQ Management - Section 9 (Architecture en couches)" });
});
app.use("/api/faqs", faqRoutes);

// 3. Gestion des routes inconnues (404) et des erreurs centralisées (toujours en dernier)
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
