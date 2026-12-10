import fs from "fs/promises";
import path from "path";
import { Faq } from "../models/faq.model";

// Résout le chemin absolu du fichier JSON à partir de la variable d'environnement DATA_FILE
function getDataFilePath(): string {
  const relativePath = process.env.DATA_FILE || "data/faqs.json";
  return path.resolve(process.cwd(), relativePath);
}

// Lit toutes les FAQ depuis le fichier JSON
async function readFaqsFile(): Promise<Faq[]> {
  const filePath = getDataFilePath();
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return JSON.parse(content) as Faq[];
  } catch (error) {
    // Si le fichier n'existe pas encore, on retourne une liste vide
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

// Écrit le tableau complet des FAQ dans le fichier JSON
async function writeFaqsFile(faqs: Faq[]): Promise<void> {
  const filePath = getDataFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(faqs, null, 2), "utf-8");
}

export async function getAllFaqs(): Promise<Faq[]> {
  return readFaqsFile();
}

export async function getFaqById(id: number): Promise<Faq | undefined> {
  const faqs = await readFaqsFile();
  return faqs.find((faq) => faq.id === id);
}

export async function createFaq(data: Omit<Faq, "id">): Promise<Faq> {
  if (!data.question.trim() || !data.answer.trim()) {
    throw new Error("Les champs 'question' et 'answer' sont obligatoires.");
  }

  const faqs = await readFaqsFile();
  const nextId = faqs.length > 0 ? Math.max(...faqs.map((f) => f.id)) + 1 : 1;

  const newFaq: Faq = {
    id: nextId,
    question: data.question.trim(),
    answer: data.answer.trim(),
    rubriqueId: data.rubriqueId,
  };

  faqs.push(newFaq);
  await writeFaqsFile(faqs);
  return newFaq;
}

export async function updateFaq(
  id: number,
  data: Partial<Omit<Faq, "id">>
): Promise<Faq | undefined> {
  const faqs = await readFaqsFile();
  const faq = faqs.find((item) => item.id === id);
  if (!faq) {
    return undefined;
  }

  if (data.question !== undefined) faq.question = data.question.trim();
  if (data.answer !== undefined) faq.answer = data.answer.trim();
  if (data.rubriqueId !== undefined) faq.rubriqueId = data.rubriqueId;

  await writeFaqsFile(faqs);
  return faq;
}

export async function deleteFaq(id: number): Promise<boolean> {
  const faqs = await readFaqsFile();
  const index = faqs.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  faqs.splice(index, 1);
  await writeFaqsFile(faqs);
  return true;
}
