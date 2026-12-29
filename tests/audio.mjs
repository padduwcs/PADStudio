// Listen by numbers: composed music stays in key and ends with the film, and planted sound faults are named. No downloads.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const at = (f) => import(new URL("../skills/padstudio/scripts/" + f, import.meta.url));
const { compose, midi, musicGrid, MOOD_BPM, MOOD_LIST } = await at("nhac.mjs");
const { mixAudio, cueProblem, SR } = await at("mix.mjs");
const { oddLines, clarity, units, lifts } = await at("nghe.mjs");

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

// animal sounds ship with the skill: every catalogue name has its file, and it lasts as long as it says
{
  const { CATALOG, soundFile } = await at("tieng.mjs");
  const names = Object.keys(CATALOG).filter((n) => n.startsWith("thu/"));
  assert.ok(names.length > 15, "animal sounds are missing from the catalogue");
  for (const n of names) assert.ok(statSync(await soundFile(n, "nowhere")).size > 1500, n);
  assert.equal(cueProblem({ s: "thu/cho-sua_01", at: 0 }), "");
  assert.match(cueProblem({ s: "thu/meow", at: 0 }), /thu\/meo/);
}

// a shorter last ring moves the last bar closer to the end, in the grid and in the notes
{
  const last = (ring) => { const g = musicGrid({ from: 0, to: 20, bpm: 110, ring }); return [g.bars * g.bar, Math.max(...compose("vui", { from: 0, to: 20, bpm: 110, ring }).map((n) => n[2]))]; };
  const [a, b] = [last(), last(1)];
  assert.ok(Math.abs(a[0] - 17) < 1e-6 && Math.abs(b[0] - 19) < 1e-6 && b[1] > a[1] + 1.5, "ring does not move the ending");
}
// pictures that follow the beat use the same grid as the music
for (const { name } of MOOD_LIST) {
  const speech = [[1, 9], [12, 22.4]], g = musicGrid({ from: 0, to: 25, speech, bpm: MOOD_BPM[name] });
  const off = compose(name, { from: 0, to: 25, speech, lead: false }).filter((n) => n[2] < g.bars * g.bar - 0.02).map((n) => n[2] / (g.beat / 6)).map((x) => Math.abs(x - Math.round(x)) * (g.beat / 6));
  assert.ok(Math.max(...off) < 0.02, name + " leaves the beat grid");
}

// the last chord waits for the last word
for (const { name } of MOOD_LIST) {
  const notes = compose(name, { from: 0, to: 25, speech: [[1, 9], [12, 22.4]] });
  const chord = Math.max(...notes.map((n) => n[2]));
  assert.ok(chord > 22.4 && chord < 23.6, name + " ends at " + chord);
}

assert.equal(cueProblem({ s: "nuoc/splash_03" }), "");
assert.equal(cueProblem({ s: "@play", inst: "harp", notes: "C4+E4 - G4" }), "");
assert.equal(cueProblem({ s: "chord", notes: ["D5", "A5"] }), "");
assert.equal(cueProblem({ s: "pluck", f: "C5" }), "");
assert.match(cueProblem({ s: "chord", notes: ["X"] }), /nốt/);
assert.match(cueProblem({ s: "thud", g: NaN }), /không phải là số/);
assert.match(cueProblem({ s: "nuoc/nope" }), /không có tiếng/);
assert.match(cueProblem({ s: "@music", mood: "rock" }), /không có nhạc/);
assert.match(cueProblem({ s: "@play", inst: "harp", notes: "C4 X" }), /nốt/);

