# PowerPoint Desktop COM (`pywin32`) Build Guide

Essential patterns for generating fully editable, Morph-animated, font-embedded `.pptx`
decks directly through Windows PowerPoint Desktop COM (`pywin32`).

## 1. Core Constants & BGR Color Helper

PowerPoint COM expects colors as **BGR** integers (not RGB hex):
```python
def rgb(r, g, b):
    return r + (g << 8) + (b << 16)

SW, SH = 960.0, 540.0  # 16:9 canvas in points (13.333 in × 7.5 in)

ppLayoutBlank = 12
msoTrue, msoFalse = -1, 0
msoAnimEffectFade = 10
msoAnimEffectFly = 2
msoAnimEffectWipe = 22
msoAnimEffectZoom = 23
msoAnimDirectionUp = 1
msoAnimTriggerOnPageClick = 1
msoAnimTriggerWithPrevious = 2
msoAnimTriggerAfterPrevious = 3
ppEffectMorphByObject = 3954
```

## 2. `RetryProxy` Wrapper (Prevent Transient COM Failures)

Office COM frequently raises `RPC_E_CALL_REJECTED` (`-2147418111` / `-2147417846`) while
busy. Wrap the `PowerPoint.Application` object and all returned COM proxies:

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

## 3. Morph Transitions & Click Choreography

- **Seamless Morph (`!!` convention):** set the exact same `shape.Name` prefixed with `!!`
  on consecutive slides (e.g., `!!brand_logo`, `!!accent_bar`, `!!sN_badge`) and enable:
  ```python
  slide.SlideShowTransition.EntryEffect = ppEffectMorphByObject
  slide.SlideShowTransition.Duration = 0.90
  ```
- **Click-swapped stacks (spotlight layers or synced illustrations):**
  ```python
  seq = slide.TimeLine.MainSequence
  for idx in range(1, len(pics)):
      ein = seq.AddEffect(pics[idx]._obj, msoAnimEffectFade, 0, msoAnimTriggerOnPageClick)
      ein.Timing.Duration = 0.30
      ex = seq.AddEffect(pics[idx - 1]._obj, msoAnimEffectFade, 0, msoAnimTriggerWithPrevious)
      ex.Exit = msoTrue
      ex.Timing.Duration = 0.25
  ```
- **Upward-growing native bar charts:**
  ```python
  eb = seq.AddEffect(bar._obj, msoAnimEffectWipe, 0, trigger)
  eb.Timing.Duration = 0.42
  eb.EffectParameters.Direction = msoAnimDirectionUp
  ```

## 4. Clean Build, Font Embedding & PNG Export

1. Kill stale PowerPoint processes before starting (`taskkill /F /IM POWERPNT.EXE`).
2. Save to a temporary build path first, close, reopen, export `1280×720` PNGs, and perform
   the final save with **embedded fonts** (`24` = `ppSaveAsOpenXMLPresentation`, `msoTrue` =
   embed TrueType fonts):
   ```python
   pres.SaveAs(str(tmp_pptx))
   pres.Close()

   pres = app.Presentations.Open(str(tmp_pptx), msoFalse, msoFalse, msoFalse)
   for old in renders_dir.glob("Slide*.PNG"):
       old.unlink()
   pres.Export(str(renders_dir), "PNG", 1280, 720)
   pres.SaveAs(str(out_pptx), 24, msoTrue)
   pres.Close()
   ```
3. Populate Speaker Notes via `slide.NotesPage.Shapes.Placeholders(2).TextFrame.TextRange.Text`.
4. Always remember: **static PNG exports** display frame 0 of embedded GIFs and the top
   overlapping shape of click-swapped stacks. Verify final playback inside PowerPoint Slide Show
   for motion behavior, and inspect PNGs for layout, contrast, wrapping, and spacing.

## 5. OOXML Validation & Environment Notes

- Validate every generated `.pptx` with `pptx-ooxml-integrity-validator` (`validate_pptx.py`)
  to prevent Microsoft PowerPoint *"Repair"* prompts. Target **`Total OOXML errors: 0`**.
- **Windows sandbox note:** invoking a project Python venv with COM (`pywin32`) or headless
  Edge may require unsandboxed execution (`BypassSandbox: true`). Always keep `.pptx` builds
  idempotent and leave previous deck versions intact when creating a new themed edition.
- **Speaker speech PDF companion:** generate a clean printable HTML sheet and convert with
  Edge `--headless=new --disable-gpu --user-data-dir=... --print-to-pdf=out.pdf --no-pdf-header-footer`.
