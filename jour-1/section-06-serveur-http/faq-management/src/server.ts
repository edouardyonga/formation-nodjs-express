// Section 6 : Serveur HTTP natif avec Node.js (module http)
// Projet fil rouge : FAQ Management

import "dotenv/config";
import http, { IncomingMessage, ServerResponse } from "http";
import { getAllFaqs, getFaqById, createFaq } from "./services/faq.service";

const PORT = Number(process.env.PORT) || 3000;

// Envoie une réponse JSON avec le code HTTP approprié
function sendJson(res: ServerResponse, statusCode: number, data: unknown): void {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

// Lit le corps (body) d'une requête HTTP et le convertit en objet JSON
function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let rawBody = "";

    req.on("data", (chunk) => {
      rawBody += chunk.toString();
    });

    req.on("end", () => {
      if (!rawBody) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(rawBody));
      } catch {
        reject(new Error("Le corps de la requête n'est pas un JSON valide."));
      }
    });

    req.on("error", (err) => reject(err));
  });
}

const server = http.createServer(async (req, res) => {
  const method = req.method || "GET";
  const url = req.url || "/";

  console.log(`[HTTP] ${method} ${url}`);

  try {
    // GET /faqs -> liste de toutes les FAQ
    if (method === "GET" && url === "/faqs") {
      const faqs = await getAllFaqs();
      sendJson(res, 200, faqs);
      return;
    }

    // GET /faqs/:id -> consulter une FAQ par son identifiant
    if (method === "GET" && url.startsWith("/faqs/")) {
      const id = Number(url.replace("/faqs/", ""));
      if (Number.isNaN(id)) {
        sendJson(res, 400, { message: "Identifiant invalide." });
        return;
      }

      const faq = await getFaqById(id);
      if (!faq) {
        sendJson(res, 404, { message: `FAQ #${id} introuvable.` });
        return;
      }

      sendJson(res, 200, faq);
      return;
    }

    // POST /faqs -> ajouter une nouvelle FAQ
    if (method === "POST" && url === "/faqs") {
      const body = await readJsonBody(req);
      const { question, answer, rubriqueId } = body;

      if (
        typeof question !== "string" ||
        typeof answer !== "string" ||
        typeof rubriqueId !== "number"
      ) {
        sendJson(res, 400, {
          message: "Champs requis : question (string), answer (string), rubriqueId (number).",
        });
        return;
      }

      const created = await createFaq({ question, answer, rubriqueId });
      sendJson(res, 201, created);
      return;
    }

    // Toute autre route -> 404
    sendJson(res, 404, { message: `Route ${method} ${url} non trouvée.` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur interne du serveur.";
    sendJson(res, 400, { message });
  }
});

server.listen(PORT, () => {
  console.log(`Serveur HTTP natif démarré sur http://localhost:${PORT}`);
});
