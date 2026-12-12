/*
 * Saves every content collection from the backend into src/data/content-snapshot.json.
 * The site only uses this file when the backend can't be reached and nothing is cached yet.
 * Runs before every build (prebuild); run it yourself with `npm run snapshot`.
 * If the backend is unreachable the existing file is kept unchanged.
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../src/data/content-snapshot.json", import.meta.url);
/* same default as src/lib/api-base.ts */
const base = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "https://portfolio-backend-five-kappa.vercel.app").replace(/\/+$/, "");
const current = JSON.parse(readFileSync(FILE, "utf8"));

if (!base) {
  console.log("snapshot: API_URL is not set, keeping the existing snapshot");
  process.exit(0);
}

try {
  const next = {};
  for (const key of Object.keys(current)) {
    const res = await fetch(`${base}/api/content/${key}`, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`${key}: HTTP ${res.status}`);
    const { items } = await res.json();
    if (!Array.isArray(items)) throw new Error(`${key}: no items`);
    next[key] = items;
  }
  writeFileSync(FILE, JSON.stringify(next, null, 2) + "\n");
  console.log(`snapshot: saved ${Object.keys(next).length} collections from ${base}`);
} catch (err) {
  console.log(`snapshot: backend not reachable (${err.message}), keeping the existing snapshot`);
}
