---
version: alpha
name: Ochre Vellum
description: "A warm stacked-paper iOS style: a butter-to-ochre gradient desk, cream sheets with one wide soft shadow, pale chartreuse slips inside the sheets, and painted pictures with rounded corners. A high-contrast serif speaks (titles, figures, italic captions), a quiet grotesk works (rows, labels, chips). Olive does the functional colour; old gold appears as exactly one italic word per screen; the one filled control is an ink capsule."
colors:
  gold: "#A6841E"
  olive: "#8E9440"
  olive-line: "#B2B46B"
  olive-ink: "#5D6322"
  olive-soft: "#C9CB90"
  flag: "#C8503C"
  light:
    desk-top: "#FCF4CE"
    desk-mid: "#E4D08F"
    desk-deep: "#CEB86B"
    desk-rest-top: "#FBF3D2"
    desk-rest-low: "#F1E2AE"
    desk-sage: "#9DBFAE"
    sheet: "#F7F1E1"
    sheet-hi: "#FCF6ED"
    slip: "#ECEDC3"
    chip-active: "#E4E7A9"
    badge: "#EEE6CD"
    track: "#EAE2C8"
    hairline: "#E4DBC2"
    hairline-desk: "#E6D9AC"
    ink: "#29261C"
    grey: "#6A6350"
    dim: "#A0977F"
    shadow: "#5A4312"
rounded:
  checkbox: 5px
  bar: 6px
  inner: 12px
  sheet-compact: 24px
  sheet: 28px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 22px
  section: 26px
---

# Design System: Ochre Vellum (iOS)

## 1. Visual Theme & Atmosphere

Ochre Vellum looks like a cream sheet of paper laid on a butter-gold desk in afternoon light. The screen background — the *desk* — is never flat and never white: it is a vertical wash from pale butter (`#FCF4CE`) through `#E4D08F` to ochre (`#CEB86B`). On it sit *sheets*: cream (`#F7F1E1`) rounded rectangles with 24–28pt corners and one wide, soft, umber shadow. Inside a sheet, a pale chartreuse *slip* (`#ECEDC3`, 12pt corners) holds a short checklist or a highlighted note, and *pictures* — warm painted plates with 12pt corners — open the sheet as a banner or sit two-up as captioned tiles. Depth is always this paper order: desk → sheet → slip or picture. Nothing else stacks.

Two voices set the type. A high-contrast serif *speaks*: page titles at 36–42pt Regular, sheet titles in Bold, the one big figure at 76pt, and small italic captions. A quiet system grotesk *works*: checklist rows, labels, chips, buttons. Titles are light and large rather than heavy; the serif's italic is used on purpose, as a soft second register.

Colour is rationed. **Old gold (`#A6841E`) is a voice, not a paint**: it appears as exactly one italic serif word per screen — one word in the page title or in a sheet's lead line — and nowhere else. **Olive** (`#8E9440`) does all functional colour: checked boxes, the active chip, chart bars, progress fills, the active tab. Everything else is warm ink (`#29261C`) and two warm greys. The single filled control is a 54pt **ink capsule**; all other chrome is cream glass — translucent cream circles and capsules floating on the desk.

**Key Characteristics:**
- Gradient desk, butter `#FCF4CE` → `#E4D08F` → ochre `#CEB86B`, top to bottom; a paler resting version (`#FBF3D2` → `#F1E2AE`) for browsing screens. Never flat, never white, never grey.
- Cream sheets `#F7F1E1`, radius 28pt (24pt for compact ones), the only shadow-casting content: `#5A4312` at 16%, blur 28, y 10.
- Pictures are warm painted plates, radius 12pt: a wide banner at the top of a sheet, or two-up tiles with a bold white caption inside the top-left corner.
- Serif speaks, grotesk works. Page title serif 36pt Regular; sheet title serif 25pt Bold; hero figure serif 76pt Regular; captions serif 13pt Italic; rows grotesk 16pt.
- One gold italic word per screen. Gold never fills, never tints an icon, never colours a button.
- Olive `#8E9440` is the working colour: 20pt checkboxes, active chip, bars, 4pt progress lines.
- One ink capsule button (`#29261C`, 54pt) per screen at most; other controls are cream glass.

## 2. Color Palette & Roles

