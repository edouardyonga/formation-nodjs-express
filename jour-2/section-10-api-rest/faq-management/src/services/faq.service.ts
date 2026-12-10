import fs from "fs/promises";
import path from "path";
import { Faq } from "../models/faq.model";

export interface FaqFilters {
  rubriqueId?: number;
  search?: string;
}

// File d'attente simple pour sérialiser les accès au fichier JSON en cas de requêtes parallèles
let fileQueue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const next = fileQueue.then(task, task);
  fileQueue = next.catch(() => {});
  return next;
}

function getDataFilePath(): string {
  const relativePath = process.env.DATA_FILE || "data/faqs.json";
  return path.resolve(process.cwd(), relativePath);
}

async function readFaqsFile(): Promise<Faq[]> {
  const filePath = getDataFilePath();
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return JSON.parse(content) as Faq[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

// Écriture atomique (fichier temporaire puis renommage) pour ne jamais laisser un JSON partiel
async function writeFaqsFile(faqs: Faq[]): Promise<void> {
  const filePath = getDataFilePath();
  const dir = path.dirname(filePath);
  const tempPath = path.join(dir, `.faqs-${Date.now()}-${Math.random().toString(16).slice(2)}.tmp`);

  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(tempPath, JSON.stringify(faqs, null, 2), "utf-8");
  await fs.rename(tempPath, filePath);
}

// Liste toutes les FAQ avec filtrage optionnel par rubriqueId et recherche texte
export function getAllFaqs(filters: FaqFilters = {}): Promise<Faq[]> {
  return enqueue(async () => {
    let faqs = await readFaqsFile();

    if (filters.rubriqueId !== undefined) {
      faqs = faqs.filter((faq) => faq.rubriqueId === filters.rubriqueId);
    }

    if (filters.search) {
      const term = filters.search.toLowerCase();
      faqs = faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(term) ||
          faq.answer.toLowerCase().includes(term)
      );
    }

    return faqs;
  });
}

export function getFaqById(id: number): Promise<Faq | undefined> {
  return enqueue(async () => {
    const faqs = await readFaqsFile();
    return faqs.find((faq) => faq.id === id);
  });
}

export function createFaq(data: Omit<Faq, "id">): Promise<Faq> {
  return enqueue(async () => {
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
  });
}

export function updateFaq(
  id: number,
  data: Partial<Omit<Faq, "id">>
): Promise<Faq | undefined> {
  return enqueue(async () => {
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
  });
}

export function deleteFaq(id: number): Promise<boolean> {
  return enqueue(async () => {
    const faqs = await readFaqsFile();
    const index = faqs.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }

    faqs.splice(index, 1);
    await writeFaqsFile(faqs);
    return true;
  });
}
