import { Request, Response, NextFunction } from "express";
import { HttpError } from "./error.middleware";

// Middleware personnalisé : journalise chaque requête HTTP entrante
export function requestLogger(req: Request, _res: Response, next: NextFunction): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next(); // Passe la main au middleware ou à la route suivante
}

// Middleware de validation pour la création d'une FAQ (POST /api/faqs)
export function validateCreateFaq(req: Request, _res: Response, next: NextFunction): void {
  const { question, answer, rubriqueId } = req.body;

  if (typeof question !== "string" || !question.trim()) {
    next(new HttpError(400, "Le champ 'question' est obligatoire (chaîne non vide)."));
    return;
  }

  if (typeof answer !== "string" || !answer.trim()) {
    next(new HttpError(400, "Le champ 'answer' est obligatoire (chaîne non vide)."));
    return;
  }

  if (typeof rubriqueId !== "number" || Number.isNaN(rubriqueId) || rubriqueId <= 0) {
    next(new HttpError(400, "Le champ 'rubriqueId' doit être un nombre positif."));
    return;
  }

  next();
}