### Accent
- **Old Gold** (`#A6841E`): one italic serif word per screen. Nothing else is ever gold.
- **Olive** (`#8E9440`): checked checkbox fill, peak chart bar, leading progress fill, active tab glyph.
- **Olive Line** (`#B2B46B`): 1.5pt outline of an unchecked checkbox.
- **Olive Ink** (`#5D6322`): text and glyphs sitting on chartreuse — slip rows, active chip label, delta pill.
- **Olive Soft** (`#C9CB90`): resting chart bars; `#C3C58A` for non-leading progress fills.
- **Flag Red** (`#C8503C`): a 9pt flag glyph plus its 12pt date, only for something overdue. Never a button or a badge fill.

### Desk & Paper (Light)
- **Open Desk**: vertical gradient `#FCF4CE` → `#E4D08F` → `#CEB86B`. Use when the screen is one opened sheet — a cover, a detail page, a report.
- **Resting Desk**: vertical gradient `#FBF3D2` → `#F1E2AE`. Use for browsing screens where titles and rows sit directly on the desk; text needs the paler ground.
- **Sage Drift** (`#9DBFAE`): optional radial tint from one top corner (opaque at the corner, fading to 0 by ~520pt) behind a detail sheet. Decoration, never a surface.
- **Sheet** (`#F7F1E1`): every card-like surface.
- **Sheet High** (`#FCF6ED`): cream glass chrome (at 86% opacity), resting chips, text on the ink capsule.
- **Slip** (`#ECEDC3`): inset block inside a sheet; also the fill of the small delta pill.
- **Active Chip** (`#E4E7A9`), **Badge** (`#EEE6CD`), **Track** (`#EAE2C8`): small fills.
- **Hairline** (`#E4DBC2`) inside sheets; **Desk Hairline** (`#E6D9AC`) between loose rows on the desk; **Chip Border** (`#EADFB6`).

### Text
- **Ink** (`#29261C`): titles, figures, rows, glyphs in chrome. Warm, never pure black.
- **Grey** (`#6A6350`): subtitles, italic captions, prose paragraphs, badge glyphs.
- **Dim** (`#A0977F`): eyebrows, axis labels, dates, rank numerals, struck-through done items.
- White is used only for captions on pictures and the checkmark inside a checked box.

### Dark (derived, not sampled)
Desk `#2A2413` → `#4A3D18`; sheet `#35301F`; slip `#454726`; hairline `#4A4430`; text `#F3ECD8` / `#BDB39A` / `#857C66`. Gold and olive keep their values. The ink capsule inverts to cream `#F3ECD8` with dark text.

### Pictures
Pictures are content, and they carry the saturated colour the UI refuses to use: painted, gouache-like scenes or warm natural-light photos. If no image asset exists, paint a simple plate from flat shapes instead of leaving a grey box: a two- or three-stop sky wash, one or two overlapping ground bands, and one plain subject built from circles and rounded rectangles. Plate palette: dawn sky `#F0DFA8` → `#FBE9CC`, day sky `#7FB8CB` → `#E4ECCF`, dusk sky `#2B3260` → `#A8687C` → `#F8CF8E`, far hills `#C9D0A4` / `#A2B987`, foliage `#6F9160` / `#4B7A3C`, earth `#9C6C47` → `#69412B`, sun `#FFF9E4`, warm red `#D9422C`, yellow `#F8D148`. Never put a lone UI icon on a flat tint and call it a picture.

## 3. Typography Rules

