// Section 7 : Application Express.js 4 (remplace le serveur HTTP natif de la Section 6)
// Projet fil rouge : FAQ Management

import express, { Request, Response } from "express";
import { getAllFaqs, createFaq } from "./services/faq.service";

const app = express();

// Middleware intégré d'Express pour parser automatiquement le JSON dans req.body
app.use(express.json());

// Route d'accueil / santé
app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Bienvenue sur l'API FAQ Management (Express 4)",
    endpoints: ["GET /api/faqs", "POST /api/faqs"],
  });
});

// Lister toutes les FAQ
app.get("/api/faqs", async (_req: Request, res: Response) => {
  try {
    const faqs = await getAllFaqs();
    res.status(200).json(faqs);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur serveur";
    res.status(500).json({ message });
  }
});

// Ajouter une nouvelle FAQ
app.post("/api/faqs", async (req: Request, res: Response) => {
  try {
    const { question, answer, rubriqueId } = req.body;

    if (
      typeof question !== "string" ||
      typeof answer !== "string" ||
      typeof rubriqueId !== "number"
    ) {
      res.status(400).json({
        message: "Champs requis : question (string), answer (string), rubriqueId (number).",
      });
      return;
    }

    const created = await createFaq({ question, answer, rubriqueId });
    res.status(201).json(created);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur serveur";
    res.status(400).json({ message });
  }
});

export default app;
