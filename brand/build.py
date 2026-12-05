"""Build every Arusha Vista Tours logo variant from the traced paths.

Usage: python3 brand/build.py
Reads brand/paths.json (made by trace.py) and writes:
  public/brand/*.svg, public/brand/png/*.png   downloadable logo files
  public/favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png
  src/components/brand-paths.ts                compact paths for the inline site logo
PNG export needs rsvg-convert; favicon.ico needs ImageMagick.
"""
import json, os, shutil, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = json.load(open(os.path.join(ROOT, "brand", "paths.json")))
OUT = os.path.join(ROOT, "public", "brand")

# Brand colours, sampled from the original artwork.
INK = "#374137"     # deep bush green: line art and lettering
GOLD = "#C19741"    # sun gold: sun and rules
SNOW = "#FFFFFF"    # Kilimanjaro snowcap
CREAM = "#F8F7F2"   # paper: the logo's background, and its ink on dark surfaces

SCHEMES = {
    "color":      dict(ink=INK, gold=GOLD, snow=SNOW, bg=None),
    "reverse":    dict(ink=CREAM, gold=GOLD, snow=SNOW, bg=None),
    "mono-dark":  dict(ink=INK, gold=INK, snow=None, bg=None),
    "mono-white": dict(ink="#FFFFFF", gold="#FFFFFF", snow=None, bg=None),
}

# Rules beside "TOURS", measured from the original (crisper as true rectangles).
RULES = [(315, 1356.4, 509, 9.9), (1576, 1356.4, 509, 9.9)]


# ---------- path helpers ----------
def fmt(v):
    s = f"{v:.1f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def d_rel(subpaths, t=(1, 0, 0)):
    """Compact relative path data, for inlining in HTML."""
    k, dx, dy = t
    out, cx, cy = [], 0.0, 0.0
    for sp in subpaths:
        for c, pts in sp:
            pts = [(round(x * k + dx, 1), round(y * k + dy, 1)) for x, y in pts]
            if c == "Z":
                out.append("z"); continue
            if c == "M":
                out.append("M" + f"{fmt(pts[0][0])} {fmt(pts[0][1])}")
                cx, cy = pts[0]; sx, sy = cx, cy; continue
            rel = []
            for x, y in pts:
                rel.append(f"{fmt(x - cx)} {fmt(y - cy)}")
            out.append(c.lower() + " ".join(rel))
            cx, cy = pts[-1]
        cx, cy = sx, sy
    return "".join(out).replace(" -", "-")


d_abs = d_rel  # all output uses compact relative path data


def bbox(subpaths):
    xs = [x for sp in subpaths for _, pts in sp for x, _ in pts]
    ys = [y for sp in subpaths for _, pts in sp for _, y in pts]
    return min(xs), min(ys), max(xs), max(ys)


def pick(layer, x0, x1):
    """Subpaths of a layer whose bbox lies within x0..x1."""
    return [sp for sp in P[layer] if x0 <= bbox([sp])[0] and bbox([sp])[2] <= x1]


# ---------- logo parts in source coordinates (2400 x 1792) ----------
def rules_svg(fill, t=(1, 0, 0)):
    k, dx, dy = t
    return "".join(
        f'<rect x="{fmt(x * k + dx)}" y="{fmt(y * k + dy)}" width="{fmt(w * k)}" height="{fmt(h * k)}" fill="{fill}"/>'
        for x, y, w, h in RULES)


def illustration(c, uid, t=(1, 0, 0), bold=False):
    art = d_abs(P["illusBold" if bold else "illus"], t)
    sun = d_abs(P["sun"], t)
    if c["snow"]:
        return (f'<path fill="{c["gold"]}" d="{sun}"/><path fill="{c["snow"]}" d="{d_abs(P["snow"], t)}"/>'
                f'<path fill="{c["ink"]}" d="{art}"/>')
    # One colour: knock the line art out of the sun so the mountain stays readable.
    return (f'<defs><path id="art-{uid}" d="{art}"/>'
            f'<mask id="ko-{uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="2400" height="1792">'
            f'<rect width="2400" height="1792" fill="#fff"/>'
            f'<use href="#art-{uid}" fill="#000" stroke="#000" stroke-width="{fmt(14 * t[0])}" stroke-linejoin="round"/></mask></defs>'
            f'<path fill="{c["gold"]}" mask="url(#ko-{uid})" d="{sun}"/><use href="#art-{uid}" fill="{c["ink"]}"/>')


