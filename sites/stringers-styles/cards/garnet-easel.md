---
version: alpha
name: Garnet Easel
description: "A dark gallery style for iOS: near-black ink for reading, a deep garnet wall for showing, antique gold only as frames and small-caps labels. Titles and figures in a high-contrast display serif, quantities in its italic, everything else in a plain grotesk. Square pictures and panels, capsule controls, one shadow under a hung picture."
colors:
  ink: "#0D0D10"
  chip: "#2A2A2C"
  seam: "#232325"
  plaque: "#17171A"
  garnet: "#6E0222"
  garnet-deep: "#4A0117"
  garnet-lit: "#8A0A30"
  gold: "#BFA56A"
  text: "#FFFFFF"
  text-2: "#B4B4B8"
  text-3: "#77777C"
  hairline: "rgba(255,255,255,0.10)"
  mark-rest: "rgba(255,255,255,0.24)"
  mark-peak: "rgba(255,255,255,0.96)"
  light:
    page: "#F6F1E8"
    chip: "#E9E2D5"
    text: "#17130F"
    text-2: "#5E574E"
    text-3: "#9A9288"
typography:
  hero-figure: { fontFamily: Bodoni 72, fontSize: 76px, fontWeight: 400, lineHeight: 1.0 }
  page-title: { fontFamily: Bodoni 72, fontSize: 40px, fontWeight: 400, lineHeight: 1.1 }
  object-title: { fontFamily: Bodoni 72, fontSize: 36px, fontWeight: 400, lineHeight: 1.12 }
  row-title: { fontFamily: Bodoni 72, fontSize: 20px, fontWeight: 400, lineHeight: 1.2 }
  value-italic: { fontFamily: Bodoni 72, fontSize: 19px, fontWeight: 400, fontStyle: italic, lineHeight: 1.2 }
  body: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 400, lineHeight: 1.6 }
  row-label: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 400, lineHeight: 1.2 }
  button: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 600, lineHeight: 1.0 }
  chip: { fontFamily: SF Pro, fontSize: 14px, fontWeight: 500, lineHeight: 1.0 }
  meta: { fontFamily: SF Pro, fontSize: 15px, fontWeight: 400, lineHeight: 1.3 }
  eyebrow: { fontFamily: SF Pro, fontSize: 12px, fontWeight: 600, lineHeight: 1.2, letterSpacing: 1.4px }
  tab-label: { fontFamily: SF Pro, fontSize: 10px, fontWeight: 400, lineHeight: 1.2 }
rounded:
  none: 0px
  sheet: 26px
  full: 9999px
spacing:
  margin: 22px
  gutter: 20px
  row: 50px
  section-gap: 30px
  frame: 5px
---

# Design System: Garnet Easel (iOS)

All dimensions are iOS points (front matter `px` = pt), for a 393–440pt-wide iPhone. This file describes a *style*: the reference screens happen to show a picture-a-day product, and their subject, copy and numbers are examples only. Carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Garnet Easel is a small museum at night. There are two kinds of surface and each has a job. **Ink** (`#0D0D10`) is where you read: titles, tables, paragraphs, charts. **Garnet** — a deep wine wall shading from `#6E0222` down to `#4A0117`, with a soft lit pool of `#8A0A30` behind whatever it carries — is where something is *shown*: a picture in a gold frame, or one large figure. A screen is either an ink page carrying one garnet panel, a garnet wall above an ink tab bar, or a wall/picture header with an ink sheet rising over its foot on 26pt top corners.

Everything typographic is set like a museum label. A small gold capital line (`#BFA56A`, 12pt, tracked) sits above a white title in a high-contrast display serif; quantities, counts and dates at the right of a row are in that serif's italic; the words you actually read are a plain system grotesk in white and two greys. No third family, no bold serif.

Shape is binary. Pictures, frames, panels and bars have **square corners**. Controls — chips, buttons, round glyph buttons — are **full capsules or circles**. The one exception is the ink sheet's 26pt top corners. No 8–16pt rounded cards, no card borders, no grouped-list boxes: on ink, structure is a hairline (white 10%) and space. The only shadow is the soft one under a framed picture, because that picture is hanging.

Colour is rationed. Garnet is a wall, never a tint: full fields, one panel, the single filled action, a small emblem. Gold never fills anything. Charts are white at different opacities. Every other colour belongs to the content's own pictures.