// a line that differs from the others in the same voice is named, and only that line
assert.equal(units("một hai ba bốn năm sáu bảy tám [cười]"), 8);
assert.equal(units("năm 1945 có rất nhiều chuyện xảy ra ở đây"), 0);
const speak = (seconds, { hz = 150, pause = 0 } = {}) => Float32Array.from({ length: (seconds + pause) * SR }, (_, i) => {
  const t = i / SR, x = t % (1 / hz) * hz;
  return pause && t > seconds / 2 && t < seconds / 2 + pause ? 0 : 0.3 * Math.exp(-6 * x) * Math.sin(2 * Math.PI * 6 * x) * (0.75 + 0.25 * Math.sin(t * 31));
});
const film = (odd, count = 15) => oddLines([0, 1, 2, 3, 4].map((i) => [i * 5, i === 2 ? odd : speak(3 + i * 0.1), "l" + i, "", { who: "a", speed: 1, units: i === 2 ? count : 15 }]), SR).map((n) => n.kind + " " + n.who);
assert.deepEqual(film(speak(3)), []);
assert.deepEqual(film(speak(3, { pause: 1 })), []);
assert.deepEqual(film(speak(3, { pause: 1.8 })), ["NGẮT LẠ l2"]);
assert.deepEqual(film(speak(1.5)), ["ĐỌC HỤT l2"]);
assert.deepEqual(film(speak(5.5)), ["ĐỌC DƯ l2"]);
assert.deepEqual(film(speak(3, { hz: 230 })), ["LẠC GIỌNG l2"]);

