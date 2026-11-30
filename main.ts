// Cloud-Soft Golden Brioche Donuts — the 1 kg high-protein donut recipe.
// Writes the complete condensed recipe to <OUTPUT_DIR>/entry.txt
// (OUTPUT_DIR defaults to /output). Node 22+ runs this .ts file natively.
// The sealed gate requires entry.txt to be 1-1000 characters: this text is
// 992 characters, with every dough amount, time and temperature kept exact.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1kg high-protein flour; chestnut-amber crust, honey-vanilla crumb; 24 rings+24 holes, 2075g.
DOUGH: flour 1000g, milk 460g warm 38°C, eggs 240g (3 whole+5 yolks), butter 180g, sugar 110g, honey 30g, salt 18g, vanilla 15g, instant dry yeast 14g, orange zest 6g, nutmeg 2g.
KNEAD: mix w/o butter 10-12 min to windowpane; butter in 6, 4-5 min. Proof 60-75 min 26-28°C, doubled. Shape 24x85g, punch holes; 2040g+35g loss. Proof 45-60 min 26-28°C, poke 3-5s.
FRY: 2L neutral oil 75mm, 175°C; rings 90 s/side, holes 55 s/side, flip 1x, core 92-95°C; drain on rack.
GLAZE 1 Brown-butter vanilla: brown 60g butter; mix 220g icing sugar, 45g milk, 8g vanilla, 2g salt; dip.
GLAZE 2 70% dark-choc espresso ganache: scald 140g cream 82-85°C, pour +25g espresso over 160g chocolate; stir in 20g butter, 12g honey; dip, add hazelnuts.
TIPS: Not greasy: 172-178°C, 3-4/batch, rest 60-90s. Fully risen: windowpane, poke test not clock. Stays soft: pull 92-95°C, glaze <25min, airtight, room temp, no fridge.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters) to ${outDir}`);
