// Modèle de données d'une FAQ (partagé entre tous les modules du projet)

export interface Faq {
  id: number;
  question: string;
  answer: string;
  rubriqueId: number;
}