### Font Family
- **Serif (the voice)**: New York — the iOS system serif (`design: .serif`). Fallback: `ui-serif, "New York", Georgia, "Times New Roman", serif`. Regular, Bold and Italic only.
- **Grotesk (the worker)**: SF Pro — the system sans. Fallback: `-apple-system, system-ui, "Helvetica Neue", Arial, sans-serif`.
- **Chinese**: neither face has Chinese glyphs. Set Chinese in PingFang SC: Semibold where the Latin would be serif Bold, Regular where it would be serif Regular, Light or Regular in Grey where it would be an italic caption (do not fake-slant Chinese). The gold word becomes one gold PingFang SC Semibold word. Numerals and Latin stay in the serif.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Tracking | Notes |
|------|------|------|--------|-------------|----------|-------|
| Cover Headline | Serif | 42pt | 400 | 1.1 | -0.6pt | Centred, two lines, on the desk |
| Page Title | Serif | 36pt | 400 | 1.15 | -0.5pt | Left, on the desk; holds the gold word |
| Hero Figure | Serif | 76pt | 400 | 1.0 | -2pt | One per screen; drop to 64pt if it will not fit |
| Figure Unit | Serif | 26pt | 400 italic | — | 0 | Grey, baseline-aligned, 8pt after the figure |
| Sheet Title | Serif | 23–26pt | 700 | 1.2 | -0.3pt | 23 in compact sheets, 25–26 in full ones |
| Section Head | Serif | 21pt | 700 | 1.2 | 0 | "Jobs", "By category" — on desk or in a sheet |
| Gold Word in a lead line | Serif | 18pt | 400 italic | — | 0 | Gold; sits inside a 16pt grotesk line |
| Row Value | Serif | 17pt | 400 | — | 0 | Trailing numbers in rows |
| Prose | Serif | 16pt | 400 | 1.6 | 0 | Grey paragraph at the foot of a sheet |
| Rank Numeral | Serif | 15pt | 400 italic | — | 0 | Dim |
| Bar Value | Serif | 14pt | 700 | — | 0 | Above the peak bar only |
| Caption | Serif | 13pt | 400 italic | 1.3 | 0 | Grey; under a title or lead line |
| Button | Grotesk | 17pt | 600 | — | 0 | Ink capsule label |
| Tile Caption | Grotesk | 17pt | 700 | 1.2 | 0 | White, on a picture |
| Lead Line | Grotesk | 16pt | 600 | — | 0 | Ink, centred under the hairline |
| Row / Subtitle | Grotesk | 16pt | 400 | 1.3 | 0 | Rows in Ink; cover subtitle in Grey |
| Glass Label | Grotesk | 15pt | 600 | — | 0 | Text inside a glass capsule |
| Chip Label | Grotesk | 14pt | 600 | — | 0 | Active chip only |
| Delta Pill | Grotesk | 13pt | 600 | — | 0 | Olive Ink on Slip |
| Meta / Date | Grotesk | 12pt | 400 | — | 0 | Dim; 600 + Flag Red when overdue |
| Eyebrow | Grotesk | 11pt | 600 | — | 1.4pt | Uppercase, Dim |
| Axis / Tab Label | Grotesk | 11pt / 10pt | 400 / 600 | — | 0 | |

### Principles
- **Serif for anything you would read aloud** — titles, figures, captions, prose. **Grotesk for anything you would tap or tick** — rows, chips, buttons, labels. Do not swap them: no sans headlines, no serif buttons.
- **Large and light.** Page titles and the hero figure are Regular; size makes the hierarchy. Bold serif is reserved for sheet titles and section heads at 21–26pt.
- **Italic is a register**: captions, units, rank numerals and the gold word.
- **One gold word.** Pick the word that carries the feeling of the screen ("*good*", "*early*", a month, a name). One word, not a phrase; never two on a screen.
- **Numbers are serif** wherever they are a value; dates in meta lines stay grotesk.

## 4. Component Stylings

### Buttons

**Ink Capsule (primary)**
- 54pt tall capsule, fill `#29261C`, label grotesk 17pt 600 in `#FCF6ED`, full width with 24pt side margins. On a cover or a form it is pinned above the home indicator; on a scrolling screen it may sit in the flow between blocks. No shadow, no icon needed.
- Good for: the one committing action of a screen ("Start", "Open", "Save"). Not for: a second action on the same screen, toolbar actions, destructive actions.

**Glass Capsule (secondary)**
- 44pt tall capsule, fill `#FCF6ED` at 86%, 1pt border white at 75%, shadow `#5A4312` 14% blur 10 y 4. Content in Ink: either two 17pt glyphs 18pt apart with 18pt side padding, or a 15pt 600 label with an 11pt chevron.
- Good for: trailing navigation actions, pickers (a year, a range), secondary actions beside the ink capsule. Not for: anything inside a sheet.

**Glass Circle**: same material, 44pt circle, one 18pt glyph — back, close.

**Floating Action Button** (the samples have none; when the product needs one): a 56pt ink circle `#29261C` with a 22pt `#FCF6ED` plus glyph, bottom-trailing, 22pt from the edge and 12pt above the tab bar, chrome shadow at 22%. It replaces the ink capsule on that screen — never show both.

**Text Action**: grotesk 15pt 600 in Ink with a trailing 11pt chevron in Dim. Never gold, never underlined.

### Core Atoms

