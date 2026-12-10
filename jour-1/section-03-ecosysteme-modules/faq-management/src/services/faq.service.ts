import { Faq } from "../models/faq.model";

// Données conservées en mémoire (privées à ce module)
const faqs: Faq[] = [
  {
    id: 1,
    question: "Qu'est-ce que Node.js ?",
    answer: "Un environnement d'exécution JavaScript côté serveur basé sur le moteur V8.",
    rubriqueId: 1,
  },
  {
    id: 2,
    question: "À quoi sert package.json ?",
    answer: "Il décrit le projet, ses scripts npm et ses dépendances.",
    rubriqueId: 1,
  },
];

// Afficher toutes les FAQ
export function getAllFaqs(): Faq[] {
  return faqs;
}

// Consulter une FAQ par son identifiant
export function getFaqById(id: number): Faq | undefined {
  return faqs.find((faq) => faq.id === id);
}

// Ajouter une nouvelle FAQ
export function createFaq(data: Omit<Faq, "id">): Faq {
  const nextId = faqs.length > 0 ? Math.max(...faqs.map((f) => f.id)) + 1 : 1;
  const newFaq: Faq = {
    id: nextId,
    question: data.question,
    answer: data.answer,
    rubriqueId: data.rubriqueId,
  };
  faqs.push(newFaq);
  return newFaq;
}

// Modifier une FAQ existante
export function updateFaq(id: number, data: Partial<Omit<Faq, "id">>): Faq | undefined {
  const faq = faqs.find((item) => item.id === id);
  if (!faq) {
    return undefined;
  }

  if (data.question !== undefined) faq.question = data.question;
  if (data.answer !== undefined) faq.answer = data.answer;
  if (data.rubriqueId !== undefined) faq.rubriqueId = data.rubriqueId;

  return faq;
}

// Supprimer une FAQ
export function deleteFaq(id: number): boolean {
  const index = faqs.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }
  faqs.splice(index, 1);
  return true;
}
