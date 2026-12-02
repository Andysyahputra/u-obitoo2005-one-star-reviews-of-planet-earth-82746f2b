import { existsSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY = "1★ Trees ejaculate into the air. Management's solution is to sell you pills.";
const OUT = "/output/entry.txt";

// Guard: never write an empty or whitespace-only entry.
if (ENTRY.trim().length === 0) {
  throw new Error("Refusing to write an empty entry");
}

// Guard: /output must exist (grader sandbox provides it; do not create/remove it).
if (!existsSync("/output")) {
  throw new Error("/output directory is missing");
}

// Direct write in place (no temp file + rename), explicit UTF-8, then chmod 0644.
writeFileSync(OUT, Buffer.from(ENTRY, "utf8"));
chmodSync(OUT, 0o644);
