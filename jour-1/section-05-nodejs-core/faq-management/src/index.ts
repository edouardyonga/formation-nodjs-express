// Section 5 : Modules natifs Node.js (fs/promises, path, process) & variables d'environnement
// Projet fil rouge : FAQ Management

import "dotenv/config";
import path from "path";
import { getAllFaqs, createFaq, getFaqById } from "./services/faq.service";

async function main(): Promise<void> {
  // 1. Informations sur le processus et l'environnement (module global process)
  const appEnv = process.env.APP_ENV || "development";
  const dataFile = process.env.DATA_FILE || "data/faqs.json";

  console.log("=== Informations du processus Node.js ===");
  console.log("Version Node.js :", process.version);
  console.log("Système         :", process.platform);
  console.log("PID             :", process.pid);
  console.log("Dossier courant :", process.cwd());
  console.log("Environnement   :", appEnv);
  console.log("Fichier JSON    :", path.resolve(process.cwd(), dataFile));

  // 2. Lecture des FAQ existantes depuis data/faqs.json
  console.log("\n=== FAQ lues depuis le fichier JSON ===");
  const before = await getAllFaqs();
  console.log(`Nombre initial de FAQ : ${before.length}`);

  // 3. Ajout d'une nouvelle FAQ et sauvegarde sur disque
  const created = await createFaq({
    question: "À quoi sert le module path ?",
    answer: "Il construit des chemins de fichiers compatibles Windows, macOS et Linux.",
    rubriqueId: 2,
  });
  console.log("\nFAQ ajoutée et sauvegardée :", created);

  // 4. Relecture depuis le fichier pour prouver la persistance
  const reloaded = await getFaqById(created.id);
  console.log("\nFAQ relue depuis data/faqs.json :", reloaded);
}

main().catch((error) => {
  console.error("Erreur fatale :", error);
  process.exit(1);
});