def wordmark(c, t=(1, 0, 0)):
    return (f'<path fill="{c["ink"]}" d="{d_abs(P["name"], t)}"/>'
            f'<path fill="{c["ink"]}" d="{d_abs(P["tours"], t)}"/>' + rules_svg(c["gold"], t))


def tagline(c, t=(1, 0, 0)):
    return f'<path fill="{c["ink"]}" d="{d_abs(P["tagline"], t)}"/>'


def svg(vb, body, title, bg=None):
    x, y, w, h = vb
    bgr = f'<rect x="{fmt(x)}" y="{fmt(y)}" width="{fmt(w)}" height="{fmt(h)}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{fmt(x)} {fmt(y)} {fmt(w)} {fmt(h)}" '
            f'width="{fmt(w)}" height="{fmt(h)}" role="img" aria-label="{title}"><title>{title}</title>{bgr}{body}</svg>\n')


NAME = "Arusha Vista Tours"
PAD = 60
# Tight boxes (source coordinates) of each part.
ILL = (455, 338, 1986, 961)
WM = (314, 1049, 2085, 1419)
TAG = (571, 1487, 1832, 1602)


def box(x0, y0, x1, y1, pad=PAD):
    return (x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad)


files = {}

for scheme, c in SCHEMES.items():
    # 1. Primary: illustration + wordmark + tagline (the logo as supplied)
    files[f"arusha-vista-logo-{scheme}.svg"] = svg(
        box(314, 338, 2085, 1602), illustration(c, f"p{scheme}") + wordmark(c) + tagline(c), NAME)
    # 2. Stacked without tagline, for smaller placements
    files[f"arusha-vista-logo-stacked-{scheme}.svg"] = svg(
        box(314, 338, 2085, 1419), illustration(c, f"s{scheme}") + wordmark(c), NAME)
    # 3. Wordmark only
    files[f"arusha-vista-wordmark-{scheme}.svg"] = svg(box(*WM, pad=30), wordmark(c), NAME)
    # 4. Illustration mark only
    files[f"arusha-vista-icon-{scheme}.svg"] = svg(box(*ILL, pad=40), illustration(c, f"i{scheme}"), NAME)
    # 5. Horizontal lockup: bolder illustration (reads at small sizes) beside the wordmark
    ih = WM[3] - WM[1]
    k = ih / (ILL[3] - ILL[1])
    gap = 110
    iw = (ILL[2] - ILL[0]) * k
    t = (k, WM[0] - iw - gap - ILL[0] * k, WM[1] - ILL[1] * k)
    files[f"arusha-vista-logo-horizontal-{scheme}.svg"] = svg(
        box(WM[0] - iw - gap, WM[1], WM[2], WM[3], pad=40), illustration(c, f"h{scheme}", t, bold=True) + wordmark(c), NAME)
    # 6. Tagline lettering
    files[f"arusha-vista-tagline-{scheme}.svg"] = svg(box(*TAG, pad=24), tagline(c), "your window on wild Tanzania")

# 7. Monogram "AV": the A is the mountain, the sun rises in the valley of the V.
A = pick("name", 300, 500)          # first A of ARUSHA (outline + counter)
V = pick("name", 1375, 1565)        # V of VISTA
ax0, ay0, ax1, ay1 = bbox(A)
vx0 = bbox(V)[0]