**Checkbox**
- 20pt square, 5pt radius. Unchecked: 1.5pt border `#B2B46B`, fill white at 35%. Checked: fill and border `#8E9440`, white 11pt bold checkmark.
- A checked row's label turns Dim `#A0977F` with a strike-through.

**Round Badge**
- 28pt circle, fill `#EEE6CD`, one 12pt 600 glyph in Grey. Sits at the trailing end of a sheet title, or leads a plain row.
- Good for: a category or status mark (one plain glyph for the kind of thing this is). It is not a button and never coloured.

**Chip**
- 40pt tall capsule, minimum width 62pt, 8pt apart, in one row under the page title.
- Resting: fill `#FCF6ED`, 1pt border `#EADFB6`, a single 15pt glyph in Grey, no label.
- Active: fill `#E4E7A9`, no border, glyph + label (14pt 600) in Olive Ink, 7pt gap, 17pt side padding.
- Only the active chip shows its label. If filters have no obvious glyphs, resting chips may carry a Grey 14pt 500 label instead — keep the tinted fill for the active one only.

**Delta Pill**: 30pt capsule, fill Slip `#ECEDC3`, 12pt side padding, grotesk 13pt 600 Olive Ink, text only, about twelve characters ("+9.4 on 2025", "+3.4 km"). Sits on the hero figure's baseline at the trailing edge; if it does not fit, move it to its own line 10pt below, left-aligned.

**Dated Flag**: 9pt flag glyph + 12pt date, 4pt apart, under a row title. Dim normally; Flag Red with a filled glyph and 600 weight when overdue.

**Progress Line**: 4pt capsule, track `#EAE2C8`, fill `#8E9440` (or `#C3C58A` for non-leading rows).

### Paper

**Sheet**
- Fill `#F7F1E1`, radius 28pt (24pt when it is one item among others), shadow `#5A4312` 16% blur 28 y 10. No border.
- Padding: 14–16pt all round when it opens with a picture; 22pt sides / 24pt top / 18pt bottom when it holds data.
- Outer margins: 16–22pt from the screen edge. A long detail sheet may bleed off the bottom edge to show the page continues.
- Good for: one whole "page" — a plan, a place, a report, a summary. Not for: single rows, single stats, buttons. Do not tile a screen with many small sheets; two or three per screen at most.

**Sheet Opening (the fixed top of a picture sheet)**
1. Banner picture, full inner width, 150–198pt tall, radius 12pt, 0.5pt inner stroke black at 7%.
2. 18pt below: sheet title (serif 23–26pt Bold) left, round badge right, 4pt inset.
3. 14pt below: 1pt hairline `#E4DBC2`, full inner width.
4. 18pt below: lead line, centred, grotesk 16pt 600 Ink (may hold the gold word in serif italic 18pt).
5. 7pt below: caption, centred, serif 13pt italic Grey.
- Compact variant (a sheet in a browsing list): banner 150pt, title 23pt + badge, then the italic caption left-aligned 3pt under the title; no hairline, no lead line.
- Good for: anything with a name and a one-line summary. A sheet without a picture skips the banner and starts with an eyebrow or the title.

**Slip**
- Fill `#ECEDC3`, radius 12pt, padding 16pt sides / 8pt top and bottom, no shadow, no border. Rows 40–44pt tall: checkbox, 12pt gap, grotesk 16pt label in Olive Ink; a row may end with a serif 17pt value in Olive Ink. Checked rows turn Dim and are struck through, value included.
- Good for: a short checklist (2–5 items), a highlighted note, a "next up" block with one line of detail. Not for: long lists, pictures, another slip, anything outside a sheet.

**Picture Tiles**
- Two-up, 12pt apart, 140–158pt tall, radius 12pt. A soft black scrim from the top-left corner (42% → 0 by roughly three-quarters across) keeps the caption legible.
- Caption: grotesk 17pt 700 white, 13pt from the left, 11pt from the top, usually two lines ("Label:" / "Name").
- Good for: two or four sibling places, collections or shortcuts. Not for: text-only stats (a tile is always a picture) or odd counts.

### Lists

**Check Row (loose, on the resting desk)**
- Checkbox, 13pt gap, title grotesk 16pt Ink, then 4pt below a dated flag or a 12pt Dim meta line. Vertical padding 11pt. Rows are divided by a 1pt `#E6D9AC` line inset 33pt so it starts under the title.
- A row may end with a serif 17pt value in Ink. Good for: tasks, jobs, things to tick. Sits directly on the desk under a serif 21pt Bold section head (26pt above, 4pt below).

