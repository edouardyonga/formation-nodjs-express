// Section 9 : Routes épurées -> associe uniquement chaque endpoint à ses middlewares et son controller
import { Router } from "express";
import * as faqController from "../controllers/faq.controller";
import { validateCreateFaq } from "../middlewares/faq.middleware";

const router = Router();

router.get("/", faqController.getAll);
router.get("/:id", faqController.getById);
router.post("/", validateCreateFaq, faqController.create);
router.put("/:id", faqController.update);
router.delete("/:id", faqController.remove);

export default router;
