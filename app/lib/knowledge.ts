import knowledgeData from "./site-knowledge.json";

export type KnowledgeChunk = {
  source: string;
  text: string;
  embedding: number[];
};

export const knowledgeChunks = knowledgeData as KnowledgeChunk[];

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-10);
}

export function retrieveChunks(
  queryEmbedding: number[],
  limit = 6,
  minScore = 0.55
): { source: string; text: string; score: number }[] {
  return knowledgeChunks
    .map((chunk) => ({
      source: chunk.source,
      text: chunk.text,
      score: cosineSimilarity(queryEmbedding, chunk.embedding),
    }))
    .filter((c) => c.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
