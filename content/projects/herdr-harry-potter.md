## Overview

Harry Potter for Herdr (`herdr-harry-potter`) brings a two-appearance Wizarding World layout to the Herdr desktop workspace. Spaces map to seven iconic Hogwarts & Wizarding locations (*Great Hall*, *Hogwarts Express*, *Gryffindor Tower*, *Slytherin Dungeon*, *Quidditch Pitch*, *Diagon Alley*, *Astronomy Tower*), while AI coding agents are cast across 15 pixel-art wizards and creatures led by Harry, Hermione, Ron, Dumbledore, Snape, and Lord Voldemort on **Slytherin (Dark)**.

Its **Gryffindor (Light)** parchment theme and **Slytherin (Dark)** emerald-slate theme pair coordinated backdrops, status chimes, owl-post alerts, an animated **Dueling Club** wand arena (`hogwarts-arena`), and **Spell Run**—a deep Hogwarts skin override running directly on top of the `bomb-run` arcade engine.

## Key Capabilities

- **Gryffindor & Slytherin Coordinated Themes**: Switches parchment/scarlet light surfaces and dungeon/emerald dark surfaces cleanly via command palette or `hogwarts-systems.light` / `hogwarts-systems.dark`.
- **Dueling Club Wand Arena**: Supports four canonical presets (*Golden Trio*, *Hogwarts*, *Order*, *Allies*) plus custom 2-to-8 wizard duels with variable speed controls (`0.5x`, `1x`, `2x`) and reduced-motion support.
- **Spell Run Override Engine**: Replaces default `bomb-run` rooms, payloads, and HUD strings through `bomb-run-override.{js,json}` with 8 Hogwarts chambers, Exploding Cauldrons, Fiendfyre, and Time-Turner Echo spells.
- **Safe Pack Packaging**: Verified end-to-end against `herdr-app check` across all six custom `hogwarts-*` modules and standalone `bomb-run`.
