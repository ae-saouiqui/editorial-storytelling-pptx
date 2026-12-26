# Cross-Platform PPTX Build Guide (`python-pptx` & Optional Windows COM)

Build clean, editable, Morph-ready `16:9` (`960×540 pt`) `.pptx` decks across **Linux,
macOS, and Windows**.

---

## 1. Cross-Platform Core (`python-pptx` — Linux, macOS, Windows)

Use `python-pptx` as the default portable builder when targeting Linux, macOS, or CI:

```python
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml import parse_xml
from pptx.oxml.ns import nsdecls

prs = Presentation()
prs.slide_width = Inches(13.333)   # 960 pt
prs.slide_height = Inches(7.5)     # 540 pt
blank = prs.slide_layouts[6]

slide = prs.slides.add_slide(blank)

# Pure white background
bg = slide.background.fill
bg.solid()
bg.fore_color.rgb = RGBColor(255, 255, 255)

# Persistent Morph object name (`!!` convention for PowerPoint Morph)
logo = slide.shapes.add_picture("assets/logo.png", Pt(48), Pt(24), width=Pt(38), height=Pt(38))
logo.name = "!!brand_logo"

# Native speaker notes
slide.notes_slide.notes_text_frame.text = "[Click 1] Introduce the visual narrative..."
```

### Adding Native Morph XML (`p16:morph`) in `python-pptx`
```python
def enable_morph_transition(slide, duration_ms: int = 900):
    mc_alt = parse_xml(
        f'<mc:AlternateContent {nsdecls("mc", "p", "p14", "p16")}>'
        f'  <mc:Choice Requires="p16">'
        f'    <p:transition p14:dur="{duration_ms}">'
        f'      <p16:morph option="byObject"/>'
        f'    </p:transition>'
        f'  </mc:Choice>'
        f'  <mc:Fallback>'
        f'    <p:transition p14:dur="{duration_ms}"><p:fade/></p:transition>'
        f'  </mc:Fallback>'
        f'</mc:AlternateContent>'
    )
    slide._element.append(mc_alt)
```

### Visual QA on Linux / macOS (LibreOffice + `pdftoppm`)
```bash
soffice --headless --convert-to pdf deck.pptx --outdir ./renders
pdftoppm -png -r 150 ./renders/deck.pdf ./renders/Slide
```

---

## 2. Optional Windows Enhancement — PowerPoint Desktop COM (`pywin32`)

When running on **Windows with Microsoft PowerPoint Desktop installed**, COM automation unlocks
native click choreography (`TimeLine.MainSequence`), font embedding, and direct `Export`.

### BGR Color Helper & Key Constants
PowerPoint COM uses **BGR** integers:
```python
def rgb(r, g, b):
    return r + (g << 8) + (b << 16)

SW, SH = 960.0, 540.0
ppLayoutBlank = 12
msoTrue, msoFalse = -1, 0
msoAnimEffectFade, msoAnimEffectFly, msoAnimEffectWipe, msoAnimEffectZoom = 10, 2, 22, 23
msoAnimDirectionUp = 1
msoAnimTriggerOnPageClick, msoAnimTriggerWithPrevious, msoAnimTriggerAfterPrevious = 1, 2, 3
ppEffectMorphByObject = 3954
```

### `RetryProxy` Wrapper (Handles Transient `RPC_E_CALL_REJECTED`)
```python
import time

class RetryProxy:
    def __init__(self, obj):
        object.__setattr__(self, "_obj", obj)
    def _wrap(self, val):
        return RetryProxy(val) if hasattr(val, "_oleobj_") else val
    def __setattr__(self, name, value):
        if name == "_obj":
            object.__setattr__(self, name, value)
            return
        raw_val = value._obj if isinstance(value, RetryProxy) else value
        for attempt in range(12):
            try:
                setattr(self._obj, name, raw_val)
                return
            except Exception as e:
                if any(c in str(e) for c in ("-2147418111", "-2147417846")):
                    time.sleep(0.25 * (attempt + 1))
                    continue
                raise
        setattr(self._obj, name, raw_val)
    def __getattr__(self, name):
        attr = getattr(self._obj, name)
        if hasattr(attr, "_oleobj_"):
            return RetryProxy(attr)
        if callable(attr):
            def wrapper(*args, **kwargs):
                unwrapped = [a._obj if isinstance(a, RetryProxy) else a for a in args]
                for attempt in range(12):
                    try:
                        return self._wrap(attr(*unwrapped, **kwargs))
                    except Exception as e:
                        if any(c in str(e) for c in ("-2147418111", "-2147417846")):
                            time.sleep(0.25 * (attempt + 1))
                            continue
                        raise
                return self._wrap(attr(*unwrapped, **kwargs))
            return wrapper
        return attr
```

### Morph, Click-Swapped Stacks & Font Embedding (COM)
```python
# Seamless Morph
slide.SlideShowTransition.EntryEffect = ppEffectMorphByObject
slide.SlideShowTransition.Duration = 0.90

# Click-swapped spotlight / illustration stack
seq = slide.TimeLine.MainSequence
for idx in range(1, len(pics)):
    ein = seq.AddEffect(pics[idx]._obj, msoAnimEffectFade, 0, msoAnimTriggerOnPageClick)
    ein.Timing.Duration = 0.30
    ex = seq.AddEffect(pics[idx - 1]._obj, msoAnimEffectFade, 0, msoAnimTriggerWithPrevious)
    ex.Exit = msoTrue
    ex.Timing.Duration = 0.25

# Two-pass save with embedded TrueType fonts + PNG export
pres.SaveAs(str(tmp_pptx))
pres.Close()
pres = app.Presentations.Open(str(tmp_pptx), msoFalse, msoFalse, msoFalse)
pres.Export(str(renders_dir), "PNG", 1280, 720)
pres.SaveAs(str(out_pptx), 24, msoTrue)
pres.Close()
```

---

## 3. Portable Fonts & Validation

- **Portable font fallbacks:** `Bahnschrift` / `Calibri` / `Liberation Sans` for headings;
  `Segoe UI` / `Arial` / `Inter` for body; `Consolas` / `DejaVu Sans Mono` for kickers.
- **Speaker speech PDF companion:** convert clean printable HTML to A4 PDF via headless
  Chrome/Chromium/Edge `--print-to-pdf=out.pdf --no-pdf-header-footer`.
- **Integrity verification:** run an OOXML validator on every finished `.pptx` and verify
  `Total OOXML errors: 0` before delivery.