**Plain Row (for things you open rather than tick)**
- Same metrics without the checkbox: an optional leading round badge (28pt) or a serif italic 15pt Dim numeral; title grotesk 16pt Ink; a second line in serif 13pt italic Grey or grotesk 12pt Dim; trailing a serif 17pt value or a 13pt Dim chevron. Row height 56–60pt with two lines, 44pt with one.
- Works loose on the resting desk (divider `#E6D9AC`) or inside a sheet (divider `#E4DBC2`). Keep icons Grey; never colour-code rows.

**Ranked Row (inside a data sheet)**
- 44pt tall: rank numeral (serif italic 15pt Dim, 14pt wide), 12pt, name (grotesk 16pt Ink, fixed ~116pt column), 12pt, progress line filling the remaining width, 12pt, value (serif 17pt Ink, right-aligned in 44pt). No dividers. Only the first row's line is full Olive.
- Good for: a top-five breakdown. Not for: more than about six rows.

### Data

**Hero Figure Block**
- Eyebrow (11pt 600 uppercase, tracked 1.4pt, Dim), then 2pt below the figure in serif 76pt Regular Ink with the unit in serif italic 26pt Grey on the same baseline, and the delta pill at the trailing edge.
- Good for: the one number the screen is about. One per screen. Smaller numbers use Row Value 17pt or Section Head 21pt, not shrunken hero figures.

**Bar Chart**
- 22pt-wide bars, top corners 6pt, bottom corners 1.5pt, evenly spread. Resting bars `#C9CB90`; exactly one bar — the peak or the current period — is `#8E9440` with its value above it in serif 14pt Bold Ink (5pt gap).
- Three 1pt hairlines `#E4DBC2` behind the bars at top, middle and base. Left axis: two labels only, the maximum and "0", grotesk 11pt Dim, in a 34pt column. Category labels 8pt under the base, grotesk 11pt Dim; the highlighted one 600 Ink.
- Plot height (bars only, labels extra) 196pt in a full report; 96–120pt as a small chart on a summary sheet (drop the left axis; keep the base hairline). Use 14–16pt bars when there are more than 8. An empty or future period is a 3pt stub in Track `#EAE2C8`.
- No gridlines beyond the three, no legend, no gold, no second hue. A line chart, if needed, is a 2pt Olive stroke with one 6pt Olive dot on the current point.

### Navigation

**Page Header (browsing and report screens)**
- Page title, serif 36pt Regular, left at the page margin, 10pt below the safe area; a glass capsule may sit at the trailing edge, vertically centred on the title. No navigation bar, no bar background.

**Detail Header**: glass back circle left, two-glyph glass capsule right, 22pt margins, floating on the desk above the sheet (14pt gap). No title text — the sheet's own title is the title.

**Floating Tab Bar**
- A centred capsule that hugs its items, 62pt tall, about 26pt above the bottom edge. Fill `#FCF4CE` at 92% (rows must not read through it), 1pt border white at 75%, shadow `#5A4312` 18% blur 20 y 8.
- Each item ~84 × 54pt: 22pt glyph (solid or heavy-stroke, not hairline) over a grotesk 10pt 600 label, in Ink. The active item sits on an inner capsule (`#E4D08F` at 55%) with its glyph in Olive `#8E9440` and its label in Olive Ink. 3–4 items; with 5, drop to 68pt wide.
- The samples show the tab bar on browsing and report screens and omit it on the cover and the pushed detail page; follow that. Content scrolls underneath; leave 100pt of bottom padding, and compose the first screenful so the bar covers desk or a row boundary, not the middle of a row.

### Input Fields
(Not in the samples; drawn in the same language.)
- **Text field**: 48pt tall, radius 12pt, fill `#FCF6ED`, 1pt border `#EADFB6` (focus `#B2B46B` 1.5pt), grotesk 16pt Ink, placeholder Dim; labels above are eyebrows. Search is the same field as a 44pt capsule with a leading Grey glyph.
- **Toggle**: track `#EAE2C8` off, `#8E9440` on, white knob. **Segmented choice**: use the chip row.

## 5. Layout Principles

