// One-egg breakfast entry, rebuilt for the make.fun bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;
const line =
  "Fry the egg in chili oil until its edges lace, then slide it over hot rice with soy, scallions, sesame and lime: one egg, a whole diner breakfast.";

function check(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("blank entry");
  if (trimmed.length > LIMIT) throw new Error(`too long: ${trimmed.length}/${LIMIT}`);
  if (!/egg/i.test(trimmed)) throw new Error("the egg must be named");
  if (!/rice/i.test(trimmed)) throw new Error("keep the rice base");
  return trimmed;
}

const breakfast = check(line);
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), breakfast + "\n", "utf8");
console.log(breakfast);
console.log(`length ${breakfast.length} of ${LIMIT}`);
