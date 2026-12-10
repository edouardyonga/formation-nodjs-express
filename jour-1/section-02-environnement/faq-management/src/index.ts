// Section 2 : Projet Node.js + TypeScript configuré (package.json & tsconfig.json)
// Projet fil rouge : FAQ Management

interface Faq {
  id: number;
  question: string;
  answer: string;
  rubriqueId: number;
}

const faqs: Faq[] = [
  {
    id: 1,
    question: "Qu'est-ce que Node.js ?",
    answer: "Un environnement d'exécution JavaScript côté serveur basé sur le moteur V8.",
    rubriqueId: 1,
  },
  {
    id: 2,
    question: "À quoi sert tsconfig.json ?",
    answer: "Il configure la compilation de TypeScript (src/) vers JavaScript (dist/).",
    rubriqueId: 1,
  },
];

function getAllFaqs(): Faq[] {
  return faqs;
}

function getFaqById(id: number): Faq | undefined {
  return faqs.find((faq) => faq.id === id);
}

function addFaq(question: string, answer: string, rubriqueId: number): Faq {
  const nextId = faqs.length > 0 ? Math.max(...faqs.map((f) => f.id)) + 1 : 1;
  const newFaq: Faq = { id: nextId, question, answer, rubriqueId };
  faqs.push(newFaq);
  return newFaq;
}

// Vérification de l'environnement Node.js (possible grâce à @types/node)
console.log(`Environnement prêt — Node.js ${process.version}`);

// Tests simples des fonctionnalités FAQ en mémoire
const created = addFaq(
  "Comment exécuter ce projet ?",
  "Avec npm run build pour compiler, puis npm start pour exécuter dist/index.js.",
  2
);
console.log("FAQ ajoutée :", created);

console.log("\nToutes les FAQ :", getAllFaqs());
console.log("\nFAQ #2 :", getFaqById(2));
