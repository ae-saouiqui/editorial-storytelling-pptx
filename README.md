# Editorial Storytelling PPTX

> A **global, reusable AI Agent Skill** for building studio-grade, zero-AI-slop, story-driven PowerPoint (`.pptx`) presentations — complete with Morph choreography, codec-free looping GIFs, click-driven spotlight walkthroughs, native vector charts with academic citations, and synchronized speaker notes.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Platform: Windows](https://img.shields.io/badge/Platform-Windows%2010%2F11-0078D6.svg)](#prerequisites)
[![PowerPoint: COM + Morph](https://img.shields.io/badge/PowerPoint-COM%20%2B%20Morph-D24726.svg)](#key-capabilities)
[![Format: Antigravity Skill](https://img.shields.io/badge/Skill-SKILL.md%20Standard-7C3AED.svg)](#global-installation)

---

## Live Animation Showcase — Why Trust This Skill?

Every preview below was produced using the exact editorial storytelling principles, color restraint, motion choreography, and rendering pipelines documented in this skill — across **two real-world projects**:

1. **Ansible Demystified** — An interactive technical Infrastructure-as-Code course deck.
2. **FinSwarm** — A 21-slide academic defense deck on Graph Neural Networks & Multi-Agent Fraud Investigation.

### From **Ansible Demystified** (Technical Course Style)

| Animation Type | Live Preview |
| :--- | :---: |
| **Curvy Journey Roadmap**<br>Smooth bezier path connecting numbered chapter nodes with alternating labels and a persistent stepper indicator. | <img src="./assets/showcase/ansible_roadmap.gif" width="420" alt="Ansible Curvy Journey Roadmap animation"> |
| **Glowing Focus Cycle**<br>Horizontal workflow where each step scales and glows in its accent color while inactive steps mute to light slate. | <img src="./assets/showcase/ansible_dev_cycle.gif" width="420" alt="Ansible Glowing Focus Cycle animation"> |
| **Two-Node Push Lifecycle**<br>Control node → Managed node execution flow with animated dashed arrows, protocol badges, JSON payload return, and phase pills. | <img src="./assets/showcase/ansible_ssh_lifecycle.gif" width="420" alt="Ansible SSH Push Lifecycle animation"> |
| **Code-to-Fleet Convergence**<br>Minimal declarative YAML snippet driving a synchronized 100-server fleet convergence visual. | <img src="./assets/showcase/ansible_iac_scale.gif" width="420" alt="Ansible IaC 100-Server Convergence animation"> |

### From **FinSwarm** (Academic Defense & AI Architecture Style)

| Animation Type | Live Preview |
| :--- | :---: |
| **Animated Cover Network**<br>Codec-free looping graph visual (`loop=0`) built in HTML5/SVG and Morph-zoomed (`!!`) directly into the deck plan. | <img src="./assets/showcase/finswarm_cover_graph.gif" width="420" alt="FinSwarm Animated Cover Graph"> |
| **Descending Chapter-Intro Motif**<br>Custom animated emblem (Finance Spider rappelling down its silk web) dropped into every chapter divider for cohesive storytelling. | <img src="./assets/showcase/finswarm_chapter_spider_drop.gif" width="420" alt="FinSwarm Falling Spider Chapter Intro"> |
| **Pink Warning-Wipe Pivot**<br>Three classical approaches appear, dim smoothly to gray, and a luminous coral-pink movie-style alert banner wipes across to pose the core research question. | <img src="./assets/showcase/finswarm_alert_wipe.gif" width="420" alt="FinSwarm Pink Alert Warning Wipe"> |
| **Heroic Solution Reveal**<br>Kinetic emblem convergence introducing FinSwarm as the unified answer to the three operational bottlenecks. | <img src="./assets/showcase/finswarm_hero_intro.gif" width="420" alt="FinSwarm Heroic Introduction"> |
| **Attention-Weighted Pipeline**<br>Shows multi-head attention weights filtering noisy neighbors and propagating rare fraud signals. | <img src="./assets/showcase/finswarm_gnn_pipeline.gif" width="420" alt="FinSwarm Attention-Weighted GNN Pipeline"> |
| **Click-by-Click Architecture Spotlight**<br>Dimmed grayscale ghost blueprint → one sharply lit colored layer per click → full-color diagram finale. | <img src="./assets/showcase/finswarm_arch_spotlight.gif" width="420" alt="FinSwarm Architecture Spotlight Stack"> |
| **Animated Multi-Agent Workflow**<br>Rounded-rectangle pipeline with distinct vector icons, dominant orchestrator node, and continuous animated flow pulses. | <img src="./assets/showcase/finswarm_langgraph_flow.gif" width="420" alt="FinSwarm LangGraph Animated Flow"> |

### Native Editable Layouts & Data Visualization

| Slide Pattern | Preview |
| :--- | :---: |
| **Morph Hub-and-Spoke Plan**<br>Persistent `!!` shape naming zooms seamlessly from Slide 1 into outlined circular axis nodes with luminous glow. | <img src="./assets/showcase/finswarm_morph_plan.png" width="420" alt="FinSwarm Morph Hub and Spoke Plan"> |
| **Native Vector Benchmark Chart + Paper Citations**<br>Editable PowerPoint bars growing upward on click, synced takeaways, and single-line academic citations beneath the axis. | <img src="./assets/showcase/finswarm_benchmark_chart.png" width="420" alt="FinSwarm Native Benchmark Chart with Citations"> |

---

## Key Capabilities

- **Zero-AI-Slop White Canvas:** Clean editorial grid (`16:9`, `960×540 pt`), hairline dividers, glowing floating icon nodes, restrained typography (`Bahnschrift` + `Segoe UI` + `Consolas`), and **zero boxed card grids**.
- **Smooth Morph Choreography (`!!` convention):** Seamless camera zooms, persistent brand emblems, and sliding accent bars across consecutive slides.
- **Codec-Free Looping GIFs & 2× Retina PNGs:** Rendered via HTML5/SVG/Canvas → headless Microsoft Edge CDP → Pillow `MEDIANCUT` quantization (`loop=0`). Plays natively on any PowerPoint install without broken MP4 codecs.
- **Click-Driven Spotlight Stacks:** Automatically dims static architecture diagrams into a grayscale blueprint and reveals one colored layer per click before ending on a full animated view.
- **AI Image-Edit Approval Gate:** Always edits clean static base images (never frozen GIF frames) and previews updates before rebuilding slides.
- **Native Editable Charts + Verified Citations:** Builds real vector bars in PowerPoint (with upward wipe animations) paired with single-line academic references beneath the x-axis.
- **Clean Canvas + Jury-Ready Speaker Notes:** Zero *"click here"* hints on slides; all `[Clic N]` oral cues live inside Speaker Notes (plus optional A4 printable speech PDF).
- **Mandatory Integrity & Visual QA:** OOXML validation (`Total OOXML errors: 0`) plus visual inspection of every rendered `SlideN.PNG`.

---

## Folder Structure

```text
editorial-storytelling-pptx/
├── README.md                              # Overview, live animation showcase & npx install guide
├── SKILL.md                               # Agent skill instructions (YAML frontmatter + 5-phase workflow)
├── package.json                           # Zero-dependency npx / npm package manifest
├── bin/
│   └── install.js                         # Cross-platform installer (global or --local)
├── requirements.txt                       # Python dependencies (pywin32, Pillow, websockets)
├── LICENSE                                # MIT License
├── .gitignore                             # Excludes caches, temp renders, PPTX/PDF build outputs
├── references/
│   ├── storytelling_patterns.md           # Zero-AI-slop checklist & 9 proven slide archetypes
│   ├── gif_and_svg_pipeline.md            # Edge CDP → Pillow GIF/PNG & spotlight layer slicer
│   └── com_pipeline.md                    # Windows PowerPoint Desktop COM (pywin32) build guide
└── assets/
    └── showcase/                          # Optimized live GIF & PNG previews from Ansible & FinSwarm
```

---

## Prerequisites

- **OS:** Windows 10 / 11 *(for native PowerPoint Desktop COM automation & Morph transitions)*
- **Microsoft PowerPoint Desktop** *(installed locally)*
- **Microsoft Edge** *(used in `--headless=new` mode for SVG/HTML5 capture & optional PDF export)*
- **Python 3.10+**

### Install Python Dependencies

```powershell
pip install -r requirements.txt
```

Or directly:

```powershell
pip install pywin32 Pillow websockets
```

| Package | Role |
| :--- | :--- |
| `pywin32` | Controls Microsoft PowerPoint Desktop via COM (Morph, animations, font embedding, PNG export) |
| `Pillow` | Assembles looping GIFs (`loop=0`), slices spotlight overlays, and processes images |
| `websockets` | Drives headless Microsoft Edge over Chrome DevTools Protocol (CDP) to capture crisp frames |

*(Optional companion skill: `pptx-ooxml-integrity-validator` to verify `Total OOXML errors: 0` before delivery.)*

---

## One-Command Installation (No PowerShell Required)

Requires **Node.js 18+** (works on Windows, macOS, and Linux).

### Option 1 — Direct via `npx` from GitHub (Recommended)

```bash
# Global install (available in every Antigravity project)
npx github:ae-saouiqui/editorial-storytelling-pptx

# Project-specific install (into ./.agents/skills/)
npx github:ae-saouiqui/editorial-storytelling-pptx --local
```

### Option 2 — Via `npx skills` CLI

```bash
# Global install
npx skills add ae-saouiqui/editorial-storytelling-pptx -g

# Project-specific install
npx skills add ae-saouiqui/editorial-storytelling-pptx
```

*(Note: PowerPoint COM `pywin32` execution requires Windows + PowerPoint Desktop; HTML5/SVG GIF authoring and slide narrative patterns work everywhere.)*

<details>
<summary>Manual install (git clone)</summary>

```bash
git clone https://github.com/ae-saouiqui/editorial-storytelling-pptx.git
```

Then copy the folder into `~/.gemini/config/skills/editorial-storytelling-pptx` (global) or `<your-project>/.agents/skills/editorial-storytelling-pptx` (project-specific).

</details>

---

## Example Prompts to Trigger the Skill

- *"Use `editorial-storytelling-pptx` to build a 15-slide technical course deck with a curvy roadmap, step-by-step lifecycle GIFs, and Morph transitions."*
- *"Build my academic defense presentation slide by slide on a white canvas using `editorial-storytelling-pptx` — zero AI-slop cards, codec-free GIFs, and synchronized speaker notes."*
- *"Turn this architecture diagram into a click-by-click spotlight reveal slide ending with a pulsing flow GIF."*
- *"Create a native PowerPoint grouped bar chart comparing our 3 models with academic paper citations beneath the axis."*

---

## How the 5-Phase Workflow Works

1. **Brand Identity & Narrative Plan** — Lock a restrained non-black palette on `#FFFFFF`, typography (`Bahnschrift` / `Segoe UI` / `Consolas`), logo emblem (`!!brand_logo`), and slide-by-slide outline.
2. **Visual Asset Generation (Zero MP4)** — Render looping GIFs and 2× retina PNGs via HTML5/SVG → Edge CDP → Pillow; slice architecture diagrams into ghost + colored spotlight layers (with user approval gate on AI-edited diagrams).
3. **Editorial Layout & Storytelling Patterns** — Apply the 9 proven slide archetypes across a `960×540 pt` grid with zero on-slide click hints.
4. **PowerPoint Desktop COM Build (`pywin32`)** — Automate Morph `!!` transitions, click choreography, embedded fonts (two-pass save), automatic slide numbering (`01 / N`), and Speaker Notes.
5. **Validation & Visual Review Loop** — Enforce `Total OOXML errors: 0` and visually inspect every rendered `SlideN.PNG` before finishing.

---

## License

Released under the [MIT License](./LICENSE). Free to use, adapt, and share for your own presentations.