### Spacing System
- Base unit 4pt. Scale: 4, 8, 12, 14, 16, 18, 22, 26, 36.
- Page margins: 22pt on browsing screens, 20pt on report screens, 16pt around a detail sheet.
- Inside a sheet, blocks are 14–20pt apart: banner → title 18, title → hairline 14, hairline → lead 18, lead → caption 7, caption → slip 18–20, slip → tiles 14, tiles → prose 20.
- On the desk: title → chips 18, chips → first sheet 20, sheet → tiles 16, tiles → section head 26, title → report sheet 22.

### Screen Archetypes
The samples show four screens. Map any new screen onto the nearest one.

- **Cover / welcome** (open desk): centred serif 42pt headline with the gold word, a grey 16pt subtitle 14pt below, one full sheet 36pt below (sheet opening + slip), and the ink capsule pinned at the bottom. Two very soft white haze blobs may drift across the upper desk. No tab bar.
- **Browse / home** (resting desk): page title + glass capsule, chip row, one compact sheet, a pair of picture tiles, a section head with loose rows, floating tab bar. About a third of the first screenful is picture.
- **Report** (open desk): page title + glass picker capsule, then one tall data sheet: hero figure block, bar chart 22pt below, hairline 20pt below, section head 18pt below, ranked rows. Floating tab bar.
- **Detail page** (open desk, optional sage drift): glass back circle and action capsule, then one long sheet: sheet opening, slip, picture tiles, serif prose; the sheet bleeds off the bottom.

### Composing a Typical Home Screen
For the common "summary number + small chart + quick actions + recent list + tab bar" home, top to bottom on the **resting desk**:

1. **Page header** — serif 36pt title with the gold word ("Your *week*"), glass capsule trailing.
2. **Chip row** — only if the home really filters; otherwise skip it.
3. **Summary sheet** (radius 28, data padding) — eyebrow, hero figure + italic unit + delta pill, then a small bar chart (96–120pt, current bar Olive). If there is a "next up" item, add a hairline and then a slip holding it: a grotesk 13pt 600 label line in Olive Ink, the item in 16pt below it, optionally a leading checkbox.
4. **Shortcuts** — a pair of picture tiles with white captions ("Label:" / "Name") is the first choice: the browsing sample always carries pictures, and a home without one looks cold. Paint a simple plate for each destination (a route, a place, a collection, a mode). Only if the shortcuts are bare verbs with nothing to picture, use a row of two glass capsules (44pt, label 15pt 600), or one in-flow ink capsule when a single action dominates. Never a grid of coloured icon squares.
5. **Recent list** — serif 21pt Bold section head on the desk, then loose check rows or plain rows with `#E6D9AC` dividers. Three to five rows; a text action "See all" may trail the section head.
6. **Floating tab bar** — over the scrolling content. A floating action button, if required, sits above its trailing end.

Keep one sheet as the visual anchor; let the list live on the desk. A home made of four stacked sheets reads as generic cards and loses the paper order. The first screenful should show the header, the whole sheet, the tiles and at least two rows; if it will not fit, shorten the chart (96pt) before dropping the pictures.

**Long grouped lists** (a plan, a schedule, a log by week): put the current group in one compact sheet — title, italic caption, its items in a slip — and let the other groups run loose on the desk, each under a serif 21pt Bold section head with a grotesk 12pt Dim summary at the trailing edge. Finished groups collapse into one plain row above the sheet. A banner on that sheet is optional; skip it when it would push the list below the fold.

### Border Radius Scale
- 5pt: checkbox · 6pt: bar tops · 12pt: pictures, slips, text fields · 24pt: compact sheet · 28pt: full sheet · capsule: chips, buttons, pills, progress lines, tab bar · circle: badge, glass circle, floating action button.
- Nothing uses 8, 16 or 20pt. Inner radius 12 inside outer radius 24–28 is the pairing that makes the paper stack read correctly.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Desk (0) | Gradient, no shadow | Background, page titles, loose rows, chips |
| Sheet (1) | `#5A4312` 16%, blur 28, y 10 | Every sheet |
| Glass chrome (1) | `#5A4312` 14%, blur 10, y 4 + 1pt white 75% border | Back circle, glass capsules |
| Tab bar / floating button (2) | `#5A4312` 18–22%, blur 20, y 8 | Floating navigation |
| Inset (−) | Flat fill, no shadow | Slips, pictures, badges, chips |

