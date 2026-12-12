# Brand marks in `public/brand/`

All marks are the owners' original artwork. They were only scaled, cropped
and/or given a transparent background as described below. No mark was
redrawn or recoloured, and no glow, shadow or halo is added anywhere.
Retrieval / processing date for every file: **2026-12-12**.

Usage: the entrance screen (`src/animations/EntranceConstellation.tsx`)
shows two groups around the identity card:

- **Professional affiliations:** Applify GmbH (caption: current position) and
  ETAS High-Tech Systems GmbH (company name only; no relationship is stated).
- **Independent engineering projects:** NexusOS and Ghost Protocol (the
  owner's own projects).

The logos remain the property of their respective owners and are not used to
imply endorsement.

## Vector search (2026-12-12)

No official vector of any of the four marks exists, so the highest-resolution
original rasters are used:

- **applify.at:** page HTML and SvelteKit bundles contain only Lucide UI
  icons and a decorative hero illustration as inline SVG. `/favicon.svg`
  exists but is a simplified 32-px favicon drawing (sharp apex, white inner
  triangle) that differs from the header mark, so it is not used.
- **etas.at:** the Odoo page HTML/CSS contains only Bootstrap UI icons as
  inline SVG; the logo is served only as raster (`/web/image/...logo`), with
  no light/dark variant.
- **Ghost Protocol** (`waley7337/Ghost-Protocol`, commit `3f29f3d`): only
  `assets/icons/` rasters (icon-master.png, png/*, .ico, .icns); no SVG in
  `index.html`, `src/` or `assets/`.
- **NexusOS** (`waley7337/NexusOS`, commit `1974025`): only
  `frontend/public/nexusos-logo.png`, `nexusos-wordmark.png` and
  `nexusos-wordmark-light.png`; the only SVGs in the repository are
  architecture diagrams.

## Presentation

Every mark sits on the same small neutral matte tile (`#e7e8eb`, 52 px,
10 px radius, 1 px hairline border), drawn in CSS. Reason: ETAS's navy ring
(`rgb(28 58 133)`) is illegible directly on the near-black entrance sky
(contrast 1.96 : 1 on `#010308`; 8.6 : 1 on the tile), and the previous fix — a coloured glow behind the node — was
removed. A light tile keeps every brand colour untouched and legible; the
same tile is used for all four marks for consistency. Display heights are
tuned per mark for similar visual weight (Applify 26 px, ETAS 19 px / 40 px
wide, NexusOS 27 px, Ghost Protocol 30 px), not identical heights.

---

## applify.png (256 × 236, RGBA, unaltered)

- **Source:** <https://applify.at/applify.png> — the mark shown in the site
  header (`<img src="/applify.png">` next to the text "applify") and used as
  the site's `og:image` and PNG favicon. No larger raster is published
  (checked: page HTML, JS/CSS bundles, `/applify.svg`, `/logo.svg`,
  `/logo.png`, apple-touch-icon 180 px). Served byte-for-byte
  (SHA-1 `4bc3f8f12cf01cbadc511f58327bdecaf09a9b64`); displayed at 26 CSS px,
  i.e. > 4× density. Flat artwork, no glow.
- **Company identification** (<https://applify.at/imprint>):
  "Informationen gemäß § 5 ECG und Offenlegung gemäß § 25 MedienG —
  applify GmbH, Kolbegasse 75, 1230 Wien, Österreich — Firmenbuchgericht:
  Handelsgericht Wien, Firmenbuchnummer: FN 452414s, UID-Nummer:
  ATU71001612 — Geschäftsführung: Ing. Alexander Marik — Unternehmensgegenstand:
  Softwareentwicklung und IT-Dienstleistungen." → the Austrian Applify GmbH
  (Vienna).

## etas.png (1920 × 899, RGBA, unaltered)

- **Source:** <https://etas.at/web/image/res.company/1/logo> — the company
  logo of the Odoo site etas.at (same artwork as the header logo
  `/web/image/website/1/logo/ETAS High-Tech Systems`, which is only a
  341 × 159 JPEG on white; the company-logo endpoint serves the original
  transparent 1920 × 899 PNG). Served byte-for-byte
  (SHA-1 `95359765409f1a3ebd0daccda774cacccba06fcf`). Flat artwork, no glow.
- **Company identification** (<https://etas.at/impressum>): "Firmenname ETAS
  High-Tech Systems GmbH, Kolbegasse 75, 1230 Wien, Österreich —
  Geschäftszweck: Vertrieb und Service von Audio- und Videogeräten für den
  professionellen Studiobereich. Handelsunternehmen — Firmeninhaber:
  Alexander Marik Beteilungs GmbH [sic] — UID Nummer ATU40758505 —
  Firmenbuchnummer FN146948a, Handelsgericht Wien." Site title: "Video-,
  Audio- & Studio-Equipment | etas.at"; e-mail domain office@etas.at.
  → **etas.at is ETAS High-Tech Systems GmbH, Vienna (professional
  video/audio/studio equipment).** It is **not** the Bosch subsidiary ETAS
  GmbH (Stuttgart, etas.com, automotive software); that company's logo was
  not used, and the caption uses the full name "ETAS High-Tech Systems GmbH".
  ETAS High-Tech Systems GmbH shares its address (Kolbegasse 75, 1230 Wien)
  and telephone number with applify GmbH.
- **Rights note:** the etas.at imprint states that brand designations may not
  be altered or removed; the mark is shown unaltered and only scaled.

## ghost-protocol.png (686 × 843, RGBA) — glow removed

- **Source:** the owner's Ghost Protocol repository,
  <https://github.com/waley7337/Ghost-Protocol/blob/3f29f3d6e78e6853a82082542297b12913f55648/assets/icons/icon-master.png>
  (1254 × 1254, the app-icon master; the largest and cleanest source —
  `png/1024x1024.png` is the same artwork downscaled). No vector exists.
- **Why processing was needed:** every available source is the app icon, a
  flat green mark (`rgb(118 250 62)`) on opaque black with a dim green glow
  baked in around it. The previous version of this file kept that glow.
- **Processing** (script: `make_logos.py`, numpy + Pillow):
  1. The mark is a single flat colour; its colour is the median of all
     pixels with G > 240: `rgb(118 250 62)` (unchanged brand colour).
  2. The glow is separable by level: more than 3 px away from the mark, no
     pixel exceeds G = 61 (99.9th percentile G = 48), while the mark is
     G ≈ 250. Clean alpha cutoff: alpha = clamp((G − 60) / (250 − 60)), with
     alpha < 0.02 set to 0. Pixels at the mark's anti-aliased edge (glow and
     mark mixed) get proportional alpha, so the edge stays smooth; the glow
     and the black square become fully transparent.
  3. Every visible pixel is filled with the mark colour (un-premultiplied),
     so no dark fringe remains on any background.
  4. Cropped to the mark's bounding box plus 4 px (686 × 843). Not resized,
     not redrawn; proportions unchanged. The ghost's eyes are transparent
     cut-outs, as in the original (black there).
- SHA-1 `ef3895ec9e0050bb0a5eb6d641c5f4da6c55bea9`.
- **Ownership:** the owner's own project (repository owner `waley7337`).

## nexusos-mark.png (132 × 165, RGBA) — new

- **Source:** the N symbol of the official light wordmark,
  <https://github.com/waley7337/NexusOS/blob/1974025d649433382c4155876cc1c44c821ed639/ai-business-os/ai-business-os/frontend/public/nexusos-wordmark-light.png>
  (962 × 169, transparent). It is the highest-resolution and cleanest
  version of the mark: the same N in `nexusos-logo.png` (512 px) sits inside
  a dark badge with a soft purple bloom and dark outer shadow, which would
  have reintroduced a halo.
- **Processing:** crop only — the left symbol (alpha bounding box x 4–131,
  y 4–164 of the wordmark, before the separator bar) plus 2 px margin. The
  purple-to-blue gradient is part of the artwork and unchanged. Displayed at
  27 CSS px (≈ 6× density).
- SHA-1 `6390db611c73784bc192435be9fdccc971ae0ec3`.
- **Ownership:** the owner's own product. It appears on the entrance only as
  a project node; the NexusOS wordmark no longer sits above the card.

## Not used on the entrance

- `nexusos.png` (451 × 451) — the round NexusOS badge, cut from
  `nexusos-logo.png` (square outside the badge circle made transparent).
  Superseded on the entrance by `nexusos-mark.png`; kept for reference.
- `nexusos-logo.png`, `nexusos-wordmark.png` — NexusOS brand assets copied
  from the NexusOS frontend (`frontend/public/`); used by the favicon and the
  portfolio navigation, unchanged.

## Reproducing the processed files

```sh
gh repo clone waley7337/Ghost-Protocol -- --depth 1
gh repo clone waley7337/NexusOS -- --depth 1
python3 make_logos.py \
  Ghost-Protocol/assets/icons/icon-master.png \
  NexusOS/ai-business-os/ai-business-os/frontend/public/nexusos-wordmark-light.png \
  out/
```

`make_logos.py` (numpy + Pillow):

```python
import sys
from PIL import Image
import numpy as np
gp_src, nx_src, out = sys.argv[1], sys.argv[2], sys.argv[3]

im = np.array(Image.open(gp_src).convert("RGB")).astype(np.float64)
g = im[..., 1]
core_rgb = np.median(im[g > 240], axis=0)                 # (118, 250, 62)
alpha = np.clip((g - 60.0) / (core_rgb[1] - 60.0), 0, 1)
alpha[alpha < 0.02] = 0
rgba = np.zeros(im.shape[:2] + (4,), np.uint8)
rgba[..., :3] = np.round(core_rgb).astype(np.uint8)
rgba[..., 3] = np.round(alpha * 255).astype(np.uint8)
img = Image.fromarray(rgba, "RGBA")
l, t, r, b = img.getbbox()
img.crop((l - 4, t - 4, r + 4, b + 4)).save(f"{out}/ghost-protocol.png", optimize=True)

nx = Image.open(nx_src).convert("RGBA").crop((0, 0, 145, 169))
l, t, r, b = nx.getbbox()
nx.crop((l - 2, t - 2, r + 2, b + 2)).save(f"{out}/nexusos-mark.png", optimize=True)
```
