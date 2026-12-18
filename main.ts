// Kitchen Perfumery: an inspired-by Black Opium recipe.
// Writes one beginner DIY perfume recipe (grams, steps, maceration,
// patch-test safety) to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Coffee Vanilla — inspired by Black Opium's public notes, not the original formula. 30g batch (~35ml, 15%).

Weigh into a clean glass bottle (0.01g scale):
Coffee CO2 extract 0.45g; vanilla absolute 10% in DPG 1.50g; jasmine absolute 10% 0.75g; orange blossom absolute 10% 0.60g; pear accord 0.30g; pink pepper oil 0.10g; light patchouli oil 0.35g; Virginia cedarwood oil 0.45g (fragrance 4.50g). Add perfumer's alcohol, 95% cosmetic ethanol, 25.50g.

Method: swirl patchouli, cedar, vanilla and coffee first; add jasmine, orange blossom and pear; pink pepper last. Pour in alcohol, cap, shake 1 minute. Macerate dark and cool 2 weeks, shaking daily in week 1, then cure 1 more week. If sediment forms, chill overnight and filter through paper. Decant to a spray bottle.

Safety: obey each supplier's IFRA/skin limit, using the lowest. Patch-test inside the elbow for 24 hours; stop if red or itchy. Avoid eyes, broken skin, children and flames; never ingest.
`;

// Gate: UTF-8 text of 1 to 1000 characters, not only white space.
// Count Unicode code points, not UTF-16 code units, so the em dash
// and any future accented ingredient names are measured as written.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const charCount = [...RECIPE].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS || RECIPE.trim().length === 0) {
  throw new Error(`entry.txt must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${charCount} characters)`);
