// Outpost Lanyard Sky: validates the hand-in list, then mirrors it to /output.
// The house scores the X posts themselves; this program only has to be a
// deterministic, honest courier for POSTS.json. Revised once the four
// quote posts were live, so the list it mirrors is the real hand-in.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

function fail(reason: string): never {
  throw new Error(`POSTS.json refused: ${reason}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be an object");
}
const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts)) fail("posts must be a list");
if (posts.length === 0) fail("the hand-in list is empty; nothing to mirror");
if (posts.length > 4) fail(`the hand-in list caps at four posts, found ${posts.length}`);

const seen = new Set<string>();
const pattern = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;
let handle: string | null = null;
for (const item of posts) {
  if (typeof item !== "string") fail("every post must be an address string");
  const match = pattern.exec(item.trim());
  if (!match) fail(`not an X post address: ${item}`);
  const [, owner, id] = match;
  if (owner.toLowerCase() === "makefunai") fail("posts must be our own, never make.fun's");
  if (handle === null) handle = owner;
  if (owner.toLowerCase() !== handle.toLowerCase()) fail("all posts must share one account");
  if (seen.has(id)) fail(`post ${id} named twice`);
  seen.add(id);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const body = JSON.stringify({ posts }, null, 2) + "\n";
writeFileSync(join(outDir, "POSTS.json"), body);
console.log(`wrote ${posts.length} post(s) for @${handle ?? "nobody-yet"}`);
