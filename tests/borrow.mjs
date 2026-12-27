// Fonts and libraries from outside: names are checked and font listings are read correctly. No downloads.
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { pickFont, prepareLibs, readFonts, settle } = await import(new URL("../skills/padstudio/scripts/do-ngoai.mjs", import.meta.url));
const font = (weight, style, file) => `fonts {\n  name: "X"\n  style: "${style}"\n  weight: ${weight}\n  filename: "${file}"\n}\n`;

const variable = pickFont(`name: "Baloo 2"\n${font(400, "normal", "Baloo2[wght].ttf")}subsets: "vietnamese"\naxes {\n  tag: "wght"\n  min_value: 400.0\n  max_value: 800.0\n}\n`);
assert.deepEqual(variable, { name: "Baloo 2", subsets: ["vietnamese"], files: { "400 800": "Baloo2[wght].ttf" } });
const family = pickFont(`name: "X"\n${[300, 400, 700].map((w) => font(w, "normal", w + ".ttf") + font(w, "italic", w + "i.ttf")).join("")}subsets: "latin"\n`);
assert.deepEqual(family.files, { 400: "400.ttf", 700: "700.ttf" });
assert.deepEqual(pickFont(`name: "One"\n${font(400, "normal", "One.ttf")}`).files, { 400: "One.ttf" });

const dir = mkdtempSync(join(tmpdir(), "padstudio-borrow-"));
try {
  writeFileSync(join(dir, "a.js"), "");
  assert.deepEqual(await prepareLibs(dir, dir, ["a.js", "a.js"]), ["/f/a.js"]);
  assert.deepEqual(await prepareLibs(dir, dir), []);
  await assert.rejects(prepareLibs(dir, dir, ["b.js"]), /không thấy b\.js/);
  await assert.rejects(prepareLibs(dir, dir, ["../a.js"]), /không thấy/);
  await assert.rejects(prepareLibs(dir, dir, ["jquery"]), /rough/);
  assert.deepEqual(readFonts(dir), {});
  // two films that download the same thing at the same time: the second one uses what the first one put there
  for (const n of ["one", "two"]) { mkdirSync(join(dir, n)); writeFileSync(join(dir, n, "x"), n); settle(join(dir, n), join(dir, "shared")); }
  assert.equal(readFileSync(join(dir, "shared", "x"), "utf8"), "one");
  assert.ok(!existsSync(join(dir, "two")));
  assert.throws(() => settle(join(dir, "none"), join(dir, "nowhere")));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log("ok");
