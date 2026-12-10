// Section 4 : Programmation asynchrone (Callbacks, Promises, async/await, try/catch)
// Projet fil rouge : FAQ Management

import {
  getFaqByIdCallback,
  getAllFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq,
} from "./services/faq.service";

// 1. Style Callback (historique)
function demoCallback(): void {
  console.log("=== 1. Démonstration Callback ===");
  getFaqByIdCallback(1, (error, faq) => {
    if (error) {
      console.error("Erreur (callback) :", error.message);
      return;
    }
    console.log("Résultat (callback) :", faq?.question);
  });
}

// 2. Style Promise avec .then() / .catch()
function demoPromise(): Promise<void> {
  console.log("\n=== 2. Démonstration Promise (.then/.catch) ===");
  return getFaqById(2)
    .then((faq) => {
      console.log("Résultat (Promise) :", faq.question);
    })
    .catch((error: Error) => {
      console.error("Erreur (Promise) :", error.message);
    });
}

// 3. Style moderne async / await + try / catch
async function demoAsyncAwait(): Promise<void> {
  console.log("\n=== 3. Démonstration async/await + try/catch ===");

  try {
    const created = await createFaq({
      question: "Qu'est-ce qu'une Promise ?",
      answer: "Un objet représentant le résultat futur (succès ou échec) d'une opération asynchrone.",
      rubriqueId: 2,
    });
    console.log("FAQ créée :", created);

    const updated = await updateFaq(created.id, { rubriqueId: 3 });
    console.log("FAQ modifiée :", updated);

    const all = await getAllFaqs();
    console.log(`Nombre total de FAQ : ${all.length}`);

    // Exemple de gestion d'erreur asynchrone (ID inexistant)
    console.log("\nTentative de lecture d'une FAQ inexistante (#99)...");
    await getFaqById(99);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Erreur capturée dans try/catch :", message);
  }

  // Suppression d'une FAQ existante
  try {
    await deleteFaq(1);
    console.log("\nFAQ #1 supprimée. FAQ restantes :", (await getAllFaqs()).map((f) => f.id));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Erreur suppression :", message);
  }
}

async function main(): Promise<void> {
  demoCallback();
  await demoPromise();
  await demoAsyncAwait();
}

main();