**Shadow Philosophy**: only paper that lies on the desk casts a shadow, and the shadow is wide, soft and umber — never grey, never tight. Slips, pictures and chips are printed *on* the sheet and stay flat. A picture's only edge is a 0.5pt inner stroke at black 7%. On dark, shadows fade; separate the sheet with its lighter fill instead.

## 7. Do's and Don'ts

### Do
- Paint the desk as a butter → ochre vertical gradient (or the paler resting pair) on every screen.
- Put content on cream sheets `#F7F1E1` with radius 24–28pt and the single wide umber shadow, with at least 16pt of desk showing on each side; keep the order desk → sheet → slip or picture, never nested deeper.
- Set titles, figures, captions and prose in the serif; rows, chips, labels and buttons in the grotesk.
- Spend gold on exactly one italic word per screen.
- Use olive for every functional colour: checks, active chip, chart bars, progress, active tab.
- Open picture sheets the same way: banner, bold title + round badge, hairline, centred lead line, centred italic caption.
- Give browsing and home screens pictures: a banner or a captioned tile pair, painted from flat shapes if no asset exists.
- Float navigation chrome as cream glass; keep one ink capsule as the only filled button.

### Don't
- Don't use a flat, white, grey or cool background; don't put a sheet on white.
- Don't put gold on buttons, icons, fills, bars or more than one word.
- Don't add a second accent hue; red exists only as the overdue flag.
- Don't give shadows to slips, pictures, chips or rows.
- Don't set headlines in the grotesk or make page titles bold.
- Don't use coloured icon tiles, gradient buttons, or outlined cards.
- Don't caption a tile below its picture, and don't use a grey placeholder as a picture.
- Don't break a screen into many small sheets; one to three, with the rest on the desk.
- Don't fake paper: no torn edges, photographed texture, tape or pins.

## 8. Responsive Behavior

### Device Sizes
| Device | Width | Key Changes |
|--------|-------|-------------|
| Small iPhone | 375pt | Page title 32pt, hero figure 64pt, banner 150pt, tiles 128pt, margins 18pt |
| Standard iPhone | 390–402pt | Title 36pt, hero figure 68–76pt, banner 160–180pt, tiles 140pt, margins 20–22pt |
| Large iPhone | 430–440pt | Values as written in this document (the samples were drawn at 440pt) |

### Touch Targets & Safe Area
- Checkbox: 20pt box, the whole 40–44pt row is the target. Chips 40pt; glass chrome 44pt; ink capsule 54pt; tab item 54pt.
- The desk gradient runs under the status bar and home indicator. Page titles and glass chrome start 4–10pt below the top safe area; the ink capsule sits 6pt above the bottom one.

## 9. Agent Prompt Guide

### Quick Color Reference
- Open desk: `#FCF4CE` → `#E4D08F` → `#CEB86B` · Resting desk: `#FBF3D2` → `#F1E2AE`
- Sheet `#F7F1E1` · Glass / resting chip `#FCF6ED` · Slip `#ECEDC3` · Active chip `#E4E7A9` · Badge `#EEE6CD`
- Ink `#29261C` · Grey `#6A6350` · Dim `#A0977F`
- Hairline `#E4DBC2` (sheet) / `#E6D9AC` (desk) · Track `#EAE2C8`
- Gold word `#A6841E` · Olive `#8E9440` / line `#B2B46B` / ink `#5D6322` / soft `#C9CB90`
- Overdue flag `#C8503C` · Shadow `#5A4312` at 14–18%

### Iteration Guide
1. The background is a butter → ochre gradient desk. If it looks flat, white or beige-grey, fix that first.
2. Content lives on cream sheets, radius 24–28, one wide umber shadow; slips and pictures inside are flat, radius 12; hairlines divide, not boxes. One to three sheets per screen; the rest sits on the desk.
3. Serif speaks (titles Regular 36–42, sheet titles Bold 23–26, figure 76, captions italic 13); grotesk works (16pt rows, 14pt chips, 17pt button).
4. Exactly one gold italic word per screen, `#A6841E`. Count them.
5. Olive `#8E9440` is the only functional colour; red is only an overdue flag.
6. Pictures are warm painted plates — banner on top of a sheet, or two-up tiles with a white bold caption inside the top-left.
7. Chrome floats as cream glass (44pt); the tab bar is a floating butter capsule; the only filled button is the 54pt ink capsule.
8. When the product needs something the samples lack, build it from these parts — a sheet, a slip, a glass capsule, a hairline row — rather than importing a generic card or a coloured button.