def monogram(ink, gold, size=512, bg=None, radius=0, uid="m"):
    h = ay1 - ay0                       # cap height in source units
    kern = -34                           # tuck the V into the A
    w = (ax1 - ax0) + kern + (bbox(V)[2] - vx0)
    k = size * 0.56 / w
    ox = (size - w * k) / 2
    oy = (size - h * k) / 2 + size * 0.03
    ta = (k, ox - ax0 * k, oy - ay0 * k)
    vshift = ox + ((ax1 - ax0) + kern) * k
    tv = (k, vshift - vx0 * k, oy - ay0 * k)
    vcx = vshift + (bbox(V)[2] - vx0) * k / 2
    r = h * k * 0.2
    cy = oy + r * 0.35
    a_d, v_d = d_abs(A, ta), d_abs(V, tv)
    bgr = ""
    if bg:
        bgr = f'<rect width="{size}" height="{size}" rx="{fmt(radius)}" fill="{bg}"/>'
    sun = (f'<mask id="ko-{uid}" maskUnits="userSpaceOnUse"><rect width="{size}" height="{size}" fill="#fff"/>'
           f'<path d="{v_d}" fill="#000" stroke="#000" stroke-width="{fmt(size * 0.022)}" stroke-linejoin="round"/></mask>'
           f'<circle cx="{fmt(vcx)}" cy="{fmt(cy)}" r="{fmt(r)}" fill="{gold}" mask="url(#ko-{uid})"/>')
    body = bgr + sun + f'<path fill="{ink}" d="{a_d}{v_d}"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}" '
            f'role="img" aria-label="{NAME}"><title>{NAME}</title>{body}</svg>\n')


files["arusha-vista-monogram-color.svg"] = monogram(INK, GOLD, uid="mc")
files["arusha-vista-monogram-reverse.svg"] = monogram(CREAM, GOLD, uid="mr")
files["arusha-vista-monogram-square.svg"] = monogram(CREAM, GOLD, bg=INK, radius=96, uid="msq")
files["arusha-vista-monogram-circle.svg"] = monogram(CREAM, GOLD, bg=INK, radius=256, uid="mci")
files["arusha-vista-monogram-cream.svg"] = monogram(INK, GOLD, bg=CREAM, radius=96, uid="mcr")

os.makedirs(os.path.join(OUT, "png"), exist_ok=True)
for name, s in files.items():
    open(os.path.join(OUT, name), "w").write(s)

pub = os.path.join(ROOT, "public")
shutil.copy(os.path.join(OUT, "arusha-vista-monogram-square.svg"), os.path.join(pub, "favicon.svg"))

# ---------- inline paths for the site's <Logo> component ----------
ts = ["// Generated by brand/build.py from the traced logo. Do not edit by hand.",
      "// Coordinates are in the source artwork's pixel space (2400 x 1792).",
      f'export const BRAND = {{ ink: "{INK}", gold: "{GOLD}", snow: "{SNOW}", cream: "{CREAM}" }};',
      f'export const WORDMARK = {{ viewBox: "{WM[0] - 2} {WM[1] - 2} {WM[2] - WM[0] + 4} {WM[3] - WM[1] + 4}", '
      f'name: "{d_rel(P["name"])}", tours: "{d_rel(P["tours"])}", '
      f'rules: {json.dumps([list(r) for r in RULES])} }};']
open(os.path.join(ROOT, "src", "components", "brand-paths.ts"), "w").write("\n".join(ts) + "\n")

# ---------- PNG exports ----------
if shutil.which("rsvg-convert"):
    def png(src, dst, w=None, h=None):
        args = ["rsvg-convert", src, "-o", dst]
        if w: args += ["-w", str(w)]
        if h: args += ["-h", str(h)]
        subprocess.run(args, check=True)
    for name in files:
        base = name[:-4]
        w = 1024 if "monogram" in name else 2000
        png(os.path.join(OUT, name), os.path.join(OUT, "png", f"{base}.png"), w=w)
    sq = os.path.join(OUT, "arusha-vista-monogram-square.svg")
    png(sq, os.path.join(pub, "apple-touch-icon.png"), 180, 180)
    png(sq, os.path.join(pub, "icon-192.png"), 192, 192)
    png(sq, os.path.join(pub, "icon-512.png"), 512, 512)
    if shutil.which("convert"):
        tmp = []
        for s_ in (16, 32, 48):
            p_ = os.path.join(OUT, f".ico-{s_}.png"); png(sq, p_, s_, s_); tmp.append(p_)
        subprocess.run(["convert", *tmp, os.path.join(pub, "favicon.ico")], check=True)
        for p_ in tmp: os.remove(p_)
print(f"wrote {len(files)} SVGs to public/brand/")
