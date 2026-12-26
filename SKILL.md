---
name: editorial-storytelling-pptx
description: >-
  Cross-platform skill (Linux, macOS, Windows) for building studio-grade, zero-AI-slop,
  story-driven PowerPoint (.pptx) presentations with Remotion motion clips, codec-free
  HTML5/SVG looping GIFs, click-driven spotlight layer stacks, Morph (!!) transitions,
  native vector charts with academic citations, structured speaker notes, OOXML integrity
  validation, and visual PNG QA. Use when creating or refining academic defenses,
  technical courses, architecture walkthroughs, research briefings, or pitch decks
  slide by slide.
---

# Editorial Storytelling PPTX

A cross-platform workflow (Linux, macOS, Windows) for building clean, white-canvas,
narrative-driven PowerPoint presentations with kinetic visuals, Morph choreography, and
reliable animations — avoiding boxed card grids, stock templates, and brittle video embeds.

## Workflow Overview

Follow these five phases in order (especially when building a deck slide by slide):

### Phase 1 — Brand Identity & Narrative Agreement
1. Lock a **restrained editorial palette** on a crisp `#FFFFFF` canvas:
   - Primary ink `#0F172A`, body slate `#475569`, muted captions `#64748B`, hairlines `#E2E8F0`.
   - 1–2 brand accent colors plus harmonious chapter accents for visual wayfinding.
2. Lock portable typography: clean sans-serif titles (e.g., `Bahnschrift` / `Calibri` / `Inter`),
   clean body font (`Segoe UI` / `Liberation Sans` / `Arial`), monospace metadata (`Consolas`
   / `JetBrains Mono`), and crisp vector SVG or Unicode/icon glyphs.
3. Agree on the **slide-by-slide outline**, chapter rhythm, speaker language, and metadata
   before generating heavy assets. Carry the brand emblem across slides with the persistent
   Morph name `!!brand_logo`.

### Phase 2 — Motion & Visual Asset Generation
Read [gif_and_svg_pipeline.md](./references/gif_and_svg_pipeline.md) before authoring visuals.
Choose the motion engine that fits the animation:
- **Option A — HTML5/SVG/Canvas → Headless Chromium/Chrome/Edge CDP → Pillow GIF (`loop=0`):**
  ideal for zero-Node setups, 2× retina vector cards, node graphs, and deterministic frame capture.
- **Option B — Remotion (`React` + `TypeScript`):** ideal for physics-eased roadmaps, glowing
  focus cycles, code-to-fleet scenes, and complex multi-beat UI choreography — exported as MP4
  or converted to lightweight codec-free **looping GIFs** via `ffmpeg` + Pillow.
- **Complex Architecture & Workflow Diagrams:** start from a clean static base diagram (no frozen
  animation dots) and slice into ghost (`*_0_ghost.png`), colored spotlight frames
  (`*_k_layer.png`), and a full animated finale (`*_full_animated.gif`). If editing with an AI
  image generator, **always show the edited diagram to the user for approval first**.

### Phase 3 — Editorial Layout & Storytelling Patterns
Read [storytelling_patterns.md](./references/storytelling_patterns.md) when designing slides.
- Enforce a **16:9 `960×540 pt`** editorial grid with generous whitespace, hairline dividers,
  floating circular icon nodes with subtle glow, and **zero boxed card grids**.
- **Never put click instructions on the slide canvas** (no *"click to reveal"* labels). Put
  `[Click N]` cues exclusively inside Speaker Notes.
- Use **persistent `!!` names** (`!!accent_bar`, `!!brand_logo`, `!!sN_badge`) for seamless
  PowerPoint Morph transitions across consecutive slides.
- Place verified academic paper citations beneath benchmark charts on clean single lines.
- Keep spoken wording accessible to non-specialist reviewers (explain acronyms clearly).

### Phase 4 — Cross-Platform PPTX Build
Read [pptx_build_pipeline.md](./references/com_pipeline.md) before writing or editing build scripts.
Pick the build backend matching the host OS:
1. **Cross-Platform Core (Linux, macOS, Windows) — `python-pptx`:** builds clean `.pptx`
   slides with editable native shapes, charts, vector tables, speaker notes, slide counters
   (`01 / N`), and looping GIF / Remotion media anywhere Python runs.
2. **Optional Windows Enhancement — PowerPoint Desktop COM (`pywin32`):** when running on
   Windows with PowerPoint Desktop, adds direct `ppEffectMorphByObject`, `TimeLine.MainSequence`
   click animations, font embedding, and native slide PNG export.
3. Optional companion deliverable: render an **A4 printable speaker script PDF** via headless
   Chromium / Chrome / Edge `--print-to-pdf --no-pdf-header-footer`.

### Phase 5 — Mandatory Validation & Visual QA
1. Run an OOXML integrity check on the generated `.pptx` and verify **`Total OOXML errors: 0`**.
2. Export every slide to PNG for visual inspection:
   - **Linux / macOS:** `soffice --headless --convert-to pdf deck.pptx` followed by
     `pdftoppm -png -r 150 deck.pdf Slide`.
   - **Windows:** PowerPoint COM `pres.Export(...)` or LibreOffice headless.
3. Inspect new or edited slides using an image reader to catch title wrapping, citation clipping,
   low contrast, or layer misalignment before finishing.

## References
- [Storytelling & Slide Archetypes](./references/storytelling_patterns.md)
- [Remotion, HTML5/SVG & Spotlight GIF Pipeline](./references/gif_and_svg_pipeline.md)
- [Cross-Platform PPTX Build Guide (python-pptx & Windows COM)](./references/com_pipeline.md)
