// Listen by numbers: composed music stays in key and ends with the film, and planted sound faults are named. No downloads.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const at = (f) => import(new URL("../skills/padstudio/scripts/" + f, import.meta.url));
const { compose, midi, MOOD_LIST } = await at("nhac.mjs");
const { mixAudio, cueProblem, SR } = await at("mix.mjs");

assert.equal(midi("A4"), 69);
assert.equal(midi("Bb3"), 58);
assert.throws(() => midi("H2"));

for (const { name } of MOOD_LIST) {
  for (const length of [6, 31.7, 90]) {
    const speech = [[length * 0.3, length * 0.6]];
    const notes = compose(name, { from: 2, to: 2 + length, speech });
    assert.ok(notes.length > 5, name);
    assert.ok(new Set(notes.map((n) => n[1] % 12)).size <= 7, name + " leaves its scale");
    assert.ok(notes.every((n) => n[2] >= 1.98 && n[2] + n[3] <= 2 + length + 0.1), name + " runs past the film");
    assert.ok(notes.every((n) => n[1] >= 28 && n[1] <= 100 && n[3] > 0), name + " has an unplayable note");
  }
  assert.deepEqual(compose(name, { from: 0, to: 20 }), compose(name, { from: 0, to: 20 }), name + " is not repeatable");
}

// the last chord waits for the last word
for (const { name } of MOOD_LIST) {
  const notes = compose(name, { from: 0, to: 25, speech: [[1, 9], [12, 22.4]] });
  const chord = Math.max(...notes.map((n) => n[2]));
  assert.ok(chord > 22.4 && chord < 23.6, name + " ends at " + chord);
}

assert.equal(cueProblem({ s: "nuoc/splash_03" }), "");
assert.equal(cueProblem({ s: "@play", inst: "harp", notes: "C4+E4 - G4" }), "");
assert.match(cueProblem({ s: "nuoc/nope" }), /không có tiếng/);
assert.match(cueProblem({ s: "@music", mood: "rock" }), /không có nhạc/);
assert.match(cueProblem({ s: "@play", inst: "harp", notes: "C4 X" }), /nốt/);

const dir = mkdtempSync(join(tmpdir(), "padstudio-audio-"));
const out = join(dir, "a.wav");
const tone = (seconds, level) => Float32Array.from({ length: seconds * SR }, (_, i) => level * Math.sin(i * 0.03) * (0.6 + 0.4 * Math.sin(i * 0.0004)));
const kinds = async (o) => ((await mixAudio({ D: 6, cues: [], parts: [], out, home: dir, load: () => tone(2, 0.3), ...o })) || { notes: [] }).notes.map((n) => n.kind);
try {
  const line = [[1, tone(3, 0.2), "a"]];
  assert.deepEqual(await kinds({ parts: line, cues: [{ s: "wind", at: 0, to: 6 }] }), []);
  assert.ok(statSync(out).size > 6 * SR * 4);
  assert.ok((await kinds({ parts: line, cues: [{ s: "wind", at: 0, to: 6, g: 40 }] })).includes("NHẠC LẤN GIỌNG"));
  assert.ok((await kinds({ parts: [[1, tone(3, 0.004), "a"]], cues: [{ s: "wind", at: 0, to: 6 }] })).includes("GIỌNG QUÁ NHỎ"));
  assert.ok((await kinds({ parts: [[1, tone(3, 0.9).map((v) => Math.max(-0.4, Math.min(0.4, v))), "a"]] })).includes("GIỌNG BỊ VỠ"));
  assert.ok((await kinds({ cues: [{ s: "tick", at: 0 }, { s: "tick", at: 5 }] })).includes("IM LẶNG"));
  assert.ok((await kinds({ cues: [{ s: "hum", at: 0, to: 6, g: 60 }] })).includes("TIẾNG BỊ VỠ"));
  assert.equal(await mixAudio({ D: 3, cues: [], parts: [], out, home: dir }), null);
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
console.log("ok");
