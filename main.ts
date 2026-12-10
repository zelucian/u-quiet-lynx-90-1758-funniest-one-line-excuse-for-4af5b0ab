import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I held the door for one person, then thirty more, and now I work here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
