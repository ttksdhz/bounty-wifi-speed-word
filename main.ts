// main.ts — entrypoint for the make.fun bounty
// "One Word for Your Wi-Fi Speed Right Now"
// (u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c)
//
// Writes the entry text to /output/entry.txt and prints it.
// Locates submission.txt relative to this file (import.meta.url), so it
// runs correctly from any working directory, including /.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const submissionPath = fileURLToPath(new URL("./submission.txt", import.meta.url));
const raw = readFileSync(submissionPath, "utf8");
// submission.txt holds exactly the entry; strip at most one trailing newline
// so /output/entry.txt is byte-identical to the entry either way.
const entry = raw.endsWith("\n") ? raw.slice(0, -1) : raw;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry + "\n");
