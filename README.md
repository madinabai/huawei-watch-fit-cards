# Huawei Watch Fit Cards

A lightweight, 100% client-side web tool that converts text notes into high-contrast **AMOLED PNG cards** sized specifically for the **Huawei Watch Fit 5 Pro / Fit 4 / Fit 3** (and **Watch GT**) Gallery watch face.

**Live app:** https://madinabai.github.io/huawei-watch-fit-cards/

## Why?

The built-in Notepad app on Huawei Watch Fit / GT smartwatches does not support importing or syncing text notes from a smartphone. Using the **Gallery watch face** in Huawei Health (which holds up to **20 photos** and flips between them on tap) is a simple workaround — this generator formats your text so it is actually comfortable to read on a curved AMOLED screen.

## Features

- **Exact watch proportions (2× Retina):** `816×960 px` for Huawei Watch Fit 5 Pro / Fit 4 / Fit 3 (`408×480` aspect ratio) and `932×932 px` for round Huawei Watch GT models.
- **Curved-corner & clock safe zones:** Configurable top safe margin so rounded screen corners never clip the first letters, and an empty pure-black (`#000000`) bottom 28% reserved for the Gallery watch face clock.
- **Bright AMOLED legibility:** Pure `#FFFFFF` medium/bold typography with luminous high-contrast accents and optional auto-highlighting of lead terms.
- **Auto-split or manual (`---`) pagination:** Automatically splits long text into readable cards (with a live `X / 20` Gallery limit indicator) or lets you control card breaks manually.
- **Bottom-right page numbering:** Clean `01/16` indicator inset from the bottom-right curve.
- **Mobile-first export:** Download individual PNGs, download all cards as a single `.zip` (zero dependencies), or use **Save to Photos** directly via the native mobile Share Sheet.
- **100% private:** Everything renders locally in HTML5 `<canvas>` inside your browser — nothing is uploaded anywhere.

## Quick Formatting Syntax

| Syntax | Result |
| --- | --- |
| `---` | Start a new card |
| `# Title` | Colored card heading with divider |
| `- item` | Colored bullet list item |
| `> text` | Highlighted callout box |
| `**bold**` | Bold emphasis |
| `Term — text` or `Term: text` | Auto-highlights the lead term |

## How to Load Cards onto Huawei Watch

1. Open the web app on your phone (or desktop), paste your text, and adjust font size / safe margins if needed.
2. Tap **Save to Photos** (on iOS/Android) or **Download ZIP** and unzip to your gallery.
3. Open **Huawei Health → Devices → Your Watch → Watch Faces → Gallery**.
4. Select up to 20 images in order (`01` → `20`), set clock position to **Bottom**, and tap **Save**.

## License

MIT
