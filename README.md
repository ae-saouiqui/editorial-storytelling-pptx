# Editorial Storytelling PPTX

> A **cross-platform, reusable AI Agent Skill** (Linux, macOS, Windows) for creating studio-grade, zero-AI-slop, **clickable** PowerPoint (`.pptx`) presentations — combining **Remotion** motion graphics, **HTML5/SVG** animations, **Morph (`!!`) choreography**, click-driven **spotlight walkthroughs**, **native editable charts**, and **synchronized speaker notes**.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![OS: Linux | macOS | Windows](https://img.shields.io/badge/OS-Linux%20%7C%20macOS%20%7C%20Windows-0078D6.svg)](#prerequisites)
[![Node: >=18](https://img.shields.io/badge/Node-%3E%3D18-339933.svg)](#quick-install)
[![Engines: python-pptx · Remotion · COM](https://img.shields.io/badge/Engines-python--pptx%20%C2%B7%20Remotion%20%C2%B7%20COM-7C3AED.svg)](#how-the-5-phase-workflow-works)

### Quick Install

```bash
# Global install (Linux / macOS / Windows)
npx github:ae-saouiqui/editorial-storytelling-pptx

# Current project only (./.agents/skills/)
npx github:ae-saouiqui/editorial-storytelling-pptx --local
```

---

## What You Can Build With This Skill

Using this skill, your AI agent produces cohesive, white-canvas presentations combining **Remotion** motion graphics, **HTML5/SVG** animations, native **Morph transitions**, and click-driven interactive storytelling. Every preview below is a real pattern you can generate for technical courses, academic defenses, architecture reviews, or product pitches:

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/ansible_roadmap.gif" width="400" alt="Curvy Journey Roadmap">
      <br><sub><b>Curvy Journey Roadmap (Clickable)</b><br>Bezier path revealing numbered chapter nodes one click at a time, with alternating captions and a live stepper indicator.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/ansible_dev_cycle.gif" width="400" alt="Glowing Focus Cycle">
      <br><sub><b>Glowing Focus Cycle</b><br>Sequential workflow where each step scales and glows in its accent hue while inactive nodes mute.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/ansible_ssh_lifecycle.gif" width="400" alt="Two-Node Protocol Lifecycle">
      <br><sub><b>Two-Node Protocol Lifecycle</b><br>Animated request/response arrows, protocol badges, payload return, and phase pills.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/ansible_iac_scale.gif" width="400" alt="Code-to-Fleet Convergence">
      <br><sub><b>Code-to-Fleet Convergence</b><br>Concise code snippet driving a synchronized 100-node state convergence grid.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_cover_graph.gif" width="400" alt="Animated Cover Network">
      <br><sub><b>Animated Cover Network</b><br>Codec-free looping network visual designed to Morph-zoom smoothly into the presentation plan.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_chapter_spider_drop.gif" width="400" alt="Drop-In Chapter Emblem">
      <br><sub><b>Drop-In Chapter Emblem</b><br>Signature animated motif integrated seamlessly into clean chapter divider slides.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_alert_wipe.gif" width="400" alt="Pink Warning-Wipe Pivot">
      <br><sub><b>Warning-Wipe Pivot (Clickable)</b><br>Reveals competing methods click by click, then dims them to gray and wipes a luminous alert banner to frame the core problem.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_hero_intro.gif" width="400" alt="Heroic Solution Reveal">
      <br><sub><b>Kinetic Solution Reveal</b><br>Dynamic geometric assembly introducing your platform or thesis right after the problem statement.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_gnn_pipeline.gif" width="400" alt="Weighted Signal Pipeline">
      <br><sub><b>Weighted Signal Pipeline</b><br>Step-by-step animated scoring/inference pipeline with crisp typography on a pure white stage.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_arch_spotlight.gif" width="400" alt="Click-by-Click Architecture Spotlight">
      <br><sub><b>Click-by-Click Architecture Spotlight</b><br>Grayscale ghost blueprint → one colored glowing layer per click → full animated system view.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_langgraph_flow.gif" width="400" alt="Animated Multi-Agent Workflow">
      <br><sub><b>Animated Workflow Pipeline</b><br>Icon-badged rounded nodes, dominant orchestrator node, and continuous animated flow pulses.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="./assets/showcase/finswarm_morph_plan.png" width="400" alt="Morph Hub-and-Spoke Plan">
      <br><sub><b>Morph Hub-and-Spoke Plan (Clickable)</b><br>Persistent <code>!!</code> shapes zoom from Slide 1, then each colored axis branch and glowing node reveals one click at a time.</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center" valign="top">
      <img src="./assets/showcase/finswarm_benchmark_chart.png" width="540" alt="Native Vector Benchmark Chart with Academic Citations">
      <br><sub><b>Native Clickable Benchmark Chart + Paper Citations</b><br>Each model's upward-growing bars and right-hand insights reveal per click, paired with single-line academic citations beneath the axis.</sub>
    </td>
  </tr>
</table>

---

## Key Capabilities

- **Zero-AI-Slop Editorial Grid:** Pure `#FFFFFF` canvas (`16:9`, `960×540 pt`), hairline dividers, glowing floating icon nodes, restrained typography, and **zero boxed card grids**.
- **Dual Motion Engine (Remotion + HTML5/SVG):** Author complex spring-physics scenes in **Remotion** (`React`/`TypeScript`) or lightweight **HTML5/SVG/Canvas** via headless Chromium/Chrome/Edge CDP (`websockets`) — exported to MP4 or **codec-free looping GIFs (`loop=0`)** that never fail across OSes.
- **Cross-Platform PPTX Build (`Linux`, `macOS`, `Windows`):**
  - **Portable Core (`python-pptx` + LibreOffice):** builds native `.pptx` shapes, charts, speaker notes, slide numbering, Morph XML, and PNG exports on Linux, macOS, and Windows.
  - **Optional Windows Enhancement (`pywin32` COM):** unlocks direct PowerPoint Desktop `TimeLine.MainSequence` click animations, TrueType font embedding, and native `Export("PNG")`.
- **Clickable Slides & Presenter-Paced Storytelling:** Every slide can be stepped **click by click** — hub-and-spoke branches connect one by one, pillars swap synchronized left-side illustrations on each click, architecture diagrams spotlight one glowing layer per click, and benchmark bars grow upward model by model.
- **Click-Driven Spotlight Stacks:** Automatically dims complex architecture diagrams into a grayscale blueprint and reveals one colored glowing layer per click before ending on a full animated view.
- **Custom Illustrations (SVG + Optional AI Artwork):** Generates crisp **2× retina SVG concept illustrations** (`520×300 px` → `260×150 pt`) out of the box with zero API keys required; when custom raster logos or artwork are needed, it uses your host agent's image generator (and falls back cleanly to SVG vectors if unavailable).
- **AI Diagram Approval Gate:** Always edits clean static base images (never frozen GIF frames) and asks for visual approval before slicing spotlight layers.
- **Clean Slides + Synchronized Speaker Notes:** Zero *"click here"* hints on slides; `[Click N]` oral cues live cleanly inside Speaker Notes (with optional A4 printable script PDF).
- **Mandatory QA:** OOXML validation (`Total OOXML errors: 0`) plus visual PNG inspection of every rendered slide.

---

## Folder Structure

```text
editorial-storytelling-pptx/
├── README.md                              # Overview, visual pattern gallery & cross-platform setup
├── SKILL.md                               # Agent skill instructions (YAML frontmatter + 5-phase workflow)
├── package.json                           # Zero-dependency cross-platform npx installer manifest
├── bin/
│   └── install.js                         # Cross-platform installer (Linux / macOS / Windows)
├── requirements.txt                       # Cross-platform Python deps (win32 COM optional via marker)
├── LICENSE                                # MIT License
├── .gitignore                             # Excludes caches, temp renders, PPTX/PDF build outputs
├── references/
│   ├── storytelling_patterns.md           # Zero-AI-slop checklist & 9 reusable slide archetypes
│   ├── gif_and_svg_pipeline.md            # Remotion, HTML5/SVG → CDP → Pillow GIF & spotlight slicer
│   └── com_pipeline.md                    # Cross-platform python-pptx & optional Windows COM guide
└── assets/
    └── showcase/                          # Visual pattern previews rendered with this skill
```

---

## Prerequisites

Works on **Linux**, **macOS**, and **Windows**:

- **Python 3.10+**
- **Headless Browser** (any of **Google Chrome**, **Chromium**, or **Microsoft Edge**) for HTML5/SVG capture & PDF scripts
- **Slide Renderer / Engine:**
  - *Linux / macOS / Windows:* **LibreOffice** (`soffice` + `pdftoppm`) for headless PDF/PNG slide visual QA
  - *Windows (optional enhanced COM):* **Microsoft PowerPoint Desktop** (unlocks `pywin32` Morph & click choreography)
- *(Optional for React-based animations)* **Node.js 18+**, **Remotion**, and **FFmpeg**

### Install Python Dependencies

```bash
pip install -r requirements.txt
```

| Package | Platform | Role |
| :--- | :--- | :--- |
| `python-pptx` | Linux / macOS / Windows | Cross-platform native `.pptx` slide, chart, and XML generation |
| `Pillow` | Linux / macOS / Windows | Assembles looping GIFs (`loop=0`), slices spotlight overlays, resizes media |
| `websockets` | Linux / macOS / Windows | Drives headless Chrome/Chromium/Edge via CDP for deterministic frame capture |
| `pywin32` | Windows only *(auto-skipped on Linux/macOS)* | Optional PowerPoint Desktop COM automation (click sequences, font embedding, PNG export) |

---

## One-Command Installation (Cross-Platform)

Requires **Node.js 18+** on Linux, macOS, or Windows.

### Option 1 — Direct via `npx` from GitHub (Recommended)

```bash
# Global install (into ~/.gemini/config/skills/ — available in all projects)
npx github:ae-saouiqui/editorial-storytelling-pptx

# Project-specific install (into ./.agents/skills/)
npx github:ae-saouiqui/editorial-storytelling-pptx --local
```

*(Lightweight: npm's `"files"` config excludes `./assets/showcase/`, so `npx` downloads only ~25 KB of skill instructions and references.)*

### Option 2 — Via `npx skills` CLI

```bash
npx skills add ae-saouiqui/editorial-storytelling-pptx -g
```

<details>
<summary>Manual install (git clone)</summary>

```bash
git clone https://github.com/ae-saouiqui/editorial-storytelling-pptx.git
```

Copy the folder into `~/.gemini/config/skills/editorial-storytelling-pptx` (global) or `<your-project>/.agents/skills/editorial-storytelling-pptx` (project-specific).

</details>

---

## Example Prompts to Trigger the Skill

- *"Use `editorial-storytelling-pptx` to build a 15-slide technical course deck with a Remotion curvy roadmap, lifecycle GIFs, and Morph transitions."*
- *"Build my academic defense deck slide by slide on a white canvas using `editorial-storytelling-pptx` — clickable pillars with synced illustrations, Morph transitions, and `[Click N]` speaker notes."*
- *"Turn this architecture diagram into a click-by-click spotlight reveal slide ending with a pulsing flow GIF."*
- *"Create a native PowerPoint grouped bar chart comparing our 3 models with single-line academic paper citations beneath the axis."*

---

## How the 5-Phase Workflow Works

1. **Brand Identity & Narrative Plan** — Lock a restrained editorial palette on `#FFFFFF`, portable typography, brand emblem (`!!brand_logo`), and slide-by-slide outline.
2. **Motion & Illustrations** — Generate **2× retina SVG concept cards** or use your host agent's image generator for custom artwork; render **Remotion** scenes or **HTML5/SVG** frames via headless browser CDP + Pillow (`loop=0`), and slice architecture diagrams into ghost + colored spotlight layers (with an approval gate before rebuilding).
3. **Editorial Layout & Storytelling Patterns** — Apply the 9 reusable slide archetypes across a `960×540 pt` grid with zero on-slide click instructions.
4. **Cross-Platform PPTX Build** — Generate `.pptx` cleanly via `python-pptx` (Linux/macOS/Windows) or PowerPoint Desktop COM (`pywin32` on Windows), with slide counters (`01 / N`) and synchronized Speaker Notes.
5. **Validation & Visual QA** — Verify `Total OOXML errors: 0` and visually inspect exported `SlideN.PNG` renders via LibreOffice/PowerPoint before finishing.

---

## License

Released under the [MIT License](./LICENSE). Free to use, adapt, and share for your own presentations.
