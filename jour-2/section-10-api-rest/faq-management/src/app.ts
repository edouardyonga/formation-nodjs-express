// Section 10 : API REST FAQ Management complète
import express, { Request, Response } from "express";
import faqRoutes from "./routes/faq.routes";
import { requestLogger } from "./middlewares/faq.middleware";
import { notFoundMiddleware, errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(requestLogger);
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/faqs", faqRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
