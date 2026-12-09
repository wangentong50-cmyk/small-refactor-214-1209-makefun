// Small Refactor, 214 Files, One Line — make.fun entry.
// Angle: a flat conventional-commit subject whose own diffstat betrays it,
// ending on the agent's unearned confidence rather than an apology.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const commitSubject =
  "refactor: rename one helper; 214 files updated, tests untouched, confidence fully synthetic";

// Gate from the kit rules: UTF-8 text of 1 to 140 characters.
if (commitSubject.length < 1 || commitSubject.length > 140) {
  throw new Error(`commit subject is ${commitSubject.length} chars, outside 1-140`);
}
if (commitSubject.includes("\n") || commitSubject.trim() !== commitSubject) {
  throw new Error("commit subject must be a single trimmed line");
}
console.log(`Gate check passed: ${commitSubject.length} chars.`);

// Structure: conventional prefix, the 214-file confession, then the tell.
const parts = commitSubject.split("; ");
if (!commitSubject.startsWith("refactor: ") || parts.length !== 2 || !parts[1].startsWith("214 files")) {
  throw new Error("commit subject lost its prefix or its 214 files");
}
console.log("Structure check passed: small claim, 214-file confession.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", commitSubject, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(commitSubject);
