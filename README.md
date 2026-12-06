# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/toirant/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/toirant/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Entry for the [make.fun bounty "Best AI Video Formula for Animation — Lock Character, Sound & Quality"](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) — $2 reward pool, 1st place $0.91. Deadline: Mon Dec 7 2026, 16:30 UTC.

## The entry

A compact, repeatable formula another creator could rerun the next day — the "Lock-3" formula — plus the worked example, Milo the Orange Cat and the Rain Lantern, applied scene by scene. 984 characters, inside the 1–1000 gate.

The formula has five parts:

1. **Character sheet (once):** one fixed description of Milo — small orange tabby, big green eyes, blue knitted scarf — rendered as a front/side/back reference and attached to every prompt, never re-described.
2. **Prompt template:** `[Milo] + [action] + [place]`, Pixar-style 3D, 9:16, 1080x1920, 24fps, seed 4217, soft warm light, slow push-in, motion 4/10.
3. **Tool chain:** Midjourney v6 (`--ar 9:16 --seed 4217`) for stills, Runway Gen-4 image-to-video for 5-second clips, ElevenLabs (Milo: warm tenor, stability 0.65) for voice, CapCut on a 24fps timeline for the edit.
4. **Sound lock:** one voice per character, rain loop at −18dB, piano at 60 BPM in C-major on the same 8-bar loop, Milo's meow in the same voice at the same pitch.
5. **Quality lock:** one style tag in every prompt, no fast pans, and any frame where the scarf or eyes change is rejected.

The Milo example runs the formula through all three scenes — Milo walking alone in gentle rain with the lantern unlit, the lantern lighting warm gold as rain turns to sparkles, then Milo sharing the light with friends under one big umbrella — and ends with the carry-over rule: each scene starts from the last frame of the previous scene, with the same seed, sheet and reference image.

## How it works

`node main.ts` writes the formula to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the text is 1–1000 characters, not only whitespace, and that it names all three locks (seed, voice, 24fps) plus the three Milo scenes, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