**Key Characteristics:**
- Dark-led: ink `#0D0D10` for reading, garnet `#6E0222 → #4A0117` for showing; a screen uses garnet as one wall or one panel
- Antique gold `#BFA56A` only as small-caps eyebrow labels, picture frames/borders and one ornament — never a fill, never a button
- High-contrast display serif (Bodoni 72) for titles and figures at 19pt and up; its italic for values; SF Pro for everything read
- Square pictures and panels; capsule controls; a single 26pt radius on the rising sheet
- Framed pictures hang in 5pt gold frames and cast the only shadow
- Ink tab bar with thin-line glyphs, white for the current tab

## 2. Color Palette & Roles

### Grounds
- **Ink** (`#0D0D10`): reading ground, the rising sheet, the tab bar, the area behind a pinned button.
- **Garnet wall**: vertical gradient `#6E0222` (top) → `#4A0117` (bottom), plus a radial pool of `#8A0A30` fading to transparent (radius ≈ 60% of screen width on a wall, ≈ 190pt in a panel) centred behind each hung item or figure.
- **Garnet flat** (`#6E0222`): the primary capsule button and the 30pt emblem circle.

### Controls
- **Chip grey** (`#2A2A2C`): name chips, secondary buttons, input fields on ink.
- **Seam grey** (`#232325`): the small capsules that sit astride a picture/sheet seam.
- **On-picture scrim**: black 55% for a round glyph button on a picture; black 30% on the garnet wall; black 26% for unselected chips on the wall.
- **Selected chip**: `#FFFFFF` fill with `#000000` text.

### Text
- **Primary** (`#FFFFFF`): titles, row names, figures, button labels.
- **Secondary** (`#B4B4B8`): body paragraphs, italic values.
- **Tertiary** (`#77777C`): meta lines, sub-labels, axis labels, unselected tabs.
- **Hairline**: white 10%, 1pt.

### Accent
- **Antique gold** (`#BFA56A`): eyebrow labels, dates under hung pictures, the 1.5pt border on small thumbnails (85% opacity), the laurel. The picture frame is a gold bevel: diagonal gradient `#E2CB90 → #8C743C → #CDB375 → #7C6634`.

### Data
- **Rest mark** white 24% · **Peak/current mark** white 96% · **Empty mark** white 10%. No series colours.

### Semantic
The reference shows no error or success state. Keep status inside the palette: say it in words in `#B4B4B8` with a white thin-line glyph; if a colour is truly required use muted `#E0806C` for text only.

### Light Appearance (derived, not shown in the reference)
Page `#F6F1E8`, chips `#E9E2D5`, text `#17130F` / `#5E574E` / `#9A9288`; garnet and gold unchanged. Build dark first.

## 3. Typography Rules

