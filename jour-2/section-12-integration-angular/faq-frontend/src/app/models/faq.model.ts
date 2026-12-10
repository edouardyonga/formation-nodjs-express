// Même contrat de données que src/models/faq.model.ts côté backend Express
export interface Faq {
  id: number;
  question: string;
  answer: string;
  rubriqueId: number;
}
