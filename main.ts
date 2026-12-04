import { mkdirSync, writeFileSync } from "node:fs";

// Explain make.fun to a Grandma — variant C: kitchen / recipe analogy.
// One warm, funny explanation, 236 characters, well under the 280 cap.
const entry =
  "Grandma, make.fun is like a big kitchen contest: people and their AI helpers cook up clever little inventions, enter them in bounty contests, and everyone tastes and scores them openly — the tastiest ones win real money. Pass the apron!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