### Font Family
- **Display serif**: `Bodoni 72` (an iOS system font; PostScript `BodoniSvtyTwoITCTT-Book` and `-BookIta`). Regular weight only. Off iOS, bundle **Bodoni Moda** (OFL) at weight 400, or use Didot / Playfair Display; CSS stack `"Bodoni 72", "Bodoni Moda", Didot, "Playfair Display", serif`. A Didone face matters: hairline serifs against thick stems are the voice.
- **Text sans**: SF Pro (the system font). CSS stack `-apple-system, "SF Pro Text", Inter, "Helvetica Neue", Arial, sans-serif`.
- **Chinese**: the serif has no CJK glyphs. Set Chinese titles in **PingFang SC Light** (weight 300) at the same sizes with line height 1.3, Chinese body in PingFang SC Regular, labels in PingFang SC Semibold with +1pt tracking. Digits and Latin inside Chinese text stay in the serif. There is no italic for Chinese: a Chinese value takes PingFang SC Light in `#B4B4B8`.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Tracking | Colour | Notes |
|------|------|------|--------|-------------|----------|--------|-------|
| Hero figure | Serif | 76pt | 400 | 1.0 | 0 | `#FFFFFF` | One per screen, on garnet |
| Page title | Serif | 40pt | 400 | 1.1 | 0 | `#FFFFFF` | Under an eyebrow |
| Object title | Serif | 36–38pt | 400 | 1.12 | 0 | `#FFFFFF` | On the rising sheet |
| Row title | Serif | 19–20pt | 400 | 1.2 | 0 | `#FFFFFF` | Two-line rows, captions under frames |
| Value | Serif italic | 19–20pt | 400 | 1.2 | 0 | `#B4B4B8` | Right side of rows |
| Chart value | Serif italic | 17pt | 400 | 1.0 | 0 | `#FFFFFF` | Above the peak bar |
| Body | SF Pro | 17pt | 400 | 1.6 | 0 | `#B4B4B8` | Paragraphs |
| Row label | SF Pro | 17pt | 400 | 1.2 | 0 | `#FFFFFF` | Left side of plain rows |
| Button | SF Pro | 17pt | 600 | 1.0 | 0 | `#FFFFFF` | Primary capsule |
| Chip name | SF Pro | 16pt | 600 | 1.0 | 0 | `#FFFFFF` | Name chips, secondary buttons |
| Meta | SF Pro | 15pt | 400 | 1.3 | 0 | `#77777C` | Line under a title, lower-case, `•` separators |
| Chip | SF Pro | 14pt | 500 / 600 selected | 1.0 | 0 | — | Filter chips, row sub-label (400) |
| Eyebrow | SF Pro | 12pt (11pt small) | 600 | 1.2 | +12% | `#BFA56A` | ALL CAPS, `·` separators |
| Axis label | SF Pro | 11pt | 500 | 1.0 | 0 | `#77777C` | Under bars |
| Tab label | SF Pro | 10pt | 400 / 700 selected | 1.2 | 0 | — | Tab bar |

### Principles
- **Serif for what is shown, sans for what is read.** Names of things, page titles and numbers are serif; sentences, labels and controls are sans.
- **No serif titles below 19pt.** The hairline strokes vanish. The floor for any serif is 17pt (italic chart values, emblem initials); anything smaller is sans.
- **Never bold the serif.** Hierarchy comes from size (76 / 40 / 36 / 20). Sans weights are 400, 500, 600; 700 only on the selected tab label and 12pt capitals inside a seam capsule.
- **Italic means quantity.** Amounts, counts, durations and dates at the right of a row are serif italic in the second grey — words and numbers alike ("two nights", "45 min", "4 times").
- **Eyebrow + title is the unit.** A gold capital line, 2–4pt gap, then the serif title. Every screen and every sheet opens this way.
- **Left-aligned.** Only the hero figure with its caption, and button labels, are centred.
- **Casing.** Titles in title case; row labels, sub-labels, buttons and chips in sentence case; meta lines lower-case with `•`; eyebrows in capitals with `·`.
- **Numbers carry no colour.** Money keeps its currency symbol; money out is unsigned, money in takes a `+`; negative or over-limit is said in the caption, not in red.

## 4. Component Stylings

Each component says what it looks like, what content suits it, and what does not.

### Surfaces

**Garnet wall**
- Gradient `#6E0222 → #4A0117` top to bottom, with the `#8A0A30` pool behind each hung item. Runs edge to edge, under the status bar.
- If the platform has no gradient API, use flat `#62021E`; a flat wall is fine, a hard-edged glow is not.
- Good for: a collection screen, the top 41% of a detail screen, onboarding, an empty state. Not for: rows and paragraphs — those go on ink.

**Rising sheet**
- Ink `#0D0D10`, top corners 26pt, bottom square, overlapping the picture or wall above by 26pt. No border, no shadow, no grabber. Inside: 22pt side margins, 30–36pt top padding, then eyebrow → serif object title (36–38pt) → meta → hairline → content. The serif title is never skipped: it names the thing the screen is about, even when a figure is shown above the sheet. Content taller than the sheet scrolls under the pinned button.
- Good for: the reading half of a detail screen; the caption under a full-bleed picture. Not for: floating modal cards.

**Hero panel**
- A square-cornered garnet rectangle on an ink page: full content width (screen minus 2 × 22pt), 180–204pt tall, wall gradient plus a centred lit pool.
- Centred inside: the hero figure (serif 76pt white) and, 10pt below, a caption in 11pt capitals, white 86%. Optionally the laurel around the figure, or one 3pt progress line 14pt above the bottom edge, inset 22pt.
- Good for: the one number the screen is about — a total, a balance, a remaining amount, a streak. Not for: several figures side by side, paragraphs, buttons, or a second panel on the same screen.

