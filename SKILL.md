---
name: editorial-storytelling-pptx
description: >-
  Builds studio-grade, zero-AI-slop, story-driven PowerPoint (.pptx) presentations on
  Windows using PowerPoint Desktop COM (pywin32), Morph (!!) transitions, codec-free
  HTML5/SVG/Canvas looping GIF animations, click-driven spotlight layer stacks, native
  vector charts with academic citations, structured speaker notes, OOXML validation,
  and visual PNG inspection. Use this skill when creating or refining academic defenses,
  technical courses, architecture walkthroughs, research briefings, or pitch decks
  slide by slide.
---

# Editorial Storytelling PPTX

A battle-tested workflow for building clean, white-canvas, narrative-driven PowerPoint
presentations with smooth Morph choreography and codec-free animations — avoiding boxed
card grids, static stock templates, and broken MP4 embeds.

## Workflow Overview

Follow these five phases in order (especially when building a deck slide by slide):

### Phase 1 — Brand Identity & Narrative Agreement
1. Lock a **restrained non-black editorial palette** on a crisp `#FFFFFF` canvas:
   - Primary ink `#0F172A`, body slate `#475569`, muted captions `#64748B`, hairlines `#E2E8F0`.
   - 1–2 brand accent colors (e.g., royal blue `#1D4ED8` + crimson `#DC2626`) plus harmonious
     chapter accents for visual wayfinding.
2. Lock typography: `Bahnschrift` (titles), `Segoe UI` (body), `Consolas` (kickers, tags, metrics),
   and `Segoe MDL2 Assets` (crisp vector icon glyphs).
3. Agree on the **slide-by-slide outline**, chapter rhythm, authors/supervisor metadata,
   and language before generating heavy assets. Use a custom transparent emblem logo (e.g.,
   `512×512` PNG) carried across slides with the persistent Morph name `!!brand_logo`.

### Phase 2 — Visual Asset Generation (Zero MP4)
Read [gif_and_svg_pipeline.md](./references/gif_and_svg_pipeline.md) before authoring visuals.
1. Generate **codec-free looping GIFs** (`loop=0`, Pillow `MEDIANCUT` quantization) and
   **2× retina static PNGs** from HTML5/SVG/Canvas using headless Microsoft Edge CDP +
   `websockets`. Never embed MP4 videos unless the user explicitly asks for video.
2. For complex system architecture diagrams, generate or edit a **clean static base image**
   first (no frozen animation dots). If editing an existing diagram with an image generator,
   **always inspect and show the image to the user for approval before slicing spotlight layers
   or modifying any `.pptx`**.
3. Slice multi-layer architecture or workflow diagrams into:
   - `*_0_ghost.png` (grayscale blended 78% toward white),
   - `*_1_layer.png` .. `*_k_layer.png` (dimmed ghost + sharp full-color feathered crop +
     colored outer glow & border),
   - `*_full_animated.gif` (full-color finale with subtle pulsing flow indicators).

### Phase 3 — Editorial Layout & Storytelling Patterns
Read [storytelling_patterns.md](./references/storytelling_patterns.md) when designing slides.
- Enforce a **16:9 `960×540 pt`** editorial grid with generous whitespace, hairline dividers,
  floating circular icon nodes with colored glow, and **zero boxed card grids**.
- **Never put click hints on the slide canvas** (no *"click to reveal"*, *"étape par étape"*,
  or instruction captions). Put `[Clic N]` cues exclusively inside Speaker Notes.
- Use **persistent `!!` names** (`!!accent_bar`, `!!brand_logo`, `!!sN_badge`) for seamless
  PowerPoint Morph transitions across consecutive slides.
- Include **verified academic paper citations** directly beneath benchmark charts on clean
  single lines with zero wrapping collisions.
- Keep spoken terminology accessible to the jury (explain acronyms on first mention; avoid
  unexplained jargon or source-code filenames unless specifically asked).

### Phase 4 — PowerPoint Desktop COM Build (`pywin32`)
Read [com_pipeline.md](./references/com_pipeline.md) before writing or modifying build scripts.
1. Build slides through `win32com.client.Dispatch("PowerPoint.Application")` wrapped in a
   `RetryProxy` to handle transient COM `RPC_E_CALL_REJECTED` errors.
2. Use a **two-pass save** to embed fonts reliably (`SaveAs(tmp)`, reopen, export PNGs at
   `1280×720`, then `SaveAs(out, 24, msoTrue)`).
3. Enumerate **every slide** (`01 / N` .. `N / N`) and populate **every Speaker Note** with
   a concise, jury-ready oral speech synchronized with `[Clic k]` animation groups.
4. Optional companion deliverable: render an **A4 printable oral-speech PDF** via headless
   Edge `--print-to-pdf --no-pdf-header-footer` using the exact same approved speeches.

### Phase 5 — Mandatory Validation & Visual QA
1. Run the OOXML integrity validator on the generated `.pptx`:
   ```powershell
   python <path-to-validator>\validate_pptx.py <output.pptx>
   ```
   Require **`Total OOXML errors: 0`** before delivering. (Off-slide Morph carry-over warnings
   like `!!s1_graph_gif` and `NO MORPH` on Slide 1 are expected.)
2. Visually inspect every new or modified `SlideN.PNG` using image inspection:
   - Check title wrapping (chapter titles must not collide with subtitles).
   - Check bottom citations, dividers, and slide numbers for clipping or overlap.
   - Check GIF/spotlight alignment (remember PowerPoint static PNG exports show frame 0 of GIFs
     and the top overlapping layer of click-swapped stacks).
3. Preserve earlier deck variants untouched when creating a new themed edition.

## References
- [Storytelling & Slide Archetypes](./references/storytelling_patterns.md)
- [HTML5/SVG → Edge CDP → GIF & Spotlight Pipeline](./references/gif_and_svg_pipeline.md)
- [PowerPoint Desktop COM (`pywin32`) Build Guide](./references/com_pipeline.md)
