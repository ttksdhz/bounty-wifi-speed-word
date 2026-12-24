// generator.js — deterministic generator for the Wi-Fi speed one-word entry.
// Outputs exactly the entry in submission.txt, the same text on every run.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const entryPath = fileURLToPath(new URL("./submission.txt", import.meta.url));
const entry = readFileSync(entryPath, "utf8");
process.stdout.write(entry + "\n");
