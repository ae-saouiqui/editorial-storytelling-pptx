# Motion Asset Pipeline: Remotion, HTML5/SVG & Spotlight Layers

Generate crisp, cross-platform animations (Linux, macOS, Windows) that play reliably in
PowerPoint, Keynote, and LibreOffice without broken video codecs.

---

## 1. Choosing Your Animation Engine

| Engine | Best For | Output Format |
| :--- | :--- | :--- |
| **HTML5/SVG + Headless Browser CDP (`websockets`)** | 2× retina cards, network graphs, pulsing pipelines, zero Node deps | Looping GIF (`loop=0`) & PNG |
| **Remotion (`React` + `TypeScript`)** | Spring physics, curvy SVG roadmaps, focus cycles, code-to-fleet scenes | MP4 (via `npx remotion render`) → Looping GIF |

> **Why convert Remotion / HTML5 clips to looping GIFs (`loop=0`)?** Looping GIFs never
> depend on OS video codecs, work cleanly across Windows, macOS, and Linux, and blend
> seamlessly on `#FFFFFF` slides. Keep MP4 only when audio or 60fps video playback is required.

---

## 2. Cross-Platform HTML5/SVG → Headless Browser CDP → Pillow GIF

Auto-detect Google Chrome, Chromium, or Microsoft Edge across Linux, macOS, and Windows:

```python
import platform, shutil
from pathlib import Path

def find_browser() -> str:
    candidates = [
        "google-chrome", "chromium", "chromium-browser",
        "microsoft-edge", "msedge",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    ]
    for c in candidates:
        found = shutil.which(c) or (c if Path(c).exists() else None)
        if found:
            return found
    raise FileNotFoundError("No Chromium/Chrome/Edge browser found on PATH.")
```

### Launch Flags & Deterministic Frame Capture
```python
proc = subprocess.Popen(
    [
        find_browser(),
        "--headless=new",
        "--disable-gpu",
        f"--remote-debugging-port={PORT}",
        f"--user-data-dir={profile_dir}",
        f"--window-size={W},{H}",
        html_path.as_uri(),
    ],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
```
- **2× Retina static illustrations:** author SVG at `viewBox="0 0 260 150"`, render at
  `W=520, H=300`, and place at `260×150 pt` in `.pptx`.
- **Deterministic frames:** expose `window.setFrame(t)` (`t ∈ [0, 1]`) and step `i` via CDP
  `Runtime.evaluate` + `Page.captureScreenshot` rather than relying on wall-clock sleeps.
- **Pillow GIF export:**
  ```python
  from PIL import Image

  quantized = [f.convert("RGB").quantize(colors=128, method=Image.MEDIANCUT) for f in frames]
  quantized[0].save(out_gif, save_all=True, append_images=quantized[1:], duration=int(1000 / fps), loop=0, optimize=True)
  ```

---

## 3. Remotion Workflow (React + TypeScript → Slide Clip / GIF)

1. Scaffold or open your Remotion project (`npx remotion render src/index.ts SceneId out.mp4`).
2. Design scenes on a **pure `#FFFFFF` stage matching slide dimensions** (`1920×1080` or
   stage ratio matching your target slot on slide).
3. Use `interpolate` + `spring` for clean beat-by-beat storytelling (e.g., node glow transitions,
   arrow stroke offsets, grid convergence).
4. Optional conversion from Remotion MP4 to lightweight cross-platform looping GIF:
   ```python
   # Decode PNG frames via ffmpeg (portable even with stripped ffmpeg builds) and quantize via Pillow
   subprocess.run(["ffmpeg", "-y", "-i", str(mp4_path), str(tmp_dir / "f_%04d.png")], check=True)
   # Sample stride frames, resize cleanly with Image.LANCZOS, and save with loop=0 + final hold frame
   ```

---

## 4. Spotlight Layer Slicer (Ghost + Highlighted Crops)

Turn any clean `1000×562` architecture or pipeline diagram into a click-by-click spotlight stack:

```python
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps

TW, TH = 1000, 562
RADIUS = 16

LAYERS = [
    ("layer_1_api.png",  (0.018, 0.300, 0.274, 0.728), (13, 148, 136)),
    ("layer_2_orch.png", (0.305, 0.300, 0.471, 0.728), (124, 58, 237)),
]

def build_spotlights(src_path: Path, out_dir: Path):
    base = Image.open(src_path).convert("RGBA").resize((TW, TH), Image.LANCZOS)
    gray = ImageOps.grayscale(base.convert("RGB")).convert("RGBA")
    dimmed = Image.blend(gray, Image.new("RGBA", (TW, TH), (255, 255, 255, 255)), 0.78)
    dimmed.convert("RGB").save(out_dir / "layer_0_ghost.png", "PNG")

    for fname, (nx0, ny0, nx1, ny1), (r, g, b) in LAYERS:
        box = [int(round(nx0 * TW)), int(round(ny0 * TH)), int(round(nx1 * TW)), int(round(ny1 * TH))]
        mask = Image.new("L", (TW, TH), 0)
        ImageDraw.Draw(mask).rounded_rectangle(box, radius=RADIUS, fill=255)
        comp = dimmed.copy()
        comp.paste(base, (0, 0), mask.filter(ImageFilter.GaussianBlur(2)))

        glow = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
        ImageDraw.Draw(glow).rounded_rectangle(box, radius=RADIUS, outline=(r, g, b, 190), width=6)
        comp = Image.alpha_composite(comp, glow.filter(ImageFilter.GaussianBlur(6)))

        border = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
        ImageDraw.Draw(border).rounded_rectangle(box, radius=RADIUS, outline=(r, g, b, 255), width=3)
        Image.alpha_composite(comp, border).convert("RGB").save(out_dir / fname, "PNG")
```

## 5. AI Diagram Edit Approval Gate

When updating a diagram with an image generator:
1. Always edit a **clean static base JPG/PNG** — never a frame extracted from an animated GIF.
2. Save to a **new filename**; never overwrite the original asset.
3. Inspect labels and bounding alignment visually, and **present to the user for approval**
   before slicing new spotlight PNGs or rebuilding `.pptx`.
