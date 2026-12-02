## Overview

Bomb Run is a standalone Bomberman-style pixel-art arcade mini-game built for Herdr (`Ctrl+Shift+G`), designed to run either as a centered overlay or docked cleanly into a side panel. It combines responsive tile-based arcade gameplay with deterministic `crispEdges` SVG art, per-agent XP and rank progression, and an optional **Thinking only** mode gated by AI agent execution state.

The engine separates core combat, blast propagation, enemy AI, and upgrade progression from presentation assets via a declarative skin override architecture. Any Herdr theme pack can reskin sprites, arenas, palettes, payloads, and HUD terminology without duplicating game logic.

## Key Capabilities

- **Modular Arcade Mechanics**: Features 8 progressive decks, 3-frame directional walking atlases, chain-reaction Standard/Nova/Echo/Line bomb payloads, and 6 persistent upgrade milestones.
- **Live Layout Skin Overrides**: Theme packs such as `herdr-harry-potter` (reskinned as Spell Run with Hogwarts chambers and exploding cauldrons), `herdr-star-wars`, and `herdr-doomsday-heroes` inject custom sprite sheets, palettes, and deck scripts cleanly.
- **Zero-Interference Focus & Auto-Pause**: Respects strict non-intrusive focus rules, pauses automatically if the workspace hides or loses focus, and disables gameplay immediately when **Thinking only** mode detects an idle or blocked agent.
- **Deterministic Asset Pipeline**: Sprite sheets, upgrade icons, and gallery preview posters are compiled deterministically from source palettes via automated Python generators.
