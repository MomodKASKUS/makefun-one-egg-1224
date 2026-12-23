// Entry for make.fun bounty u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e, entered as @0xzan.
// Rebuilt 24 Dec 2026 with a revised entry and stricter validation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Crisp the egg in chili oil, lay it on hot rice with soy, scallions, sesame and a squeeze of lime: one egg, suddenly a whole diner breakfast.";
const MAX = 180;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  if (!/egg/i.test(s)) throw new Error("entry must name the egg");
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
