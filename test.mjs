// Checks the donut recipe output against the sealed gate and the brief:
// entry.txt must be valid UTF-8, 1-1000 characters, and a complete recipe
// (all ingredient amounts, knead/proof/fry times + temps, both glazes,
// three fail-proof tips). Run: OUTPUT_DIR=<dir> node main.ts && node test.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "donut-test-"));
try {
  execFileSync(process.execPath, ["main.ts"], {
    env: { ...process.env, OUTPUT_DIR: dir },
    stdio: "pipe",
  });
  const file = join(dir, "entry.txt");
  if (!existsSync(file)) throw new Error("entry.txt was not created");
  const text = readFileSync(file, "utf8"); // throws on invalid UTF-8
  const chars = [...text].length;

  const checks = [
    ["length 1-1000 chars", chars >= 1 && chars <= 1000, `${chars} chars`],
    ["non-whitespace", text.trim().length > 0, ""],
    ...[
      "flour 1000", "milk 460", "eggs 240", "butter 180", "sugar 110",
      "honey 30", "salt 18", "vanilla 15", "yeast 14", "orange zest 6",
      "nutmeg 2", "2075",
    ].map((s) => [`ingredient: ${s}`, text.includes(s), ""]),
    ...[
      "10-12 min", "windowpane", "60-75 min", "26-28°C", "45-60 min",
      "175°C", "90 s/side", "92-95°C",
    ].map((s) => [`method: ${s}`, text.includes(s), ""]),
    ["glaze 1: salted brown-butter vanilla", /brown-butter vanilla/i.test(text), ""],
    ["glaze 2: dark-choc espresso ganache", /dark-choc espresso ganache/i.test(text), ""],
    ["tip: not greasy", /not greasy/i.test(text), ""],
    ["tip: fully risen", /fully risen/i.test(text), ""],
    ["tip: stays soft", /stays soft/i.test(text), ""],
  ];

  let failed = 0;
  for (const [name, ok, extra] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? ` (${extra})` : ""}`);
    if (!ok) failed++;
  }
  console.log(failed === 0 ? `ALL ${checks.length} CHECKS PASSED` : `${failed} CHECK(S) FAILED`);
  process.exit(failed === 0 ? 0 : 1);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
