// Section 1 : Premier script TypeScript exécuté avec Node.js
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
    question: "Node.js exécute-t-il directement TypeScript ?",
    answer: "Non, avec Node.js 18 on compile d'abord TypeScript en JavaScript avec tsc.",
    rubriqueId: 1,
  },
];

function afficherFaqs(liste: Faq[]): void {
  console.log("=== Liste des FAQ (en mémoire) ===");
  for (const faq of liste) {
    console.log(`[#${faq.id}] (Rubrique ${faq.rubriqueId}) ${faq.question}`);
    console.log(`   -> ${faq.answer}`);
  }
}

// 1. Exécution synchrone (Call Stack)
console.log("1. Démarrage du script FAQ côté serveur");
afficherFaqs(faqs);

// 2. Démonstration simple de l'Event Loop (file d'attente asynchrone)
setTimeout(() => {
  console.log("3. [Event Loop] Tâche différée exécutée après le code synchrone");
}, 0);

console.log("2. Fin du code synchrone");
