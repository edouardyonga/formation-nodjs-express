// Section 12 : Backend Express avec CORS activé pour le frontend Angular (http://localhost:4200)
import express, { Request, Response } from "express";
import cors from "cors";
import faqRoutes from "./routes/faq.routes";
import { requestLogger } from "./middlewares/faq.middleware";
import { notFoundMiddleware, errorMiddleware } from "./middlewares/error.middleware";

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:4200";

// Autorise le frontend Angular à appeler notre API Express
app.use(
  cors({
    origin: corsOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(requestLogger);
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/faqs", faqRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
