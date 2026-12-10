import { Router } from "express";
import * as faqController from "../controllers/faq.controller";
import {
  validateIdParam,
  validateCreateFaq,
  validateUpdateFaq,
} from "../middlewares/faq.middleware";

const router = Router();

router.get("/", faqController.getAll);
router.get("/:id", validateIdParam, faqController.getById);
router.post("/", validateCreateFaq, faqController.create);
router.put("/:id", validateIdParam, validateUpdateFaq, faqController.update);
router.delete("/:id", validateIdParam, faqController.remove);

export default router;
