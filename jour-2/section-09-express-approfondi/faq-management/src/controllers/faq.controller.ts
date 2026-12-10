import { Request, Response, NextFunction } from "express";
import * as faqService from "../services/faq.service";
import { HttpError } from "../middlewares/error.middleware";

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    let rubriqueId: number | undefined;

    if (req.query.rubriqueId !== undefined) {
      rubriqueId = Number(req.query.rubriqueId);
      if (Number.isNaN(rubriqueId)) {
        throw new HttpError(400, "Le paramètre 'rubriqueId' doit être un nombre.");
      }
    }

    const faqs = await faqService.getAllFaqs(rubriqueId);
    res.status(200).json(faqs);
  } catch (error) {
    next(error);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new HttpError(400, "L'identifiant doit être un nombre.");
    }

    const faq = await faqService.getFaqById(id);
    if (!faq) {
      throw new HttpError(404, `FAQ #${id} introuvable.`);
    }

    res.status(200).json(faq);
  } catch (error) {
    next(error);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { question, answer, rubriqueId } = req.body;
    const created = await faqService.createFaq({ question, answer, rubriqueId });
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new HttpError(400, "L'identifiant doit être un nombre.");
    }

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

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      throw new HttpError(400, "L'identifiant doit être un nombre.");
    }

    const deleted = await faqService.deleteFaq(id);
    if (!deleted) {
      throw new HttpError(404, `FAQ #${id} introuvable.`);
    }

    res.status(200).json({ message: `FAQ #${id} supprimée.` });
  } catch (error) {
    next(error);
  }
}
