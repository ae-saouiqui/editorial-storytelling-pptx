# HTML5/SVG → Edge CDP → Looping GIF & Spotlight Pipeline

Techniques for generating crisp, codec-free animations and spotlight layers that play
reliably inside PowerPoint on Windows without MP4 codecs or external video dependencies.

## 1. Retina SVG → PNG & Animated HTML5 → Looping GIF (Edge CDP)

Render HTML/SVG scenes in headless Microsoft Edge and capture frames over the Chrome
DevTools Protocol (`websockets`), then assemble into high-quality PNGs or looping GIFs
with Pillow.

### Recommended Edge Launch Flags
```python
proc = subprocess.Popen(
    [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        "--headless=new",
        "--disable-gpu",
        f"--remote-debugging-port={PORT}",
        f"--user-data-dir={profile_dir}",  # dedicated temp profile per script
        f"--window-size={W},{H}",
        html_path.as_uri(),
    ],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
```

### Key Rendering Rules
- **Static retina illustrations:** use a `viewBox="0 0 260 150"` SVG rendered at `W=520, H=300`
  (`2×` scale) and inserted at `260×150 pt` in PowerPoint for razor-sharp typography and curves.
- **Deterministic GIF frame capture:** expose a JS function `window.setFrame(t)` (where
  `t ∈ [0, 1)`) instead of relying on wall-clock timers. Loop `i` from `0..N-1`, call
  `Runtime.evaluate` with `window.setFrame(i / N)`, then capture via `Page.captureScreenshot`.
- **Pillow GIF assembly:**
  ```python
  from PIL import Image

  # Convert RGB frames with MEDIANCUT quantization and explicit infinite loop
  quantized = [f.convert("RGB").quantize(colors=256, method=Image.MEDIANCUT) for f in frames]
  quantized[0].save(
      out_gif,
      save_all=True,
      append_images=quantized[1:],
      duration=int(1000 / fps),
      loop=0,
      optimize=True,
  )
  ```
- **Unique debug ports:** assign a distinct `--remote-debugging-port` per renderer script
  (e.g., `9260`, `9262`, `9268`) so concurrent runs never collide.
- **Sandbox note on Windows:** headless Edge fails inside strict sandboxes with
  `CoCreateInstance of Elevator failed; hr =80070005`. Run renderer scripts with elevated /
  unsandboxed execution when needed.

## 2. Spotlight Layer Slicer (Ghost + Highlighted Crops)

Use this Pillow pattern to turn any clean `1000×562` architecture or workflow image into
a progressive click-by-click spotlight deck:

```python
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps

TW, TH = 1000, 562
RADIUS = 16

# (output_filename, (x0, y0, x1, y1) normalized coordinates, (r, g, b))
LAYERS = [
    ("layer_1_api.png",   (0.018, 0.300, 0.274, 0.728), (13, 148, 136)),
    ("layer_2_orch.png",  (0.305, 0.300, 0.471, 0.728), (124, 58, 237)),
    # ... tighten each normalized box tightly around its dashed border!
]

def build_spotlights(src_path: Path, out_dir: Path):
    base = Image.open(src_path).convert("RGBA").resize((TW, TH), Image.LANCZOS)

    # 1. Dimmed grayscale blueprint (blended 78% toward pure white)
    gray_rgba = ImageOps.grayscale(base.convert("RGB")).convert("RGBA")
    white_rgba = Image.new("RGBA", (TW, TH), (255, 255, 255, 255))
    dimmed_base = Image.blend(gray_rgba, white_rgba, 0.78)
    dimmed_base.convert("RGB").save(out_dir / "layer_0_ghost.png", "PNG")

    # 2. One full-color spotlight frame per architectural layer
    for fname, (nx0, ny0, nx1, ny1), (r, g, b) in LAYERS:
        box = [int(round(nx0 * TW)), int(round(ny0 * TH)), int(round(nx1 * TW)), int(round(ny1 * TH))]

        mask = Image.new("L", (TW, TH), 0)
        ImageDraw.Draw(mask).rounded_rectangle(box, radius=RADIUS, fill=255)
        soft_mask = mask.filter(ImageFilter.GaussianBlur(2))

        comp = dimmed_base.copy()
        comp.paste(base, (0, 0), soft_mask)

        # Outer luminous glow
        glow = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
        ImageDraw.Draw(glow).rounded_rectangle(box, radius=RADIUS, outline=(r, g, b, 190), width=6)
        glow = glow.filter(ImageFilter.GaussianBlur(6))
        comp = Image.alpha_composite(comp, glow)

        # Crisp solid border
        border = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
        ImageDraw.Draw(border).rounded_rectangle(box, radius=RADIUS, outline=(r, g, b, 255), width=3)
        comp = Image.alpha_composite(comp, border)

        comp.convert("RGB").save(out_dir / fname, "PNG")
```

### Alignment Tips
- Always verify every spotlight PNG visually to confirm the rounded box does not clip nearby
  labels (e.g., connector titles or framework headers).
- Keep the final animated GIF at the exact same `TW × TH` dimensions so click transitions
  fade smoothly with zero pixel jump.

## 3. AI Image-Edit Approval Gate

When updating a diagram using an image generator:
1. Always edit the **clean static base JPG/PNG** — never a frame grabbed from an animated GIF
   (otherwise glowing pulse dots freeze permanently into the diagram).
2. Save to a **new filename**; never overwrite the original asset.
3. Visually verify all text labels, arrows, icons, and alignment against the original.
4. **Show the new image to the user for approval before** regenerating spotlight PNGs/GIFs
   or rebuilding the `.pptx`.
