// Builds the RAG knowledge base for the AI chatbot.
// Fetches every public page from the running dev/prod server, extracts the
// main text, chunks it, embeds each chunk with Gemini, and writes
// app/lib/site-knowledge.json.
//
// Usage:  node --env-file=.env.local scripts/build-knowledge.mjs
// (start `npm run dev` or `npm run start` first)

import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.env.KNOWLEDGE_BASE_URL || "http://localhost:3000";
const API_KEY = process.env.GEMINI_API_KEY;
const EMBED_MODEL = "gemini-embedding-001";

if (!API_KEY) {
  console.error("GEMINI_API_KEY missing — run with: node --env-file=.env.local scripts/build-knowledge.mjs");
  process.exit(1);
}

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/projects/Golden-Terra",
  "/projects/Magadha",
  "/projects/Golden-City",
  "/projects/Golden-Farm",
  "/projects/Green-Meadows",
  "/projects/Oxy-Flora",
  "/projects/Myscape-Songs-Of-The-Sun",
  "/projects/Prestige-Spring-Heights",
  "/projects/The-Prestige-City",
  "/projects/fortune-sonthalia-sky-villas",
  "/projects/SLN-Sundaram-Palm-Villas",
  "/projects/srinivasam-open-plots-kadthal",
  "/openplots",
  "/villas-houses",
  "/apartments",
  "/farmlands",
  "/blogs",
  "/blogs/open-plots-investment-guide",
  "/blogs/documents-to-check-before-buying-a-plot",
  "/blogs/plots-in-shadnagar-buying-guide",
  "/blogs/dtcp-rera-guide-for-plot-buyers",
  "/blogs/how-to-evaluate-property-location",
  "/blogs/first-time-plot-buyers-checklist",
  "/blogs/villas-vs-apartments-hyderabad",
  "/blogs/plot-loan-home-loan-guide-hyderabad",
  "/blogs/how-to-plan-property-site-visit",
  "/blogs/nri-property-buying-guide-hyderabad",
  "/contact",
  "/career",
  "/channel-partner",
  "/hmda-master-plan",
];

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMain(html) {
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  return htmlToText(m ? m[0] : html);
}

function chunkText(text, size = 1400, overlap = 200) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    let end = Math.min(start + size, text.length);
    if (end < text.length) {
      const boundary = text.lastIndexOf(". ", end);
      if (boundary > start + size * 0.6) end = boundary + 1;
    }
    chunks.push(text.slice(start, end).trim());
    if (end >= text.length) break;
    start = end - overlap;
  }
  return chunks.filter((c) => c.length > 120);
}

async function embed(texts) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${EMBED_MODEL}:batchEmbedContents?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requests: texts.map((t) => ({
            model: `models/${EMBED_MODEL}`,
            content: { parts: [{ text: t }] },
            outputDimensionality: 768,
          })),
        }),
      }
    );
    if (res.ok) {
      const data = await res.json();
      return data.embeddings.map((e) => e.values);
    }
    const body = await res.text();
    if (res.status === 429) {
      console.log("rate limited — waiting 65s");
      await new Promise((r) => setTimeout(r, 65000));
      continue;
    }
    throw new Error(`embed failed ${res.status}: ${body}`);
  }
  throw new Error("embed failed after retries");
}

const allChunks = [];

for (const route of ROUTES) {
  try {
    const res = await fetch(BASE + route);
    if (!res.ok) {
      console.warn(`skip ${route} (${res.status})`);
      continue;
    }
    const html = await res.text();
    const text = extractMain(html);
    const chunks = chunkText(text);
    for (const chunk of chunks) {
      allChunks.push({ source: route, text: chunk });
    }
    console.log(`${route}: ${chunks.length} chunks`);
  } catch (err) {
    console.warn(`skip ${route}: ${err.message}`);
  }
}

console.log(`total chunks: ${allChunks.length}`);

const embeddings = [];
const BATCH = 90;
for (let i = 0; i < allChunks.length; i += BATCH) {
  const batch = allChunks.slice(i, i + BATCH).map((c) => c.text);
  const vecs = await embed(batch);
  embeddings.push(...vecs);
  console.log(`embedded ${Math.min(i + BATCH, allChunks.length)}/${allChunks.length}`);
  if (i + BATCH < allChunks.length) {
    await new Promise((r) => setTimeout(r, 5000));
  }
}

const knowledge = allChunks.map((c, i) => ({
  source: c.source,
  text: c.text,
  embedding: embeddings[i],
}));

const outDir = join(ROOT, "app", "lib");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "site-knowledge.json"), JSON.stringify(knowledge));
console.log(`wrote app/lib/site-knowledge.json (${knowledge.length} chunks)`);