// a quiet sound is heard when it sits apart from the loud one, and lost when it does not
const pure = (hz, level) => Float32Array.from({ length: SR }, (_, i) => level * Math.sin(2 * Math.PI * hz * i / SR));
assert.ok(clarity(pure(4000, 0.01), pure(300, 0.1), SR) > 10);
assert.ok(clarity(pure(1000, 0.01), pure(1000, 0.1), SR) < -15);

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
  // a sound nobody can hear is raised just enough; one that is already clear is left alone
  const quietPluck = await mixAudio({ D: 6, cues: [{ s: "wind", at: 0, to: 6 }, { s: "pluck", at: 2, g: 0.002 }], parts: line, out, home: dir });
  assert.equal(quietPluck.lifted, 1);
  assert.ok(quietPluck.cues[1].clear > -6 && !quietPluck.notes.some((n) => n.kind === "TIẾNG CHÌM"));
  assert.equal((await mixAudio({ D: 6, cues: [{ s: "wind", at: 0, to: 6 }, { s: "pluck", at: 2 }], parts: line, out, home: dir })).lifted, 0);
  assert.deepEqual(lifts([{ at: 1, who: "a", g: 1, clear: -40 }, { at: 9, who: "a", g: 1, clear: 5 }]), [1.5, 1]);
  assert.ok(!(await kinds({ parts: line, cues: [{ s: "wind", at: 0, to: 6 }, { s: "pluck", at: 2 }] })).includes("TIẾNG CHÌM"));
  assert.ok((await kinds({ cues: [{ s: "tick", at: 0 }, { s: "tick", at: 5 }] })).includes("IM LẶNG"));
  // note names once turned the whole mix silent, voice included
  await kinds({ parts: line, cues: [{ s: "chord", at: 1.5, notes: ["D5", "A5"] }, { s: "pad", at: 1, to: 4, notes: ["A3", "E4"] }] });
  const pcm = readFileSync(out), quiet = (from, to) => { for (let i = 44 + Math.round(from * SR) * 4; i < 44 + Math.round(to * SR) * 4; i += 4) if (Math.abs(pcm.readInt16LE(i)) > 300) return false; return true; };
  for (let t = 1.1; t < 3.8; t += 0.1) assert.ok(!quiet(t, t + 0.1), "sound drops out at " + t.toFixed(1));
  assert.ok((await kinds({ cues: [{ s: "hum", at: 0, to: 6, g: 60 }] })).includes("TIẾNG BỊ VỠ"));
  // a short sound of the film's own starts at once, honours rate and keeps its two sides
  {
    const hit = tone(0.3, 0.05), asked = [];
    const energy = (a, b, side) => { const d = readFileSync(out), h = d.indexOf("data") + 8; let e = 0; for (let i = Math.round(a * SR); i < Math.round(b * SR); i++) e += d.readInt16LE(h + i * 4 + side * 2) ** 2; return e; };
    const load = (f, rate) => (asked.push(rate), hit);
    await mixAudio({ D: 3, cues: [{ s: "file", src: "hit.wav", at: 1 }], parts: [], out, home: dir, load, load2: () => [hit, new Float32Array(hit.length)] });
    assert.ok(energy(1, 1.05, 0) > energy(1.2, 1.25, 0) * 0.6, "a short file fades in and loses its attack");
    assert.ok(energy(1, 1.3, 0) > energy(1, 1.3, 1) * 20, "a stereo file is folded to one side");
    await mixAudio({ D: 3, cues: [{ s: "file", src: "hit.wav", at: 1, rate: 1.5 }], parts: [], out, home: dir, load });
    assert.ok(asked.includes(1.5), "rate is ignored for a file");
    await mixAudio({ D: 3, cues: [{ s: "file", src: "bed.wav", at: 0, to: 3 }], parts: [], out, home: dir, load: () => tone(1, 0.3) });
    assert.ok(energy(2, 2.4, 0) > energy(0.5, 0.9, 0) * 0.3, "a bed shorter than its span falls silent");
  }
  // a short bed with a bird in it gives itself away when it repeats; steady rain, or two rounds, does not
  {
    const birds = Float32Array.from({ length: 2 * SR }, (_, i) => (i > SR && i < 1.3 * SR ? 0.3 : 0.003) * Math.sin(i * 0.2)), steady = tone(2, 0.3);
    const bed = (a, to) => kinds({ D: 12, cues: [{ s: "file", src: "bed.wav", at: 0, to }], load: () => a });
    assert.ok((await bed(birds, 12)).includes("LẶP LỘ"));
    assert.ok(!(await bed(birds, 4)).includes("LẶP LỘ"));
    assert.ok(!(await bed(steady, 12)).includes("LẶP LỘ"));
    const scenes = [0, 3, 6, 9].map((at) => ({ s: "file", src: "bed.wav", at, to: at + 3 }));
    assert.ok((await kinds({ D: 12, cues: scenes, load: () => birds })).includes("LẶP LỘ"), "the same bed in many scenes");
    // a long bed goes on where the last scene left it instead of starting from the same bird
    const long = Float32Array.from({ length: 11 * SR }, (_, i) => (i < SR ? 0.3 : 0.003) * Math.sin(i * 0.2));
    await mixAudio({ D: 12, cues: [{ s: "thu/chim-san", at: 0, to: 4 }, { s: "thu/chim-san", at: 6, to: 10 }], parts: [], out, home: dir, load: () => long });
    const d = readFileSync(out), loudIn = (a, b) => { let e = 0; for (let i = Math.round(a * SR); i < Math.round(b * SR); i++) e += d.readInt16LE(44 + i * 4) ** 2; return e; };
    assert.ok(loudIn(0.4, 1) > 50 * loudIn(6.4, 7), "a later scene starts from the same bird");
  }
  assert.equal(await mixAudio({ D: 3, cues: [], parts: [], out, home: dir }), null);
  // one song joined from two excerpts keeps its own quiet and loud: the second is twice as strong
  const song = Float32Array.from({ length: 10 * SR }, (_, i) => (i < 5 * SR ? 0.1 : 0.2) * Math.sin((2 * Math.PI * 440 * i) / SR));
  await mixAudio({ D: 6, cues: [{ s: "@music", mood: "a.mp3", at: 0, to: 3, in: 0, out: 0.04 }, { s: "@music", mood: "a.mp3", skip: 6, at: 2.96, to: 6, in: 0.04, out: 0 }], parts: [], out, home: dir, load2: () => [song, song] });
  const both = readFileSync(out), at2 = (s0) => { let e = 0; for (let i = 0; i < SR; i++) e += both.readInt16LE(44 + (Math.round(s0 * SR) + i) * 4) ** 2; return Math.sqrt(e / SR); };
  assert.ok(Math.abs(at2(4) / at2(1) - 2) < 0.05, `joined excerpts: ${at2(4) / at2(1)} times stronger`);
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
console.log("ok");
