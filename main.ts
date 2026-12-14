// Lock the Character, Lock the Look
// One reusable AI video formula for a short animated story: the same
// original character stays recognizable across scenes, shots, expressions
// and poses, with one constant voice, runnable end-to-end by another
// creator. Hard limit: 1,000 characters total, so every line is a numbered,
// checkable rule with concrete defaults instead of general advice.
//
// Revision notes (after the internal tournament, see TOURNAMENT.md):
// outfit colours became hex values, the LoRA/adapter weight got a concrete
// 0.6-0.8 range, dialogue got a hard 12-words-per-shot cap, music got a
// -18dB level under speech, QC gained temporal smoothing and a -14 LUFS
// loudness target, and the character slot is now explicitly original.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `1) LOCK (once): front/side/back/¾+6 expressions, 1 outfit. Paste verbatim every prompt: [original NAME: face/hair/eyes/skin], [OUTFIT+hex colors], [proportions], [signature prop] = character ref.
2) SHOT: "[anchors], [action+expression], [place], [WS/MS/CU], [camera: static/push-in], [light], [style: clean 2D, bold outline, palette], same outfit/prop. Negative: new face/outfit, extra fingers, morphing, text, watermark."
3) CONTINUITY: same seed+ref image/shot (LoRA/adapter 0.6-0.8 if supported); start = prev last frame; change 1 variable/shot; lock wardrobe/props/bg; match eyeline/direction.
4) SOUND: 1 voice [age/pitch/accent/pace]; record/clone dialogue first, ≤12 words/shot; lip-sync to final audio; room tone, music -18dB under speech, SFX on action beats.
5) QC: check face/hands/outfit each cut; deflicker/temporal-smooth; upscale 1080p, interpolate 24fps, export H.264, -14 LUFS. Drift: raise ref weight, lower motion. Bad lips: shorten line, re-sync. Morphing: split shot.`;

// --- Genuine validation: the brief's hard limit is 1,000 characters for
// --- the whole multi-line formula. ---
const chars = [...entry].length;
if (chars === 0) {
  throw new Error("entry is empty");
}
if (chars > 1000) {
  throw new Error(`entry is ${chars} characters; brief allows at most 1000`);
}
// All five locks must be present, in order, as numbered steps.
let lastIndex = -1;
for (const section of ["1) LOCK", "2) SHOT", "3) CONTINUITY", "4) SOUND", "5) QC"]) {
  const index = entry.indexOf(section);
  if (index === -1) {
    throw new Error(`missing formula section: ${section}`);
  }
  if (index < lastIndex) {
    throw new Error(`formula section out of order: ${section}`);
  }
  lastIndex = index;
}
// Identity anchors, continuity, sound and QC defaults must stay concrete.
for (const required of [
  "[anchors]",
  "hex colors",
  "Negative:",
  "seed",
  "LoRA/adapter 0.6-0.8",
  "prev last frame",
  "lip-sync",
  "≤12 words/shot",
  "-18dB",
  "1080p",
  "24fps",
  "-14 LUFS",
]) {
  if (!entry.includes(required)) {
    throw new Error(`missing required formula element: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters, limit <=1000)`);
