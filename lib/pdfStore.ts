// lib/pdfStore.ts
import fs from 'fs-extra';
import path from 'path';

export type VectorItem = { id: string; text: string; embedding: number[]; meta?: any };
const FILE = path.join(process.cwd(), 'data', 'vector_store.json');

export async function loadStore(): Promise<VectorItem[]> {
  try {
    if (await fs.pathExists(FILE)) return await fs.readJSON(FILE);
  } catch (e) { console.error(e) }
  return [];
}
export async function saveStore(items: VectorItem[]) {
  await fs.outputJSON(FILE, items);
}
export function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-10);
}
