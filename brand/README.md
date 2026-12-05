# Arusha Vista Tours — logo files

`source/arusha-vista-original.jpg` is the supplied logo. Everything else is traced from it.

| Step | Command |
| --- | --- |
| Trace the raster into vector paths → `paths.json` | `python3 brand/trace.py brand/source/arusha-vista-original.jpg brand/paths.json` |
| Build every variant → `public/brand/`, favicons, `src/components/brand-paths.ts` | `python3 brand/build.py` |

Tracing needs `potrace`, Pillow and numpy; PNG export needs `rsvg-convert` and ImageMagick.
The trace matches the original's ink coverage to within 0.1%.

## Colours

| Name | Hex | Use |
| --- | --- | --- |
| Bush green | `#374137` | line art, lettering |
| Sun gold | `#C19741` | sun, rules |
| Snow | `#FFFFFF` | Kilimanjaro's snowcap |
| Paper | `#F8F7F2` | background; lettering on dark surfaces |

## Versions (`public/brand/`, SVG plus PNG in `png/`)

Each comes in `color` (light backgrounds), `reverse` (dark backgrounds), `mono-dark` and `mono-white` (one-colour print, embroidery, engraving).

- `arusha-vista-logo-*` — primary logo as supplied: illustration, wordmark, tagline
- `arusha-vista-logo-stacked-*` — illustration and wordmark, no tagline
- `arusha-vista-logo-horizontal-*` — illustration beside the wordmark, with heavier lines so it holds up small (email signatures, letterheads)
- `arusha-vista-wordmark-*` — ARUSHA VISTA / TOURS only (used in the site header)
- `arusha-vista-icon-*` — the illustration on its own
- `arusha-vista-tagline-*` — the "your window on wild Tanzania" lettering
- `arusha-vista-monogram-*` — "AV" from the traced letters, with the sun rising in the V: `square` and `circle` (green tile, for app icons and social avatars), `cream`, plus transparent `color` and `reverse`

The favicon set (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) is the square monogram.

## Early concept (superseded)

`early-concept/` holds an earlier logo idea: an arched window with a peak, sun and acacia. It also holds a brand-guidelines PDF built around that logo. Both were made before the supplied logo above existed. They are kept for reference only; use the files in `public/brand/` instead.
