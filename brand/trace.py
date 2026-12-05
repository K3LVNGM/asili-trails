"""Trace the raster logo into vector paths.

Usage: python3 brand/trace.py brand/source/arusha-vista-original.jpg brand/paths.json
Needs potrace, Pillow and numpy. Each colour layer (dark line art and lettering,
gold sun and rules, white snowcap) is separated, supersampled 4x, traced with
potrace and written as absolute subpaths in the source image's pixel space.
"""
import sys, re, subprocess, json, tempfile, os
from PIL import Image, ImageFilter
import numpy as np
SRC, OUT = sys.argv[1], sys.argv[2]
TMP = tempfile.mkdtemp()
PBM, TSVG = os.path.join(TMP, 't.pbm'), os.path.join(TMP, 't.svg')
S = 4  # supersample factor
img = Image.open(SRC).convert('RGB')
im = np.asarray(img).astype(np.float32)
r, g, b = im[..., 0], im[..., 1], im[..., 2]
lum = (r + g + b) / 3
fields = {
  'dark': np.clip((240 - lum) / (240 - 62), 0, 1) * (r - b < 45),
  'gold': np.clip(((r - b) - 6) / (128 - 6), 0, 1),
  'snow': np.clip((im.min(axis=2) - 244) / (255 - 244), 0, 1),
}
def field_img(f, box, blur):
    x0, y0, x1, y1 = box
    a = Image.fromarray((f[y0:y1, x0:x1] * 255).astype(np.uint8))
    a = a.resize(((x1 - x0) * S, (y1 - y0) * S), Image.BICUBIC)
    if blur: a = a.filter(ImageFilter.GaussianBlur(blur))
    return a
def trace(layer, box, thr=128, blur=2.0, dilate=0, turd=60, alpha=1.0, opt=0.3):
    a = field_img(fields[layer], box, blur)
    bm = np.asarray(a) >= thr
    if dilate:
        bi = Image.fromarray((bm * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(dilate * 2 * S + 1))
        bi = bi.filter(ImageFilter.GaussianBlur(S * 1.5))
        bm = np.asarray(bi) >= 128
    Image.fromarray(((~bm) * 255).astype(np.uint8)).convert('1').save(PBM)
    subprocess.run(['potrace', PBM, '-s', '-o', TSVG, '-t', str(turd), '-a', str(alpha), '-O', str(opt)], check=True)
    svg = open(TSVG).read()
    tr = re.search(r'translate\(([-\d.]+),([-\d.]+)\) scale\(([-\d.]+),([-\d.]+)\)', svg)
    tx, ty, sx, sy = map(float, tr.groups())
    ds = re.findall(r'<path d="([^"]+)"', svg)
    x0, y0 = box[0], box[1]
    # final = (x0,y0) + (tx + sx*X, ty + sy*Y)/S
    def T(x, y, rel):
        if rel: return sx * x / S, sy * y / S
        return x0 + (tx + sx * x) / S, y0 + (ty + sy * y) / S
    out = []
    for d in ds:
        toks = re.findall(r'[MmCcLlZz]|-?\d+\.?\d*', d)
        cx = cy = 0.0; sx0 = sy0 = 0.0; cmd = None; nums = []; cur = []
        def flush():
            nonlocal cx, cy, sx0, sy0, cur
            if cmd is None: return
            rel = cmd.islower(); C = cmd.upper()
            n = {'M': 2, 'L': 2, 'C': 6}[C]
            for i in range(0, len(nums), n):
                chunk = nums[i:i + n]; pts = []
                for j in range(0, n, 2):
                    dx, dy = sx * chunk[j] / S, sy * chunk[j + 1] / S
                    if rel: pts.append((cx * 1 + dx, cy + dy))
                    else: pts.append((x0 + (tx + sx * chunk[j]) / S, y0 + (ty + sy * chunk[j + 1]) / S))
                c2 = C if not (C == 'M' and i > 0) else 'L'
                if c2 == 'M':
                    if cur: out.append(cur)
                    cur = []
                    sx0, sy0 = pts[0]
                cur.append((c2, pts))
                cx, cy = pts[-1]
        for t in toks:
            if t.isalpha():
                flush(); nums = []
                if t in 'Zz':
                    cur.append(('Z', [])); cx, cy = sx0, sy0; cmd = None
                else: cmd = t
            else: nums.append(float(t))
        flush()
        if cur: out.append(cur)
    return out
REG = {
  'illus':   ('dark', (440, 325, 2000, 975), {}),
  'illusBold': ('dark', (440, 325, 2000, 975), {'dilate': 3}),
  'sun':     ('gold', (1455, 340, 1712, 598), {}),
  'snow':    ('snow', (1280, 470, 1570, 560), {'turd': 400, 'blur': 4}),
  'name':    ('dark', (300, 1035, 2100, 1245), {}),
  'tours':   ('dark', (875, 1295, 1530, 1430), {}),
  'rules':   ('gold', (300, 1345, 2100, 1378), {}),
  'tagline': ('dark', (555, 1475, 1850, 1615), {}),
}
res = {k: trace(l, box, **kw) for k, (l, box, kw) in REG.items()}
json.dump(res, open(OUT, 'w'))
for k, v in res.items(): print(k, len(v), 'subpaths')
