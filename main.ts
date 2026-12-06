// Entry program for the make.fun boost-x bounty (Node 22, standard library only).
// The scored artifacts are the X posts named in POSTS.json; this program simply
// republishes that list into the output directory so the grader can read it.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Sanity-check the list before handing it over: 1-4 distinct X status URLs.
const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as {
  posts?: unknown;
};
const posts = Array.isArray(parsed.posts) ? parsed.posts : [];
const valid =
  posts.length >= 1 &&
  posts.length <= 4 &&
  new Set(posts).size === posts.length &&
  posts.every(
    (p) => typeof p === "string" && /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p),
  );
if (!valid) {
  console.error("POSTS.json must list 1-4 distinct https://x.com/<handle>/status/<id> URLs");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
