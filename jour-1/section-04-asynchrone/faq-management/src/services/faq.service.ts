import { Faq } from "../models/faq.model";

const faqs: Faq[] = [
  {
    id: 1,
    question: "Qu'est-ce que Node.js ?",
    answer: "Un environnement d'exécution JavaScript côté serveur basé sur le moteur V8.",
    rubriqueId: 1,
  },
  {
    id: 2,
    question: "Pourquoi utiliser async/await ?",
    answer: "Pour écrire du code asynchrone lisible et gérer les erreurs avec try/catch.",
    rubriqueId: 1,
  },
];

// Simule un délai réseau ou disque (sans base de données ni API externe)
function simulateDelay(ms = 300): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// 1. Exemple pédagogique avec Callback (style historique Node.js : error-first callback)
export function getFaqByIdCallback(
  id: number,
  callback: (error: Error | null, faq?: Faq) => void
): void {
  setTimeout(() => {
    const found = faqs.find((item) => item.id === id);
    if (!found) {
      callback(new Error(`FAQ #${id} introuvable`));
      return;
    }
    callback(null, found);
  }, 200);
}

// 2. Version moderne basée sur Promises / async-await
export async function getAllFaqs(): Promise<Faq[]> {
  await simulateDelay(200);
  return [...faqs];
}

export async function getFaqById(id: number): Promise<Faq> {
  await simulateDelay(200);
  const found = faqs.find((item) => item.id === id);
  if (!found) {
    throw new Error(`FAQ #${id} introuvable`);
  }
  return found;
}

export async function createFaq(data: Omit<Faq, "id">): Promise<Faq> {
  await simulateDelay(250);

  if (!data.question.trim() || !data.answer.trim()) {
    throw new Error("Les champs 'question' et 'answer' sont obligatoires.");
  }

  const nextId = faqs.length > 0 ? Math.max(...faqs.map((f) => f.id)) + 1 : 1;
  const newFaq: Faq = {
    id: nextId,
    question: data.question.trim(),
    answer: data.answer.trim(),
    rubriqueId: data.rubriqueId,
  };
  faqs.push(newFaq);
  return newFaq;
}

export async function updateFaq(
  id: number,
  data: Partial<Omit<Faq, "id">>
): Promise<Faq> {
  await simulateDelay(200);
  const faq = faqs.find((item) => item.id === id);
  if (!faq) {
    throw new Error(`FAQ #${id} introuvable`);
  }

  if (data.question !== undefined) faq.question = data.question.trim();
  if (data.answer !== undefined) faq.answer = data.answer.trim();
  if (data.rubriqueId !== undefined) faq.rubriqueId = data.rubriqueId;

  return faq;
}

export async function deleteFaq(id: number): Promise<void> {
  await simulateDelay(200);
  const index = faqs.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new Error(`FAQ #${id} introuvable`);
  }
  faqs.splice(index, 1);
}
