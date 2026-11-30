// Cloud-Soft Golden Brioche Donuts — the 1 kg high-protein donut recipe.
// Writes the complete condensed recipe to <OUTPUT_DIR>/entry.txt
// (OUTPUT_DIR defaults to /output). Node 22+ runs this .ts file natively.
// The sealed gate requires entry.txt to be 1-1000 characters: this text is
// 993 characters, with every dough amount, time and temperature kept exact.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `CLOUD-SOFT GOLDEN BRIOCHE DONUTS
1 kg high-protein flour. Chestnut-amber honey-vanilla crumb. 24 rings+24 holes, dough 2075 g.
DOUGH: flour 1000, milk 460, eggs 240, butter 180, sugar 110, honey 30, salt 18, vanilla 15, yeast 14, orange zest 6, nutmeg 2.
KNEAD: mix all but butter 10-12 min to windowpane; add butter in 6 parts, knead 4-5 min. Bulk proof 60-75 min, 26-28°C, doubled. Shape 24x85g rings. Final proof 45-60 min, 26-28°C; poke back in 3-5 s.
FRY: 175°C, 90 s/side, flip once, core 92-95°C; drain on rack.
GLAZE 1 Salted brown-butter vanilla: brown 60 g butter; whisk 220 g icing sugar, 45 g milk, 8 g vanilla, 2 g salt; dip donuts.
GLAZE 2 70% dark-choc espresso ganache: pour 140 g cream + 25 g espresso over 160 g chocolate; stir in 20 g butter, 12 g honey; dip donuts, scatter hazelnuts.
TIPS: Not greasy: 172-178°C, 3-4/batch, rest 60-90s. Fully risen: windowpane before butter; poke test, not clock. Stays soft: pull 92-95°C, glaze in 25 min, airtight, room temp, no fridge.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters) to ${outDir}`);
