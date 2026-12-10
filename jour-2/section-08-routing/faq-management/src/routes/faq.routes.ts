// Section 8 : Routing dédié avec express.Router() (GET, POST, PUT, DELETE + params + query)
import { Router, Request, Response } from "express";
import {
  getAllFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
} from "../services/faq.service";

const router = Router();

// GET /api/faqs ou GET /api/faqs?rubriqueId=1
router.get("/", async (req: Request, res: Response) => {
  try {
    const rubriqueQuery = req.query.rubriqueId;
    let rubriqueId: number | undefined;

    if (rubriqueQuery !== undefined) {
      rubriqueId = Number(rubriqueQuery);
      if (Number.isNaN(rubriqueId)) {
        res.status(400).json({ message: "Le paramètre rubriqueId doit être un nombre." });
        return;
      }
    }

    const faqs = await getAllFaqs(rubriqueId);
    res.status(200).json(faqs);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// GET /api/faqs/:id
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ message: "L'identifiant doit être un nombre." });
      return;
    }

    const faq = await getFaqById(id);
    if (!faq) {
      res.status(404).json({ message: `FAQ #${id} introuvable.` });
      return;
    }

    res.status(200).json(faq);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// POST /api/faqs
router.post("/", async (req: Request, res: Response) => {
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
    res.status(400).json({ message: (error as Error).message });
  }
});

// PUT /api/faqs/:id
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ message: "L'identifiant doit être un nombre." });
      return;
    }

    const { question, answer, rubriqueId } = req.body;
    const updated = await updateFaq(id, { question, answer, rubriqueId });

    if (!updated) {
      res.status(404).json({ message: `FAQ #${id} introuvable.` });
      return;
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
});

// DELETE /api/faqs/:id
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ message: "L'identifiant doit être un nombre." });
      return;
    }

    const deleted = await deleteFaq(id);
    if (!deleted) {
      res.status(404).json({ message: `FAQ #${id} introuvable.` });
      return;
    }

    res.status(200).json({ message: `FAQ #${id} supprimée.` });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

export default router;
