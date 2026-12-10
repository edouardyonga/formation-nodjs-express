// Section 8 : app.ts allégé grâce au routeur dédié src/routes/faq.routes.ts
import express, { Request, Response } from "express";
import faqRoutes from "./routes/faq.routes";

const app = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "API FAQ Management - Section 8 (Routing)" });
});

// Montage du routeur FAQ sous le préfixe /api/faqs
app.use("/api/faqs", faqRoutes);

// Route 404 par défaut
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} non trouvée.` });
});

export default app;
