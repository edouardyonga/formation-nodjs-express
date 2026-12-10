import { Request, Response, NextFunction } from "express";
import * as faqService from "../services/faq.service";
import { HttpError } from "../middlewares/error.middleware";

// GET /api/faqs?rubriqueId=1&search=node
export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    let rubriqueId: number | undefined;
    if (req.query.rubriqueId !== undefined) {
      rubriqueId = Number(req.query.rubriqueId);
      if (!Number.isInteger(rubriqueId) || rubriqueId <= 0) {
        throw new HttpError(400, "Le paramètre 'rubriqueId' doit être un entier positif.");
      }
    }

    const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;

    const faqs = await faqService.getAllFaqs({ rubriqueId, search });
    res.status(200).json(faqs);
  } catch (error) {
    next(error);
  }
}

// GET /api/faqs/:id
export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    const faq = await faqService.getFaqById(id);

    if (!faq) {
      throw new HttpError(404, `FAQ #${id} introuvable.`);
    }

    res.status(200).json(faq);
  } catch (error) {
    next(error);
  }
}

// POST /api/faqs
export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { question, answer, rubriqueId } = req.body;
    const created = await faqService.createFaq({ question, answer, rubriqueId });
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
}

// PUT /api/faqs/:id
export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    const { question, answer, rubriqueId } = req.body;
    const updated = await faqService.updateFaq(id, { question, answer, rubriqueId });

    if (!updated) {
      throw new HttpError(404, `FAQ #${id} introuvable.`);
    }

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
}

// DELETE /api/faqs/:id -> 204 No Content (standard REST)
export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    const deleted = await faqService.deleteFaq(id);

    if (!deleted) {
      throw new HttpError(404, `FAQ #${id} introuvable.`);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
