// The Honest Excuse — one line for a boss, honest enough to work.
// Revised from a meeting-room confession to a whole recognisable week:
// the easy 90% done on Monday, "almost done" repeated all week, and the
// hard 10% finally met on Friday — which was the part actually asked
// for. The twist is the percentages: progress was real, just not the
// progress that mattered, and admitting that is what might get it
// forgiven.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry it's late — I did the easy 90% on Monday, called it " +
  "'almost done' all week, and only on Friday met the hard 10%, " +
  "which turned out to be the part you actually asked for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length} characters)`);
