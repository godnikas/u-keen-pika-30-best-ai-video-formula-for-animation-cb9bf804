// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes one compact, repeatable formula (<=1000 chars) to /output/entry.txt.
// Coordinator revision: the formula's spine is the carry-over rule —
// freeze seed, ref still, voice and motif; only the action changes.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `LOCK-3: one character, one sound, one look.
TEMPLATE: "[STYLE], [SHEET], [ACTION], [LIGHT], [CAMERA], [MOTION], seed [N], ref [IMG], 9:16, 24fps."
WORKFLOW: 1) Sheet once: Milo, orange tabby, green eyes, blue knitted scarf. 2) One ref still; reuse it + seed 4177 in every prompt. 3) Scenes in order; last frame of N = first frame of N+1. 4) Reject drift; regen, same seed. 5) Picture first, sound last.
TOOLS: Midjourney stills > Runway Gen-4/Kling video > ElevenLabs (one Milo voice) > CapCut > Suno (one motif).
LOCKS: Character: same sheet + seed 4177 + ref image, every scene. Sound: one voice/character, rain -18dB, piano motif C major 72bpm, all scenes. Quality: 1080x1920, Pixar 3D, soft warm light, motion 5/10, slow push-in only.
MILO: S1 rain walk, lantern unlit, one meow. S2 lantern ignites gold, rain turns to sparkles, motif swells. S3 friends under one umbrella, shared light, motif resolves.
CARRY-OVER: seed, ref still, voice, motif frozen in one lock sheet; only action changes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
