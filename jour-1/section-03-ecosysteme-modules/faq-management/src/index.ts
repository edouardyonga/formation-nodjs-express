// Section 3 : Organisation en modules (models + services + point d'entrée)
// Projet fil rouge : FAQ Management

import {
  getAllFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
} from "./services/faq.service";

console.log("=== 1. Liste initiale des FAQ ===");
console.log(getAllFaqs());

console.log("\n=== 2. Ajout d'une nouvelle FAQ ===");
const created = createFaq({
  question: "Quelle est la différence entre dependencies et devDependencies ?",
  answer: "dependencies sert à l'exécution (ex: express), devDependencies uniquement au développement (ex: typescript).",
  rubriqueId: 2,
});
console.log("Créée :", created);

console.log("\n=== 3. Consultation de la FAQ #3 ===");
console.log(getFaqById(created.id));

console.log("\n=== 4. Modification de la FAQ #2 ===");
const updated = updateFaq(2, {
  answer: "Il centralise les métadonnées, les scripts et les dépendances du projet Node.js.",
});
console.log("Modifiée :", updated);

console.log("\n=== 5. Suppression de la FAQ #1 ===");
console.log("Suppression réussie ?", deleteFaq(1));

console.log("\n=== 6. Liste finale des FAQ ===");
console.log(getAllFaqs());
