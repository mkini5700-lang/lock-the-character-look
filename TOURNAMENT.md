# Internal tournament — Lock the Character, Lock the Look

Brief: ONE reusable AI video formula for a short animated story, keeping the
same original character recognizable across scenes/shots/expressions/poses
with a constant voice, runnable end-to-end by another creator. Must cover:
character reference sheet + identity anchors (face, hair, outfit, palette,
proportions); scene/shot prompt template (character, action, camera,
lighting, style, negative prompt); continuity rules (seed, reference images,
LoRA/adapter if supported, wardrobe/prop/background consistency, multi-shot
transitions); sound (voice profile, dialogue timing, lip-sync, ambience,
music, SFX); QC (upscale, frame interpolation, artifact/flicker fixes,
export settings); short troubleshooting checklist. Limit: 1,000 characters
total. Pairwise judging on: character consistency, sound & lip-sync, visual
quality, reusability, clarity.

## Six variants (structure summaries)

- **V1 Five-lock pipeline** — five numbered locks in production order:
  LOCK sheet+anchors → SHOT template → CONTINUITY → SOUND → QC/troubleshoot.
  Every brief item has a numbered home; a creator runs it top to bottom.
- **V2 Template-first** — shot prompt template up front, character sheet and
  continuity after; fast to copy, but creators generate before locking
  identity, which is exactly how drift starts.
- **V3 Character-bible-heavy** — most of the budget on the reference sheet
  and anchors (turnaround, expressions, palette); superb consistency, but
  sound/QC shrink to afterthoughts and lip-sync nearly vanishes.
- **V4 LoRA/tool-specific** — built around training a character LoRA with
  dataset and weight settings; strong where supported, useless for creators
  whose tool has no adapter support, so reusability collapses.
- **V5 Sound-first** — voice profile and dialogue workflow lead, visuals
  follow; best lip-sync discipline, weakest identity locking.
- **V6 QC-checklist-first** — defect checklist (flicker, morphing, hands)
  up front; catches failures but never tells a creator how to generate a
  consistent shot in the first place.

## Round-robin (15 pairs; consistency / sound & lip-sync / visual quality / reusability / clarity)

| Pair | Winner | Why |
|---|---|---|
| V1 vs V2 | V1 | Identity locked before first generation |
| V1 vs V3 | V1 | Same anchors, sound and QC not starved |
| V1 vs V4 | V1 | Works with or without LoRA support |
| V1 vs V5 | V1 | Voice locked too, without sacrificing the face |
| V1 vs V6 | V1 | Prevention plus QC beats QC alone |
| V2 vs V3 | V3 | Consistency is the headline criterion |
| V2 vs V4 | V2 | Tool-agnostic template travels further |
| V2 vs V5 | V2 | Visual template covers more of the brief |
| V2 vs V6 | V2 | Generation guidance beats defect list |
| V3 vs V4 | V3 | Reference sheet works in every tool |
| V3 vs V5 | V3 | Face/hair/outfit anchors outweigh voice order |
| V3 vs V6 | V3 | Locking identity prevents V6's defect list |
| V4 vs V5 | V4 | Character consistency outranks sound order |
| V4 vs V6 | V4 | At least it generates a consistent character |
| V5 vs V6 | V5 | A runnable workflow beats a checklist |

Scores: **V1 5/5**, V3 4/5, V2 3/5, V4 2/5, V5 1/5, V6 0/5.

## Winner before revision (V1, 936 characters, full text)

1) LOCK (once): front/side/back/¾+6 expressions, 1 outfit. Paste verbatim every prompt: [NAME: face/hair/eyes/skin], [OUTFIT+colors], [proportions], [signature prop] = character ref.
2) SHOT: "[anchors], [action+expression], [place], [WS/MS/CU], [camera: static/push-in], [light], [style: clean 2D, bold outline, fixed palette], same outfit/prop. Negative: new face/outfit, extra fingers, morphing, text, watermark."
3) CONTINUITY: same seed+ref image/shot (LoRA if supported); start = prev last frame; change 1 variable/shot; lock wardrobe/props/bg; match eyeline/direction.
4) SOUND: 1 voice [age/pitch/accent/pace]; record/clone dialogue first, short lines/shot; lip-sync to final audio; room tone, music under speech, SFX on action beats.
5) QC: check face/hands/outfit each cut; deflicker; upscale 1080p, interpolate 24fps, export H.264. Drift: raise ref weight, lower motion. Bad lips: shorten line, re-sync. Morphing: split shot.

## Genuine revision

The winner left 64 characters unused and four defaults vague. Revision
spends them on checkable numbers: outfit colours become **hex colors**
(palette lock), LoRA becomes **LoRA/adapter 0.6-0.8** (a weight a creator can
actually set), "short lines" becomes **≤12 words/shot** (dialogue timing a
lip-sync can survive), music gets **-18dB under speech**, QC gains
**temporal-smooth** beside deflicker and a **-14 LUFS** loudness target, and
the name slot is explicitly **[original NAME: ...]** per the brief. Nothing
was cut from brief coverage to pay for this; the count rose 936 → 989.

## Final count (verified by command)

`MAKEFUN_OUTPUT_DIR=/tmp/lock-character-out node main.ts` →
`wrote entry.txt (989 characters, limit <=1000)`; Python `len()` on the
stripped entry.txt → 989 characters (990 including the trailing newline).
989 characters, inside the 950–995 target and under the 1,000 limit.
