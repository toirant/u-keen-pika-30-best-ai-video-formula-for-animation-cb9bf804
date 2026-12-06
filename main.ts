// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Entry for https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
// Writes the formula (plus the Milo the Orange Cat example, scene by scene)
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt when set).
// The gate requires 1-1000 UTF-8 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `FORMULA: LOCK-3 ANIMATION
SHEET (once): "Milo: small orange tabby, big green eyes, blue knitted scarf." Make a front/side/back ref; attach it to every prompt, never re-describe.
TEMPLATE: "[Milo] + [action] + [place]. Pixar-style 3D, 9:16, 1080x1920, 24fps, seed 4217, soft warm light, slow push-in, motion 4/10."
TOOLS: Midjourney v6 (--ar 9:16 --seed 4217) stills; Runway Gen-4 image-to-video, 5s clips; ElevenLabs (Milo warm tenor, stability 0.65); CapCut 24fps timeline.
SOUND: one voice/character; rain loop -18dB; piano 60BPM C-major, same 8-bar loop; Milo's meow, same voice/pitch.
QUALITY: one style tag in every prompt; no fast pans; reject frames where scarf/eyes change.
MILO - THE RAIN LANTERN: S1 Milo walks alone in gentle rain, lantern unlit. S2 lantern lights warm gold, rain turns to sparkles. S3 Milo shares light with friends under one big umbrella; piano swells, meow 0:03.
CARRY-OVER: each scene starts from the last frame of the previous + same seed, sheet, ref.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate check before writing: 1-1000 chars, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; gate requires 1-1000 non-blank characters`);
}

// Content check: the formula must name all three locks and the Milo example.
const required = ["seed", "voice", "24fps", "MILO", "S1", "S2", "S3"];
for (const word of required) {
  if (!ENTRY.includes(word)) {
    throw new Error(`entry is missing required element: ${word}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Verify what landed on disk matches byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry text");
}

console.log(`wrote ${outPath} (${chars} characters)`);
