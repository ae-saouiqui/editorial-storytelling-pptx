# Storytelling & Editorial Slide Archetypes

Distilled patterns for creating clean, high-trust, academic and technical presentations
without boxed "AI-slop" card grids.

## Zero-AI-Slop Design Checklist

- **Pure white canvas (`#FFFFFF`)** with restrained ink (`#0F172A`), body slate (`#475569`),
  muted meta (`#64748B`), and hairline dividers (`#E2E8F0`).
- **No boxed card grids** for bullet lists or agent directories. Instead, separate columns
  with thin vertical hairlines (`1.0–1.1 pt`) and anchor each item with a glowing circular
  icon badge + monospace kicker + crisp title + 2-line body.
- **Rich multi-color titles**: pair obsidian `#0F172A` with one highlighted keyword in the
  chapter accent color (e.g., `"System "` + `"Architecture"` or `"Evaluation "` + `"Benchmark"`).
- **Consistent editorial header**:
  - Top-left: `38×38 pt` transparent brand emblem (`!!brand_logo`) + vertical accent bar.
  - Kicker (`Consolas`, `8.5–10 pt`, tracked uppercase) → Title (`Bahnschrift`, bold) →
    1-line subtitle (`Segoe UI`, slate) → hairline rule at `y = 82–90 pt`.
  - Top-right: `36 pt` glowing circular chapter badge carrying a `Segoe MDL2 Assets` glyph.
- **Bottom-right slide counter**: `01 / N` .. `N / N` in `Consolas` muted slate.
- **Zero on-slide click instructions**: never print *"clic"*, *"étape par étape"*, or
  *"1 par clic"*. Keep all `[Clic N]` cues inside PowerPoint Speaker Notes.
- **Accessible oral framing**: avoid unexplained internal filenames or harsh jargon
  (e.g., say *"modèle classique sans graphe / Référence"* rather than *"baseline"* when
  preferred by the speaker).

## Proven Slide Archetypes (`960×540 pt` 16:9 Canvas)

### 1. Cover → Morph Zoom into Hub-and-Spoke Plan
- **Slide 1 (Cover):** Emblem logo, multi-color main title, concise academic subtitle,
  horizontal accent bar, author & supervisor block, and an animated graph/network GIF on the
  right (`!!s1_graph_gif`).
- **Slide 2 (Plan):** Morph-zoom seamlessly from Slide 1 into a central hub surrounded by
  outlined circular axis nodes (each with a unique icon and non-black glowing outline color).
  On each click, light up one spoke + node outline + concise axis title.

### 2. Dedicated Chapter Title Slide
- Insert a breathing-room title slide before each major chapter.
- Left: large `136 pt` glowing circular chapter number (`01`, `02`, ...).
- Center: monospace chapter kicker + **single-line** rich title (watch width/font size so
  long French titles stay on 1 line, e.g., `32–34 pt` across `465 pt`) + 2-line summary.
- Right: optional signature looping GIF motif reinforcing the brand theme (e.g., descending
  emblem on a silk thread).

### 3. Traditional Approaches → Gray-Out & Warning Wipe
- Present 3 competing classical methods side by side, each revealed by click with its own
  mini animated visual.
- On the final click (pivoting to the proposed approach): **dim/gray out** the 3 methods and
  reveal a dramatic movie-style warning banner / central question explaining their shared
  blind spot before transitioning to the solution.

### 4. Click-Swapped Problem/Solution Narrative
- Left half: stacked illustrations sharing exact `(x, y, w, h)`. Clicking pillar `k` fades
  in illustration `k` while fading out illustration `k - 1` (`Exit = msoTrue`).
- Right half: 3 editorial pillars revealed progressively alongside their synced visual.
- Optional pivot finale: a clean thinking-person visual with a **single thought cloud**
  posing the central research question (no nested rectangles).

### 5. Full-Width Spotlight Architecture / Workflow Stack
- Center a `1000×562` diagram at `(100, 98, 760, 427 pt)` — remove side text columns so the
  architecture owns the slide.
- Layer stack (identical coordinates):
  - Base (`0`): dimmed grayscale ghost blueprint.
  - Clicks `1..K`: one sharply lit colored layer per click (previous layer fades out).
  - Final Click (`K+1`): full-color animated GIF with pulsing flow indicators.
- For multi-agent or pipeline diagrams: prefer clean **rounded-rectangle nodes with distinct
  vector icons**, scaling the orchestrator/supervisor node slightly larger to signal hierarchy.

### 6. Native Vector Grouped Bar Chart + Academic Citations
- Build bars as native PowerPoint rectangles (never flattened bitmap charts) so every value
  stays editable and crisp.
- Reveal model-by-model on click:
  - Bars grow upward using `msoAnimEffectWipe` + `msoAnimDirectionUp`.
  - Sync each click with its right-side editorial pillar (icon badge, full model name, short
    key insight) and highlight the winning model with a soft colored glow shadow.
- Place **verified paper citations** directly beneath the x-axis labels in single-line
  `7.0 pt` muted text spaced `13 pt` apart (`• MODEL : Authors, "Title", Venue Year.`).
  Reserve ~`42 pt` between the x-axis metric labels and the bottom hairline divider.

### 7. Component Constellation & Future Perspectives
- **Agent / Module Overview:** 3 hairline-separated columns (e.g., *Control*, *Parallel
  Specialists*, *Synthesis*), glowing circular icons, zero boxes.
- **Future Roadmap (3 columns):** 3 bespoke `260×150 pt` (`520×300 px` retina) SVG-exported
  PNG illustrations above uppercase monospace tags, bold titles, accent underlines, and
  concise 2-line descriptions — revealed left-to-right on click.

### 8. Curvy Roadmap & Step-by-Step Lifecycle Diagrams (Course Decks)
- **Curvy Journey Roadmap:** Draw a smooth sine/bezier curve connecting numbered circular
  chapter nodes (`01..06`), alternating labels above and below the wave with a tiny top-right
  stepper indicator for constant orientation.
- **Glowing Focus Cycle:** Place 3–5 horizontal nodes connected by arrows; on each step,
  scale/glow the active node in its accent color while muting inactive nodes to light slate.
- **Two-Node Push Lifecycle:** Frame a control node (left) and target node (right) with
  animated dashed request/response arrows, protocol badges, and a numbered pill bar along
  the top highlighting the active execution phase.
- **Fleet Convergence Visual:** Contrast a chaotic red/amber grid (*drift / failures*) with
  a synchronized green grid (*100 / 100 identical*) driven by a concise code snippet.

### 9. Live Demo Guide & Closing Slide
- **Live Demo:** 3 sequential numbered steps (Input UI → Core Execution → Output & Audit).
- **Closing:** Centered large emblem logo (`92×92 pt`), `"Merci pour votre attention"`,
  accent bar, Q&A subtitle, authors & supervisor.
