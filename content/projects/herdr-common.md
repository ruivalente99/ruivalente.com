## Overview

Herdr Common (`herdr-common`) is the shared mod runtime, schema validator, sync compiler, and regression test harness powering themed Herdr workspace packs—including `herdr-doomsday-heroes`, `herdr-star-wars`, and `herdr-harry-potter`—alongside two standalone community mods (**Bomb Run** and **Doom Scroll**).

Instead of copying and drifting thousands of lines of JavaScript across multiple layout repositories, `herdr-common` centralizes the shared `agents`, `alerts`, `arena`, `status`, `systems`, and `tabs` engines and exposes the `herdr-pack` CLI to synchronize, inspect, validate, and test every downstream pack from declarative configuration files.

## Key Capabilities

- **Declarative Pack Sync Compiler**: `src/sync.mjs` and `src/schema.mjs` validate pack manifests and regenerate themed mods, layout JSON blueprints, and safe backup-enabled `install.sh` scripts deterministically.
- **Unified Workspace Mod Engines**: Provides battle-tested shared implementations for priority agent sorting, sub-agent folding, Git fleet status, arena combat loops, status counts, and light/dark theme switching.
- **Standalone Gallery Mods**: Houses self-contained `bomb-run/` and `doom-scroll/` packages complete with `RECIPE.md` installation specs, `keys.json` shortcuts, SVG icons, and macOS Swift interop.
- **Cross-Pack Automated Regression Suite**: Built with zero external runtime dependencies on native Node ESM and `node:test`, verifying every pack repository via `herdr-pack validate --all` and `herdr-pack test --all`.
