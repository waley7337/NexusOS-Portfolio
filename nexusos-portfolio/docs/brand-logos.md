# Brand marks in `public/brand/`

All marks are the owners' original artwork. They were only scaled and/or
cropped (and, for raster art on an opaque background, given a transparent
background as described below). No mark was redrawn, recoloured or altered.
Retrieval date for every file: **2026-12-12**.

Usage: the entrance screen (`src/animations/EntranceConstellation.tsx`)
shows these logos to represent the portfolio owner's affiliation (Applify
GmbH: current position), own project (Ghost Protocol) and the company ETAS
High-Tech Systems GmbH (company name only; no relationship is stated). The
logos remain the property of their respective owners and are not used to
imply endorsement.

---

## applify.png (256 × 236, RGBA, unaltered)

- **Source:** <https://applify.at/applify.png> — the mark shown in the site
  header (`<img src="/applify.png">` next to the text "applify") and used as
  the site's `og:image` and PNG favicon.
- **Resolution note:** no larger raster and no vector of this header mark is
  published on applify.at (checked: page HTML, JS/CSS bundles, `/applify.svg`,
  `/logo.svg`, `/logo.png`, apple-touch-icon 180 px). `/favicon.svg` exists
  but is a simplified 32-px favicon drawing (sharp apex, white inner
  triangle) that differs from the header mark, so it was not used. The
  256-px file is served byte-for-byte
  (SHA-1 `4bc3f8f12cf01cbadc511f58327bdecaf09a9b64`); it is displayed at ≤ 54 CSS px, i.e.
  ≥ 4× density.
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
  (SHA-1 `95359765409f1a3ebd0daccda774cacccba06fcf`).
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
  not used. Note: the legal name "ETAS GmbH" is the Bosch subsidiary's, so the
  entrance caption uses the full name "ETAS High-Tech Systems GmbH". The
  etas.at header also names sister brands "ETAS Teams GmbH" and "ETAS
  SPHERE"; ETAS High-Tech Systems GmbH shares its address (Kolbegasse 75,
  1230 Wien) and telephone number with applify GmbH.
- **Rights note:** the etas.at imprint states that brand designations may not
  be altered or removed; the mark is shown unaltered and only scaled.

## ghost-protocol.png (553 × 640, RGBA)

- **Source:** the owner's Ghost Protocol repository,
  <https://github.com/waley7337/Ghost-Protocol/blob/HEAD/assets/icons/icon-master.png>
  (1254 × 1254, the app-icon master; `assets/icons/png/1024x1024.png` is the
  same artwork). No vector exists in the repository.
- **Processing:** the master is a glowing green mark on an opaque black
  square. The black background was made transparent with a luminance key
  (alpha = max(R,G,B), colour un-premultiplied, values < 10 → fully
  transparent), which keeps the mark's own glow; then cropped to the mark
  plus a 24-px margin (792 × 917) and downscaled with area averaging to
  640 px tall to keep the entrance light (315 KB).
- **Ownership:** the owner's own project (repository owner `waley7337`).

## nexusos.png (451 × 451, RGBA)

- **Source:** `public/brand/nexusos-logo.png` in this repository, identical
  (SHA-1 `761815c941dc8d20d886be6413cb9cb2118c68b6`) to
  <https://github.com/waley7337/NexusOS/blob/HEAD/ai-business-os/ai-business-os/frontend/public/nexusos-logo.png>.
  No vector exists in the NexusOS repository.
- **Processing:** the source is a round badge on an opaque near-black square.
  The square outside the badge's circle (centre 268.5/269.5, r = 224 px,
  measured from the badge's rim) was made transparent with a 1-px
  anti-aliased edge and the result cropped to the circle. The badge itself is
  unchanged.
- **Ownership:** the owner's own product. The entrance screen continues to
  show the existing `nexusos-wordmark.png` as its central logo.

## Pre-existing files (unchanged)

- `nexusos-logo.png`, `nexusos-wordmark.png` — NexusOS brand assets copied
  from the NexusOS frontend (`frontend/public/`).

## Variants

No light or monochrome variants were made: none of the marks is
dark-on-transparent. ETAS's navy ring is low-contrast on the dark sky; the
entrance places a soft cool-white glow behind that node instead of altering
the mark.