**Figure strip** (derived)
- For two or three supporting numbers directly under the hero panel: equal columns on ink, each a left-aligned serif 28pt white figure over an 11pt semibold `#77777C` capital label (+12% tracking), 2pt between them; columns divided by 1pt vertical hairlines with 16pt padding after each; 18pt top and bottom padding (12pt compact); a horizontal hairline below, none above. Round the figures so three fit.

### Pictures

**Exhibit picture (full-bleed)**
- Runs from the very top edge, behind the status bar, edge to edge, about 59% of screen height; square corners. The rising sheet covers its foot.
- Good for: the single lead image of a screen (today's item, a place, a product). Not for: decorative stock imagery.

**Hung frame**
- The picture at its own proportion (never forced to a common ratio), square corners, a 1pt inner line of black 45%, inside a 5pt gold bevel (gradient above; flat `#BFA56A` if no gradient). Shadow `rgba(0,0,0,0.5)`, blur 14, y 14.
- Caption beneath, left-aligned to the frame: serif 19pt white title 18pt below; gold 11pt capital line 3pt under it.
- On a wall collection: two columns, 20pt gutter, column width = (screen − 44 − 20) / 2, 26pt between items; the right column starts 44pt lower and heights differ (ratios like 1.28, 1.0, 0.94, 1.24) so nothing lines up into a grid.
- On a detail header: one frame, about 66% of screen width, centred on the wall.
- Good for: anything worth looking at — photos, artwork, covers, maps, documents. Not for: icons, avatars, logos, charts.

**Thumbnail & plaque**
- Thumbnail: the picture at 50 × 50pt, square, 1.5pt gold border at 85%. Leads a two-line row.
- Plaque (derived, for content without pictures): the same 50pt gold-bordered square filled `#17171A`, holding a serif 22pt white initial or a 20pt thin-line white glyph. It keeps list rows looking like the reference's — square and gold-edged — where a product has only categories or names.

**When the content has no pictures.** The reference always hangs a picture; many products have none. Do not invent imagery. The exhibit becomes the figure: the hero panel on an ink page, or on a detail screen the wall header carries the hero figure with its capital caption, centred in the space between the round buttons and the sheet's edge, where the frame would hang. The figure is on the wall; the thing's *name* is still the serif title on the sheet. Rows lead with a plaque or with nothing.

### Labels & Chips

**Eyebrow label**
- 12pt semibold capitals, +12% tracking, gold, with `  ·  ` between parts ("SECTION  ·  24 ITEMS"). Above page titles, above object titles, and alone as a section header (30pt above, 4pt below). The 11pt size is for dates under frames and the hero caption.
- Good for: context, counts, dates, section names. Not for: sentences or values.

**Filter chips**
- Capsules 34pt tall, 16pt horizontal padding, 8pt apart, in one row under the title. Selected: white fill, black 14pt semibold. Others on the wall: black 26% fill, white 14pt medium; on ink: `#2A2A2C` fill.
- Good for: 2–5 exclusive views (periods, categories); doubles as the segmented control.

**Seam capsules**
- 36pt tall, `#232325`, 14pt horizontal padding, centred vertically on the line where a sheet meets a picture; 18pt from the screen edges, 8pt apart. Left: 12pt bold capitals, +0.6pt tracking (a date or status). Right: a count with a thin glyph (14pt medium) and a 36pt circle with one glyph.
- Good for: two or three facts or light actions that belong to the picture (a date, a status, a count). The reference uses them on the picture seam only; they may equally sit on a wall/sheet seam. Not for: primary actions. Omit when there is nothing to say.

**Name chip & emblem**
- Capsule 44pt tall, `#2A2A2C`; a 30pt garnet circle 7pt from the left holding a serif 18pt white initial or a 16pt thin-line white glyph; then 10pt gap, name in 16pt semibold white, 18pt right padding.
- Good for: an owner, source, category or account; a row of them (10pt apart, fixed 44pt height, scrolling sideways) makes quick actions. Not for: status badges, or leading list rows — rows take the square plaque.

### Rows

**Value row** (plain)
- 50pt tall, no leading mark. Left: 17pt regular white. Right: serif italic 19pt `#B4B4B8`. Hairline beneath every row but the last; a hairline above the first.
- Good for: any name/quantity pair — specifications, line items, settings, breakdowns. Not for: rows needing two lines of text.

**Titled row** (two-line)
- Leading 50pt thumbnail or plaque, 16pt gap. Serif 20pt white title; 1pt below, 14pt regular `#77777C` sub-label (sentence case, `•` between parts). Trailing serif italic 20pt `#B4B4B8` value. 13pt vertical padding (≈76pt tall); hairline between rows.
- Good for: recent items, rankings, transactions, sessions. Keep to 3–5 visible; a longer list scrolls.

**Paragraph block**
- A section eyebrow, then 17pt body in `#B4B4B8` at 1.6 line height, two to four lines. For notes, descriptions, stories — anything longer than a value.

### Charts

**Thin-bar chart**
- Bars 9pt wide with square ends, one per slot, slot = width ÷ count (7–12 bars; 5pt wide for 13–31). Rest bars white 24%; exactly one bar — the peak or the current period — white 96%; an empty period is a 2pt stub at white 10%. Bars area 72–130pt tall, plus 24pt headroom for values and 20pt below for labels.
- Labels beneath: 11pt medium `#77777C`, the highlighted one white. Values: serif italic 17pt, 6pt above its own bar, on the highlighted bar (white) and at most one other (`#B4B4B8`). No axes, grid, y-labels, legend or rounded bar caps.
- Under the hero panel or its figure strip it needs no title; elsewhere give it a section eyebrow.
- Good for: a rhythm over time. Not for: precise reading of every value — put those in value rows.

**Other charts** (derived). Line: one 1.5pt white 96% stroke, no fill, a 6pt white dot at the current point with its italic value. Progress: a 3pt square-ended line, white 10% track, white 96% fill (on garnet: black 26% track). Ring: 6pt stroke, white 24% track, white 96% arc, serif figure inside. Proportions: stacked value rows, each with a 3pt progress line beneath the label. Never garnet or gold fills in a chart.

**Laurel**
- Two mirrored sprays of nine small gold leaves on an ellipse about 236 × 118pt around the hero figure, open at the top. The reference uses it once, around a tally the user earned. Use it for achievements and running totals; leave it off neutral or negative numbers (a balance, a debt) — the figure alone on the lit pool is exhibit enough.

### Buttons

**Primary capsule**
- 54pt tall, full width minus 2 × 22pt, garnet `#6E0222`, 17pt semibold white label, no icon, no shadow. Pinned at the bottom on an ink strip (10pt above, safe area below) or inline on a sheet. On a garnet wall it inverts: white fill, black label.
- One per screen by default. A second action of equal weight becomes a secondary capsule.

**Secondary capsule**: 44–54pt tall, `#2A2A2C`, 16pt semibold white. **Text action**: 15pt regular `#77777C` with a 14pt chevron, e.g. right of a section eyebrow.

**Round glyph button**
- 40pt circle, one 15pt white glyph (stroke 2; every other glyph in the system is thin, stroke 1.5). Fill: black 55% on a picture, black 30% on the wall, `#2A2A2C` on ink. Over a picture or wall header: 62pt from the top edge (just under the status bar), 20pt from the sides, 8pt between two on the same side. On a root ink screen: at the right margin, vertically centred on the page title.
- Good for: any single-glyph action — back, close, favourite, share, search, add, delete.

**Floating action button** (derived — the reference has none; prefer a title-level round button or a quick-action chip unless the product truly needs one)
- 56pt circle, 16pt above the tab bar, 22pt from the right; garnet `#6E0222` with a 24pt thin white glyph on ink, white with a black glyph on the wall; the hung-picture shadow. It floats over the scrolling list (that overlap is expected). It is the screen's one filled action — do not also pin a primary capsule or repeat it as a quick-action chip.

### Navigation

**Tab bar**
- Ink `#0D0D10`, no top border, no blur, 10pt top padding, about 53pt tall (padding included) above the home-indicator inset. Three to five tabs: 22pt thin-line glyph (stroke ≈1.25–1.5) in a 26pt box, 5pt gap, 10pt label. Selected: white glyph, white bold label. Others: `#77777C`. No pill, dot or tint behind the selected tab.
- It stays ink on a garnet screen — red above, black below is part of the look.
- The reference's detail screen swaps the tab bar for a pinned primary capsule; a pushed screen may do either.

**Top of screen**
- No navigation bar and no centred title. The system status bar shows in white over whatever is beneath; do not draw one. Root screens start with the eyebrow 14pt below the safe area; a trailing action is a round glyph button level with the title. Pushed screens show round glyph buttons over the header.

### Inputs (derived)

**Text field**: 50pt capsule, `#2A2A2C`, 18pt horizontal padding, 17pt regular white, placeholder `#77777C`, an 11pt grey capital label above; focus adds a 1pt white 30% ring. **Search**: the same with a leading 18pt thin magnifier. **Amount entry**: serif 76pt white, centred, on a hero panel. **Toggle**: 51 × 31pt capsule, off `#2A2A2C`, on white track with a black knob.

## 5. Layout Principles

### Spacing System
- Side margin 22pt on every screen (seam capsules 18pt, round glyph buttons 20pt).
- Eyebrow 14pt below the safe area; title 2pt under it; first block 14–20pt under the title.
- Between blocks on a page: 26–30pt. Inside a sheet: title → meta 1–2pt → hairline 20pt → rows.
- Rows: 50pt plain, ≈76pt two-line. Column gutter 20pt.

### Screen Types
The reference shows four. Fit a new screen to the nearest.
1. **Exhibit** — full-bleed picture (59%), seam capsules, rising sheet with title, meta, a name chip, hairline, a short paragraph; tab bar.
2. **Wall collection** — garnet wall; eyebrow, 40pt title, filter chips, staggered hung frames; ink tab bar.
3. **Ink summary** — ink page; eyebrow, 40pt title, hero panel, thin-bar chart, section eyebrow, titled rows; tab bar.
4. **Wall-header detail** — wall 41% of the screen tall (the sheet's edge 26pt above its foot) holding one hung frame (or the hero figure), round glyph buttons; rising sheet with eyebrow, 36pt title, meta, hairline, value rows; pinned primary capsule. On an 852pt screen the sheet shows about four value rows and a short paragraph; the rest scrolls.

### A Common Home Screen
For the usual dashboard — summary number, small chart, quick actions, recent list, bottom tabs — use screen type 3, top to bottom:
1. Gold eyebrow (period or context) and serif 40pt title; optional round glyph button at the right.
2. Hero panel, 20pt below, carrying the summary figure and its capital caption.
3. Figure strip for the two or three supporting numbers (or omit).
4. Thin-bar chart, 26pt below, current period in white.
5. Quick actions: a horizontally scrolling row of name chips, 22pt below, 10pt apart.
6. Section eyebrow, 30pt below, with a grey text action at the right; then three or four titled rows.
7. Ink tab bar. A main "add" lives in the title-level round button; a floating action button only if the product truly needs one.

**Fitting it.** The page is one vertical scroll under a fixed tab bar; nothing shrinks to fit. At full size all seven blocks leave room for one row on an 852pt-tall phone. When the screen carries five or more blocks, use compact sizes — panel 150pt with a 64pt figure, strip padding 12pt, bars area 72pt, 20pt between all blocks (replacing the gaps above) — so that at least two rows show above the tab bar and the next runs under it. If that still fails, drop the figure strip first, then the chart. Conversely, if a screen ends early, add rows or height, not decoration: the reference screens are full from top to bottom.

### Border Radius Scale
- 0pt: pictures, frames, thumbnails, plaques, the hero panel, bars, progress lines
- 26pt: the rising sheet's top corners only
- Full: every chip, button, field, emblem and round glyph button

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow, no border | Ink page, hero panel, rows, chips, buttons, tab bar |
| Overlap | Ink sheet covers the surface above by 26pt | Rising sheet over a picture or wall |
| Hung | `rgba(0,0,0,0.5)` blur 14, y 14 | Framed pictures; the floating action button |

Depth says "this hangs on the wall". Nothing on ink has a shadow; layers are separated by colour and by the sheet's overlap, never by borders.

### Motion
Quiet and slow: the sheet rises 320ms ease-out; chips cross-fade 150ms; bars grow over 400ms. No bounce or shimmer.

## 7. Do's and Don'ts

### Do
- Give every screen exactly one garnet surface: the wall, a wall header, or one hero panel
- Open every screen and sheet with a gold capital eyebrow over a white serif title
- Set names and numbers in the serif, values in its italic, sentences in the sans
- Keep pictures and panels square, controls fully round
- Separate rows with white 10% hairlines and nothing else

### Don't
- Don't colour text or glyphs garnet on ink — too dark to read
- Don't fill anything with gold or use gold for buttons, icons or body text
- Don't round pictures, thumbnails or the hero panel; no 8–16pt radii at all
- Don't wrap rows or sections in bordered or filled cards
- Don't bold the serif, set it below 19pt, or set paragraphs in it
- Don't add a second accent hue, coloured chart series or semantic green/red fills
- Don't put shadows on anything that sits on ink
- Don't crop pictures into circles or force a wall of frames into an even grid
- Don't fake a picture with a gradient blob, emoji or icon in a frame

### Reference habits — prefer them, they are not prohibitions
- *One picture per screen.* When a product has none, the figure is the exhibit.
- *One filled action.* A screen needing two takes one garnet capsule and one grey.
- *Only two values labelled on the chart.* Label more if the data is the point — still italic serif.
- *No search field, floating button or top bar.* When needed, build them from the specs above.
- *Five tabs; the detail screen has none.* Three or four tabs, or tabs on a detail screen, are fine.
- *The laurel.* An ornament for one earned number, not a required badge.

## 8. Responsive Behavior

| Device | Width | Changes |
|--------|-------|---------|
| iPhone SE | 375pt | Page title 36pt, hero figure 64pt, margins 20pt, panel 170pt |
| iPhone 15/16/17, Pro Max | 390–440pt | As specified (reference drawn at 440pt); exhibit picture 59% of height, wall header 41% |

- Dynamic Type scales body, row labels and meta — not eyebrows, tab labels or the hero figure.
- Touch targets 44pt minimum; 34–36pt chips get invisible padding.
- Pictures and walls run under the status bar; the tab bar and pinned button sit on ink that extends through the home indicator.

## 9. Agent Prompt Guide

### Quick Color Reference
- Ink `#0D0D10` · chip grey `#2A2A2C` · seam grey `#232325` · plaque fill `#17171A`
- Garnet wall `#6E0222 → #4A0117`, lit pool `#8A0A30`; button and emblem `#6E0222`
- Gold `#BFA56A` (labels, frames, borders only)
- Text `#FFFFFF` / `#B4B4B8` / `#77777C`; hairline white 10%
- Data marks white 24% / 96% / 10%

### Example Component Prompts
- "Build an ink summary screen: background `#0D0D10`, 22pt margins. Eyebrow 'THIS YEAR  ·  IN NUMBERS' in 12pt semibold gold `#BFA56A` capitals, +12% tracking; 2pt below, a Bodoni 72 40pt white title. 20pt below, a square-cornered panel 204pt tall with a vertical gradient `#6E0222 → #4A0117`, a centred Bodoni 76pt white figure and, 10pt under it, an 11pt white-86% capital caption."
- "Build a wall-header detail: the top 41% is the garnet gradient with 40pt black-30% round glyph buttons 62pt from the top; an ink `#0D0D10` sheet with 26pt top corners overlaps it by 26pt and holds a gold eyebrow, a Bodoni 36pt title, a 15pt `#77777C` meta line, a hairline, and 50pt value rows (17pt white label, Bodoni italic 19pt `#B4B4B8` value). Pin a 54pt garnet capsule button at the bottom."

### Iteration Guide
1. Ground is ink `#0D0D10`; garnet appears as one wall or one panel per screen, plus the single filled capsule
2. Gold is for capital labels, frames and thumbnail borders — if gold fills something, remove it
3. Titles and numbers are Bodoni regular at 19pt+; values are Bodoni italic in `#B4B4B8`; all else SF Pro. Every screen and sheet has its eyebrow + serif title
4. Corners are 0 or full; 26pt only on the sheet's top; delete any rounded card
5. Rows are divided by hairlines, never boxed; a leading mark is a square gold-edged thumbnail or plaque
6. Charts are white at 24% with one mark at 96%
7. Tab bar is ink with thin glyphs; the selected tab is white, nothing else changes
8. If the screen looks empty, add rows or height — not ornaments or colour
9. Chinese text uses PingFang SC (Light for titles); digits stay in the serif
