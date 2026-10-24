"""
Builds the before/after images in src/assets/results/ from the clinic's
original graphics in inputs/before-after-originals/.

For each case: crop every before panel and every after panel (boxes below,
in source pixels), trim leftover white/lavender frame edges, stack multiple
panels per side, then fit each side into one fixed frame (1200 x 900) on a
Root Navy background WITHOUT cropping, so every case is the same size and
the slider overlays before and after exactly.

Run: python3 scripts/make-results.py
"""
from PIL import Image
import numpy as np, os, json

SRC = 'inputs/before-after-originals'
OUT = 'src/assets/results'
FW, FH = 1200, 900
BG = (5, 36, 82)   # --root-navy-deep
GAP = 14

# case id -> (source file, [before boxes], [after boxes])  boxes: x0,y0,x1,y1
CASES = {
 'case-24': ('orig-36', [(4, 138, 470, 584)], [(484, 138, 950, 584)]),
 'case-25': ('orig-37', [(2, 130, 462, 572)], [(476, 130, 946, 572)]),
 'case-13': ('orig-38', [(0, 164, 378, 374), (0, 384, 378, 592)], [(386, 164, 766, 374), (386, 384, 766, 592)]),
 'case-16': ('orig-39', [(82, 172, 362, 372), (82, 378, 362, 582)], [(368, 172, 664, 372), (368, 378, 664, 582)]),
 'case-19': ('orig-40', [(8, 108, 458, 702)], [(505, 105, 940, 408), (505, 418, 940, 690)]),
 'case-20': ('orig-41', [(8, 220, 462, 600)], [(505, 104, 942, 408), (505, 416, 942, 686)]),
 'case-12': ('orig-42', [(4, 112, 890, 346)], [(4, 428, 890, 662)]),
 'case-14': ('orig-43', [(24, 146, 458, 448), (24, 458, 458, 724)], [(514, 146, 944, 448), (514, 458, 944, 724)]),
 'case-21': ('orig-44', [(222, 196, 684, 392)], [(222, 402, 684, 598)]),
 'case-22': ('orig-45', [(2, 172, 434, 592)], [(468, 172, 908, 592)]),
 'case-15': ('orig-46', [(20, 150, 458, 588)], [(488, 150, 948, 588)]),
 'case-23': ('orig-47', [(8, 112, 508, 392), (8, 400, 508, 684)], [(518, 112, 1032, 392), (518, 400, 1032, 684)]),
 'case-17': ('orig-48', [(4, 174, 388, 378), (4, 384, 388, 596)], [(394, 174, 778, 378), (394, 384, 778, 596)]),
 'case-18': ('orig-49', [(4, 164, 404, 408), (4, 414, 404, 642)], [(408, 164, 832, 408), (408, 414, 832, 642)]),
 'case-26': ('orig-50', [(0, 144, 462, 612)], [(468, 144, 946, 612)]),
}

def is_frame(px):
    """Rows/cols that are frame: mostly very light, low-saturation pixels."""
    a = px.astype(np.int16)
    light = (a.min(axis=-1) > 200)
    sat = a.max(axis=-1) - a.min(axis=-1)
    lavender = (a.min(axis=-1) > 170) & (sat < 70)
    return (light | lavender).mean(axis=-1)

def trim(im, thresh=0.6, max_trim=40):
    a = np.asarray(im.convert('RGB'))
    t, b, l, r = 0, a.shape[0], 0, a.shape[1]
    rows = is_frame(a); cols = is_frame(a.transpose(1, 0, 2))
    while t < max_trim and rows[t] > thresh: t += 1
    while a.shape[0] - b < max_trim and rows[b - 1] > thresh: b -= 1
    while l < max_trim and cols[l] > thresh: l += 1
    while a.shape[1] - r < max_trim and cols[r - 1] > thresh: r -= 1
    return im.crop((l, t, r, b))

def stack(panels):
    if len(panels) == 1: return panels[0]
    w = max(p.width for p in panels)
    panels = [p.resize((w, round(p.height * w / p.width)), Image.LANCZOS) for p in panels]
    h = sum(p.height for p in panels) + GAP * (len(panels) - 1)
    c = Image.new('RGB', (w, h), BG); y = 0
    for p in panels: c.paste(p, (0, y)); y += p.height + GAP
    return c

def fit(img, scale):
    w, h = round(img.width * scale), round(img.height * scale)
    c = Image.new('RGB', (FW, FH), BG)
    c.paste(img.resize((w, h), Image.LANCZOS), ((FW - w) // 2, (FH - h) // 2))
    return c

report = {}
for cid, (src, bboxes, aboxes) in CASES.items():
    im = Image.open(f'{SRC}/{src}.webp').convert('RGB')
    before = stack([trim(im.crop(b)) for b in bboxes])
    after = stack([trim(im.crop(b)) for b in aboxes])
    # One shared scale for both sides (the larger side fills the frame), so
    # matching photos stay the same size when the slider moves.
    s = min(min(FW / x.width, FH / x.height) for x in (before, after))
    s = min(s, 2.4)
    fit(before, s).save(f'{OUT}/{cid}-before.jpg', quality=90, subsampling=0)
    fit(after, s).save(f'{OUT}/{cid}-after.jpg', quality=90, subsampling=0)
    report[cid] = {'before': before.size, 'after': after.size, 'scale': round(s, 2)}
print(json.dumps(report, indent=1))
