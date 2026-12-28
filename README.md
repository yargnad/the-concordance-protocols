# The Concordance Protocols — Episode I: Baseline 88.9%

Playable 3D Night 1 Vertical Slice of *The Concordance Protocols* — a grounded *Gattaca* × *Blade Runner 2049* × *Deus Ex* cyberpunk immersive sim.

## Controls
- **WASD** — Move (`Shift` to walk faster)
- **Click & Drag** (or **Double-Click** for Pointer Lock, or **Arrow Keys**) — Look around
- **E** — Inspect / Interact / Talk
- **F** — Toggle Architect's Eye
- **L** — Open Personal Ledger (Found Objects & Side Quests)
- **P / Esc** — Pause & Hardware Quality Presets (`LOW` / `MEDIUM` / `HIGH` / `ULTRA`)

## Architecture
- `src/data/lore.json` & `src/data/dialogues.json` — Engine-agnostic narrative, artifact, and branching dialogue data designed to port cleanly to Unreal Engine 5.
- `src/engine/textures.js` — Procedural royalty-free PBR CanvasTextures.
- `src/engine/audio.js` — Procedural royalty-free Web Audio rain, Vangelis-inspired synth pad, footsteps, and diegetic SFX.
- `src/engine/world.js` — Seamless 4-zone Night 1 Old District 3D world.
- `docs/index.html` — Self-contained GitHub Pages build.
