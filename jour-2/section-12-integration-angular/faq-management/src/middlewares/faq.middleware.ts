import { Request, Response, NextFunction } from "express";
import { HttpError } from "./error.middleware";

export function requestLogger(req: Request, _res: Response, next: NextFunction): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
}

// Vérifie que le paramètre de route :id est bien un entier positif
export function validateIdParam(req: Request, _res: Response, next: NextFunction): void {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    next(new HttpError(400, "Le paramètre 'id' doit être un entier positif."));
    return;
  }
  next();
}

// Validation complète du corps pour POST /api/faqs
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

  if (typeof rubriqueId !== "number" || !Number.isInteger(rubriqueId) || rubriqueId <= 0) {
    next(new HttpError(400, "Le champ 'rubriqueId' doit être un entier positif."));
    return;
  }

  next();
}

// Validation du corps pour PUT /api/faqs/:id (au moins un champ modifiable)
export function validateUpdateFaq(req: Request, _res: Response, next: NextFunction): void {
  const { question, answer, rubriqueId } = req.body;

  if (question === undefined && answer === undefined && rubriqueId === undefined) {
    next(
      new HttpError(
        400,
        "Au moins un champ à modifier est requis ('question', 'answer' ou 'rubriqueId')."
      )
    );
    return;
  }

  if (question !== undefined && (typeof question !== "string" || !question.trim())) {
    next(new HttpError(400, "Le champ 'question' doit être une chaîne non vide."));
    return;
  }

  if (answer !== undefined && (typeof answer !== "string" || !answer.trim())) {
    next(new HttpError(400, "Le champ 'answer' doit être une chaîne non vide."));
    return;
  }

  if (
    rubriqueId !== undefined &&
    (typeof rubriqueId !== "number" || !Number.isInteger(rubriqueId) || rubriqueId <= 0)
  ) {
    next(new HttpError(400, "Le champ 'rubriqueId' doit être un entier positif."));
    return;
  }

  next();
}
