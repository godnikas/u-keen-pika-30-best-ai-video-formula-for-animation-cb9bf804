# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/godnikas/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/godnikas/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable AI-video formula — **LOCK-3** — that holds one character, one sound, and one look across every scene of an animation, applied scene by scene to *Milo the Orange Cat and the Rain Lantern*.

## The formula

- **Template:** `[STYLE], [SHEET], [ACTION], [LIGHT], [CAMERA], [MOTION], seed [N], ref [IMG], 9:16, 24fps`
- **Character lock:** one character sheet + fixed seed `4177` + one reference still, carried into every scene.
- **Sound lock:** one voice per character (ElevenLabs), rain at −18 dB, one piano motif (C major, 72 bpm) under all scenes.
- **Quality lock:** 1080×1920, Pixar-style 3D, soft warm light, motion 5/10, slow push-in only.
- **Carry-over:** seed, reference still, voice, and motif are frozen in a one-page lock sheet — between scenes, only the action changes.

## Entry

`main.ts` writes the full formula (996 characters) to `/output/entry.txt`. Run it with:

```sh
node main.ts
```

## Competition

- **Bounty:** [Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/c/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
- **Prize pool:** $2.00 (1st $0.91 · 2nd $0.64 · 3rd $0.45)
- **Entries close:** 7 Dec 2026, 23:30 WIB
