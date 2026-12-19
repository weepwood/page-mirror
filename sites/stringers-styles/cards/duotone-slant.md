---
version: alpha
name: Duotone Slant
description: "A sports-poster iOS style: plain white pages in black-and-grey type, one full-bleed poster per screen printed in two loud inks (signal orange field, hot magenta picture), and every number that matters set in a heavy, compressed, forward-leaning italic. One cool sky tint carries data and selection. Flat, square-edged, fast."
colors:
  orange: "#FF4400"
  magenta: "#FC20A5"
  sky: "#45C8F7"
  ink: "#111111"
  light:
    ground: "#FFFFFF"
    band: "#F7F7F7"
    chip: "#E5E5E5"
    hairline: "#E4E4E4"
    text: "#111111"
    secondary: "#757575"
    tertiary: "#B2B2B2"
  dark:
    ground: "#0A0A0A"
    band: "#161616"
    chip: "#2A2A2A"
    hairline: "#2A2A2A"
    text: "#FFFFFF"
    secondary: "#A3A3A3"
    tertiary: "#6B6B6B"
typography:
  slanted: { fontFamily: SF Pro Compressed, fontWeight: 800, slant: -10deg, lineHeight: 0.9 }
  poster-line: { fontSize: 112px, case: upper }
  hero-figure: { fontSize: 120px }
  row-figure: { fontSize: 46px }
  small-figure: { fontSize: 36px }
  hero-label: { fontFamily: SF Pro, fontSize: 26px, fontWeight: 400 }
  screen-title: { fontFamily: SF Pro, fontSize: 24px, fontWeight: 500 }
  row-title: { fontFamily: SF Pro, fontSize: 16px, fontWeight: 500 }
  label: { fontFamily: SF Pro, fontSize: 13px, fontWeight: 400 }
rounded:
  none: 0px
  tag: 3px
  full: 9999px
spacing:
  page-margin: 20px
  section-band: 36px
  figure-row: 80px
  record-row: 58px
  fact-row: 40px
  action-disc: 72px
---

# Design System: Duotone Slant (iOS)

All dimensions are iOS points (front-matter `px` = pt), measured on a 440pt-wide phone; for narrower phones only the display sizes and the poster height change — see the table in section 8. This file describes a *style*. The sample screens it was measured from were about one subject; their words, numbers and pictures are only examples. Carry the treatment to whatever the product is.

**Two kinds of statement appear below.** *Hard rules* define the style (ground, inks and where they may go, the slanted voice, the radius system, flatness) — break one and it is a different style. *Sample defaults* describe what the sample screens happen to do (which screen has a poster, where the action sits) — follow them first, but when the product needs something else, build it from the components here rather than leaving it out.

## 1. Visual Theme & Atmosphere

Duotone Slant looks like a race poster pinned above a results sheet. The page itself is plain: pure white (`#FFFFFF`) edge to edge, near-black type (`#111111`), mid-grey labels (`#757575`), 1pt hairlines (`#E4E4E4`). No cards, no tinted panels, no shadows on content. Into that quiet sheet the style drops two loud things.

The first is **the poster**: a full-bleed, square-cornered block of flat signal orange (`#FF4400`). On it sits a picture printed in a single second ink, hot magenta (`#FC20A5`) — a big, simple silhouette of something from the product's world, cropped by the poster's right and bottom edges, textured with halftone dots. Over the picture, two stacked lines of huge white capitals lean forward; in the bottom-left corner a white disc carries the primary action as one slanted word. Orange and magenta appear *only* here.

The second is **the slanted voice**: a heavy, compressed sans, sheared about 10° forward, used for every number that matters and for poster lines. One figure per screen is enormous — 104 to 128pt, three to five times the size of the grey label under it — and sits directly on the white page. Smaller figures (36–46pt) lead list rows and stat columns. Everything else is an even, upright grotesk at modest sizes. The contrast between leaning, shouting numerals and calm upright labels is the whole typographic idea.

One cool tint, sky (`#45C8F7`), does the functional work: chart bars and the pill behind the selected segment. The mood is athletic, direct, a little brash; density is medium — big figures get air, lists are tall, charts are plain.

**Key Characteristics:**
- Pure white ground, ink `#111111`, grey `#757575`, hairline `#E4E4E4`; content is flat — no cards, shadows or gradients
- At most one poster per screen: full-bleed flat orange `#FF4400`, square corners, a magenta `#FC20A5` halftone silhouette cropped by the edge, two white slanted caps lines
- The slanted voice for every key number: one hero figure of 104–128pt per screen, 36–46pt figures in rows and stat columns
- Upright grotesk for everything else: small (11–16pt), regular/medium, grey labels *under* figures
- Sky `#45C8F7` only for data marks and the selected-segment pill; orange and magenta never leave the poster
- Three radii only: 0 (posters, bars, bands), 3pt (tags), full (capsule controls and discs)
- Charts are square-topped sky bars with hairline gridlines and one dotted ink average rule

## 2. Color Palette & Roles

### Poster Inks (poster only — hard rule)
- **Signal Orange** (`#FF4400`): the poster field. Flat, never graded.
- **Hot Magenta** (`#FC20A5`): the poster picture — silhouettes and halftone dots. Never text, never a control.
- Layered like a two-colour print: magenta shapes on orange, orange holes or dots let into magenta. No gradient between them, no third colour. Type on the poster is white (big lines) or ink `#111111` (small lines; big lines on a short band); the action disc is white.

### Data & Selection
- **Sky** (`#45C8F7`): chart bars, progress fills, the selected segment pill, an "on" toggle. Text on sky is ink, never white. Not for text, links, icons or backgrounds.

### Ground & Surfaces (Light)
- **Ground** (`#FFFFFF`): every screen, edge to edge.
- **Band** (`#F7F7F7`): full-width section bands; input fields.
- **Chip** (`#E5E5E5`): tag fills, progress track, the selected-tab pill.
- **Hairline** (`#E4E4E4`): 1pt rules, gridlines, capsule outlines.

### Ground & Surfaces (Dark)
- **Ground** (`#0A0A0A`), **Band** (`#161616`), **Chip / Hairline** (`#2A2A2A`). Poster inks and sky are unchanged.

### Text
- **Text** (`#111111` / dark `#FFFFFF`): figures, titles, values, band heads, tag text.
- **Secondary** (`#757575` / dark `#A3A3A3`): every label under or beside a figure, units, sub-lines, notes, axis labels.
- **Tertiary** (`#B2B2B2` / dark `#6B6B6B`): disabled, placeholders. Rare.

### Semantic
- No green and no red on the white page. Errors and warnings are ink sentences with an ink glyph; "done" is a filled ink check; a delta is "+12" / "−4" in ink. If one state must be coloured, use sky.

## 3. Typography Rules

### Font Family
- **Slanted voice**: `SF Pro` at **compressed width, heavy weight** (SwiftUI: `.system(size:, weight: .heavy).width(.compressed)`), then sheared 10° with a transform (`CGAffineTransform` with `c: -0.176`). It is a shear, not the font's italic.
- **Without SF Pro Compressed** (React Native, web): use a built-in condensed black face — `HelveticaNeue-CondensedBlack` or `AvenirNextCondensed-Heavy` on iOS, `Impact` on the web — plus `transform: skewX(-10deg)`. If no condensed face is available at all, fake it: the system sans at weight 900, squeeze it with `scaleX(0.72)` and shear the squeezed result a full 10° (in a CSS / React Native transform list that means `skewX(-10deg)` written before `scaleX(0.72)`), both about the bottom-left corner. Squeezing thins the stems, so put the weight back with a same-colour outline of about 0.04 × size (text stroke, or a hard zero-blur text shadow offset to the right). A scaled text box still occupies its unscaled width in layout, so give it room and never clip it. After the shear, the bottom-left corner of the first glyph must sit exactly on the left margin, in line with the label under it. The result must read as *narrow, very heavy, leaning* — closer to a stencilled race number than to a bold italic.
- **Everything else**: `SF Pro` (system default), upright, weights 400 / 500 / 600 only.
- **Chinese**: the compressed and heavy cuts have no Chinese glyphs. Set Chinese in `PingFang SC` — Semibold with the same 10° shear for poster lines (2–4 characters a line), Regular/Medium for labels. Figures stay Latin digits in the slanted voice, with the Chinese unit as a grey PingFang label beside or under them.

### Hierarchy

| Role | Face | Size | Weight | Colour | Notes |
|------|------|------|--------|--------|-------|
| Poster Line | Slanted | 108–116pt | Heavy | White | ALL CAPS, two lines, pitch 0.9 × size (lines nearly touch); one line ≤ 6 letters |
| Band Line | Slanted | 64pt | Heavy | Ink on orange | ALL CAPS, two lines, on a 132pt poster band |
| Hero Figure | Slanted | 104–128pt | Heavy | Text | One per screen; digits with `,` `.` `:` and at most a one-glyph sign that belongs to the number (`°`, `%`, a currency mark); unit words go in the label |
| Row Figure | Slanted | 46pt | Heavy | Text | Leads a list row |
| Small Figure | Slanted | 34–36pt | Heavy | Text | Stat trio, record rows |
| Disc Word | Slanted | 23pt | Heavy | Ink on white | ALL CAPS, one word of 2–5 letters |
| Hero Label | Upright | 26pt | 400 | Secondary | Directly under the hero figure, sentence case |
| Screen Title | Upright | 24pt | 500 | Text | Top-left of every root screen |
| Row Title | Upright | 16pt | 500 | Text | List rows, record rows |
| Body / Fact | Upright | 14pt | 400 label · 500 value | Secondary · Text | Fact rows, segment labels (selected 600) |
| Label | Upright | 13pt | 400 | Secondary | Under small figures, units, row sub-lines, header trailing text |
| Band Head | Upright | 13pt | 600 | Text | ALL CAPS, tracking +0.8pt |
| Tag / Chart | Upright | 11pt | 500 tag · 400 axis | Text · Secondary | Tag is ALL CAPS, tracking +0.6pt |

### Principles
- **Slant means "the number".** Only key figures, poster lines and the disc word lean. Titles, labels, row names and ordinary button words stay upright.
- **Figure above, grey label below.** The label is 13pt (26pt under the hero) regular grey, left-aligned under the figure's left edge — never bold, never coloured. A short unit may follow a row figure on its baseline, 3pt away, 13pt grey.
- **One hero.** The biggest figure is 3–5× the size of its label and at least 2.5× the next figure on the screen. Its label tucks up under it — 6–8pt between the figure's baseline and the label's cap tops — so they read as one unit.
- **Caps are for print voices only**: poster lines, disc word, band heads, tags. Everything else is sentence case.
- **Upright type is small and calm**: nothing upright is bolder than 600 or larger than 26pt.
- **Left-aligned.** Figures, titles and poster text hang from the left margin; only trailing values, tags and notes align right.

## 4. Component Stylings

Each component says what it looks like, what it is for, and what it is not for.

### Poster (tall)
- Full-bleed: 0pt from both screen edges, square corners, flat `#FF4400`. On a root screen it sits under the header and segments and takes roughly 32–40% of the screen height (300–380pt on the reference phone); on a detail screen it starts at the very top, behind the status bar.
- **Picture**: one subject drawn as flat magenta `#FC20A5` shapes, its bounding box 60–90% of the poster height, anchored right, about a third of it running off the right or bottom edge. Detail is made two ways only: orange "holes" cut out of the magenta, and **halftone** — a 45°-rotated grid of small dots (pitch 9–10pt, radius grading from ~4.5pt to 0 across the shape), magenta on orange or orange on magenta. Build it from circles, rings, rectangles, wedges and dot grids, in **at least three layers** so it reads as a drawn subject, not a blob: (1) a main silhouette — a big disc, ring or block; (2) a second magenta structure that makes it a *thing* — teeth or rays around the rim (a thick dashed ring), spokes, a skyline of arches or blocks along the poster's bottom edge, a bar running off the edge; (3) texture — a halftone field inside or beside the silhouette, plus two or three orange holes or rings cut into the magenta. A bare disc with dots is the short band's picture; on a tall poster it is not enough.
- **Lines**: two Poster Lines, white, 14pt from the left edge, starting at the poster's top. They may overlap the picture a little (overprinting) but must not wrap or be clipped: choose words of 3–6 letters from the product's own vocabulary — a name, a state, a verb.
- **Footer**: bottom-left, 20pt from the left and bottom: the Action Disc, 12pt gap, then a two-line Poster Caption in ink (15pt 600 over 13pt 400). Small type on orange is always ink, never white.
- **Use it for** the one thing the screen is about right now: today's session, the current plan, the featured item, the present condition. **Not for** lists of options or forms. One poster per screen (hard rule); a pure data screen may have none.

### Poster Band (short)
- Full-bleed, 132pt tall, flat orange, square. Two Band Lines in **ink** (64pt), 16pt from the left. Picture: a single halftone disc in magenta, radius ~0.8 × band height, low in the right corner and half cropped. No disc, no caption.
- **Use it for** the title strip of a list or library screen. **Not for** a screen that already has a tall poster. (A list screen may show no sky at all; that is fine.)

### Action Disc
- 72pt circle, white `#FFFFFF`, no border, no shadow; one Disc Word centred in ink (23pt slanted caps, 2–5 letters: GO, START, PLAY, ADD, MAP).
- Lives on a poster; off a poster (see Buttons) it inverts to ink with a white word. One per screen; not for long labels.

### Glyph Disc
- 40pt circle, black at 30% opacity, white 15pt semibold glyph. Sits on a poster — typically back at top-left and one utility at top-right of a detail poster, 20pt from the edges.
- On the white page the same control is a 40pt circle with a 1pt hairline outline and an ink glyph.

### Screen Header
- One row: Screen Title (24pt 500) left, a 13pt grey remark right (date, count, range) on the same baseline. 20pt side margins, 10pt above, 14pt below. No bar fill, no centred title, no large collapsing title.
- A trailing glyph (settings, add) may replace the remark: 22pt ink, bare.

### Segmented Control
- A capsule outlined with 1pt hairline, 3pt inner padding, equal segments 32pt tall. Selected segment: sky `#45C8F7` capsule, label 14pt 600 ink. Others: no fill, 14pt 400 grey.
- Spans the content width (20pt margins), directly under the header, 16pt above whatever follows.
- **Use it for** 2–4 scopes of the same view (period, unit, category). **Not for** navigation between different screens — that is the tab bar.

### Hero Figure
- The slanted figure at 104–128pt in Text colour, left edge on the 20pt margin, sitting directly on the white ground; Hero Label (26pt 400 grey) tucked under it. Leave 14–18pt of white between the tops of the digits and whatever is above (a poster's bottom edge, the segments) — close, but the figure never touches or overlaps the poster.
- **Use it for** the screen's one summary number: a total, a current reading, a score, a balance, a count-down. Keep it to 2–5 characters; unit words go in the label, phrased the way the product would say it ("Kilometres this month", "Hours slept", "Feels warmer than yesterday").
- **Not for** a second number on the same screen, and never inside a tile, ring or coloured block.

### Stat Trio
- A hairline across the content width (14pt below the hero label), then 8pt, then three equal columns (12pt gaps): Small Figure 36pt over a 13pt grey label, both left-aligned in their column.
- **Use it for** the 2–4 supporting numbers of the hero figure. **Not for** anything that needs a sentence; labels are two or three words.

### Section Band
- Full-width (edge to edge) strip, 36pt tall, `#F7F7F7`; Band Head left (13pt 600 caps, +0.8), a 13pt grey remark right; 20pt side padding.
- **Use it for** naming a group of rows. It replaces cards and inset grouped lists: a band, then rows on white. Every run of figure rows starts under a band — if space is short, keep the band and let the last row be cut by the tab bar. Not a button, no chevron.

### Figure Row (the list row)
- 72–88pt tall, 20pt side padding, three zones:
  - **Lead**, a fixed 92pt column: Row Figure (46pt slanted, which may carry a one-glyph sign such as `°` or `%`) with an optional 13pt grey unit word on its baseline, 3pt after it.
  - **Middle**: Row Title (16pt 500, one line) over a 13pt grey facts line with " · " separators.
  - **Trail**, right-aligned: a Tag over a 12pt grey note, 5pt apart.
- Rows are separated by a hairline that starts at the 20pt margin and runs to the right screen edge; none after the last row of a group.
- **Use it for** any list whose items have one defining number: distance, minutes, temperature, price, count, score, time of day ("14:00" fits at 38pt). The lead figure is the item's identity — no thumbnails, no avatars, no leading icons competing with it.
- If the items have no number, drop the lead column and keep title + facts + trail at 64pt; do not invent a number.

### Tag
- Chip `#E5E5E5`, 3pt radius, padding 6pt × 3pt, 11pt 500 caps +0.6 in Text colour. One word. Grey only — a tag is never orange, magenta or sky, and categories are not colour-coded.

### Bar Chart
- Bars: flat sky `#45C8F7`, **square tops and bottoms**, each 62% of its slot wide, evenly spread across the plot.
- Gridlines: 1pt hairlines at two or three round values (e.g. 0 / 200 / 400), their numbers in 11pt grey in a 34pt gutter on the **right**. When the values live in a narrow range (temperatures, weights, prices), start the scale near the lowest value instead of zero so the bars differ visibly — the tallest bar should be at least twice the shortest.
- X labels: 11pt grey, centred under bars, 13pt below the baseline; the current slot's label is 600 Text. With more than eight bars, label every second to fourth.
- **Average rule**: one dotted ink line across the plot (round dots, 1.5pt, 5pt apart) with an 11pt 500 ink label sitting just above its right end ("290 a month"); if a gridline is in the way, put the label just below the rule instead.
- Heights: ~230pt as a screen's main chart, ~104pt as a small chart under a 13pt grey caption.
- **Use it for** any series over time or over items. All bars are sky; the current one is marked by its bold label, not a different colour. No rounded caps, gradient fills or value bubbles. If a trend line is truly needed: a 2.5pt sky polyline with straight segments on the same gridlines, no area fill.

### Record Row
- 58pt tall, hairline above each row, content width: Row Title (16pt 500) over 13pt grey detail on the left; on the right a Small Figure (34pt slanted) with a 13pt grey unit on its baseline, 4pt after.
- **Use it for** named results: bests, totals, per-day highs and lows, account lines. The mirror image of the Figure Row — name first, number last.

### Fact Row
- 40pt tall, hairline above; 14pt grey label left, 14pt 500 Text value right. For plain text facts and settings values. No slant here.

### Buttons (the samples only show the discs; when the product needs more)
- **Primary, off-poster**: an ink `#111111` capsule, 52pt tall, content width, label in the slanted voice — 20pt caps, white. One per screen. Or, as a floating action: a 64pt ink disc with a white Disc Word (or a white 24pt glyph), bottom-right, 20pt from the edge, 12pt above the tab bar. No shadow.
- **Secondary**: hairline-outlined capsule, 44pt tall, 15pt 500 ink label, optional 18pt ink glyph before it. A row of two or three of these (8pt gaps, equal widths) is the style's "quick actions".
- **Text action**: 14pt 500 ink with a 1pt ink underline. No coloured links.

### Tab Bar
- A floating capsule, 20pt from the screen edges and ~8pt above the home indicator, 60pt tall, white with a 1pt hairline outline (system chrome may add a very soft shadow, `rgba(0,0,0,0.08) 0 4px 16px` — the only shadow in the style).
- 3–5 equal slots: a solid-looking ink glyph (22pt) over a 10pt 600 ink label. Use the icon set's filled variants; with a stroke-only set keep the outline at 2.25pt stroke rather than flood-filling shapes into blobs. Selected slot: a Chip-grey `#E5E5E5` capsule behind glyph and label, 4pt inside the bar. Unselected slots are the same ink — the pill alone marks selection. Never sky, orange or magenta.
- Pushed detail screens have no tab bar; content runs to the bottom.

### Inputs & Small Controls
- **Field**: Band `#F7F7F7` capsule, 44pt, 16pt side padding, 15pt Text, placeholder Tertiary; focus adds a 1pt ink outline.
- **Toggle**: track Chip-grey off, sky on; white knob.
- **Progress**: an 8pt-tall square-ended bar, Chip-grey track, sky fill, the ratio stated as a Small Figure beside it. No rings, no gauges.
- **Icons**: filled or 2–2.25pt-stroke glyphs in ink, 20–22pt, bare on white (no tinted squares behind them). Icons are rare: rows lead with figures, not icons.

## 5. Layout Principles

### Spacing System
- Base unit 4pt; common steps 2, 4, 8, 12, 14, 16, 20.
- Page margin 20pt for everything on white. Posters, poster bands and section bands ignore it and run edge to edge; their inner text starts at 14–20pt.

### Screen Archetypes (sample defaults)
1. **Poster home** — header → segments → tall poster (lines, picture, action disc + caption) → hero figure + label → hairline → stat trio → tab bar.
2. **Library** — header → poster band → section band → figure rows → section band → figure rows → tab bar.
3. **Totals** — header → segments → hero figure + label → main bar chart → record rows → tab bar. No poster.
4. **Detail** — tall poster from the top edge (glyph discs, lines, action disc + caption) → hero figure + label → hairline → stat trio → caption + small bar chart → fact rows. No tab bar.

### Composing a Typical Home Screen
For a home that needs *a summary number, a small chart, quick actions, a recent list and tabs*, stack top to bottom:
1. **Screen Header** — title left, date or range right.
2. **Segmented Control** if the summary has scopes (today / week / month); otherwise skip it.
3. **Tall Poster**, at the low end of its height range here (see section 8) so the rest fits: two caps lines naming the current state or next thing, a magenta picture of the subject, and the **Action Disc** with the main quick action plus its two-line caption.
4. **Hero Figure + label** — the summary number.
5. **Hairline + Stat Trio** — three supporting numbers.
6. **Small Bar Chart** (104pt) under a 13pt grey caption — the recent series, with its dotted average.
7. Optional row of two or three **secondary capsules** for further quick actions.
8. **Section Band** ("RECENT" + a grey remark) and two or three **Figure Rows**; the page scrolls, and the last visible row may be cut by the tab bar.
9. **Tab Bar** floating at the bottom.

This is a scrolling page: on a 393pt phone the first viewport holds steps 1–5 and the start of the next block above the tab bar, and that is enough. Use the pieces the product needs; drop steps 2, 6 or 7 before shrinking anything. Never turn the summary into a grid of tiles, and never add a second poster or a second hero figure to cover more ground.

### Whitespace Philosophy
- **Loud block, quiet sheet.** The poster is dense and saturated; the white part is sparse. Do not tint, box or decorate the white to "balance" it — if a screen looks empty, add rows or a taller chart, not padding.
- **Big things sit close.** Poster lines nearly touch each other and may overlap the picture; the hero label tucks under its figure. Air goes between groups, not inside them.

### Border Radius Scale
- Square (0pt): posters, bands, chart and progress bars, pictures · Tag (3pt): tags only · Full: segmented control, capsule buttons, fields, tab bar, their pills, all discs
- Nothing in between — no 8, 12, 16 or 24pt rounded rectangles (hard rule)

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow, no border | Ground, posters, bands, rows, charts, figures, discs |
| Outline | 1pt hairline `#E4E4E4` | Segmented control, secondary capsules, white-page glyph discs, tab bar |
| Overprint | One flat ink drawn over another | Poster picture layers, white lines over magenta, dark glyph discs on orange |
| Chrome | `rgba(0,0,0,0.08) 0 4px 16px`, optional | The floating tab bar only |

**Depth philosophy**: this is print. Layers are stacked inks, not floating surfaces: no drop shadows on content, no glass or blur, no gradients (the halftone field is the only "gradient", and it is one flat ink).

### Motion
- Fast and direct, 150–220ms ease-out: the segment pill slides, bars grow from the baseline once, the hero figure may tick up to its value. Nothing bounces. Pressed discs and capsules scale to 0.96 with no colour change.

## 7. Do's and Don'ts

### Do
- Give each screen one loud thing: a poster, or (on a pure data screen) the hero figure over a tall sky chart
- Print posters in exactly two inks — flat orange field, magenta silhouette with halftone dots — and crop the picture by the edge
- Set poster lines in white slanted heavy caps: two short lines, stacked tight
- Set every key number in the slanted heavy compressed face with a small grey upright label under it
- Lead list rows with a 46pt slanted figure; end them with a grey tag and a grey note
- Use sky `#45C8F7` for bars and the selected segment, with ink text on it
- Divide with full-width `#F7F7F7` bands and 1pt hairlines; keep to three radii: 0, 3pt, full; put the primary action in a disc with one slanted word
- When the product needs a control the samples lack (tabs, a floating action, a field, progress), build it from section 4

### Don't
- Don't use orange or magenta outside a poster — not on buttons, tabs, tags, icons, links, bars or text
- Don't blend the two inks into a gradient, add a third poster colour, or put a photograph in a poster
- Don't show two posters on one screen, round a poster's corners, or inset it from the screen edges
- Don't set key figures upright, regular-width, rounded or monospaced; don't slant ordinary labels and titles
- Don't put figures in cards, tiles, rings or coloured blocks; no grids of stat tiles
- Don't add shadows, glass, blur or glows to content; don't use 8–24pt rounded rectangles
- Don't colour-code categories or states; don't round bar tops, grade bar fills, or colour the current bar differently
- Don't print small text in white on orange; don't let poster lines wrap, shrink or get clipped
- Don't leave a screen as a poster plus empty white: the white part always carries the hero figure and its supporting numbers or rows

## 8. Responsive Behavior

### Device Sizes
| Device | Width | Key Changes |
|--------|-------|-------------|
| iPhone SE / mini | 375pt | Poster lines 92pt, band lines 54pt, hero figure 96pt, hero label 22pt; figure-row lead column 80pt; tall poster 260–300pt |
| iPhone 17 / 17 Pro | 393–402pt | Poster lines 100pt, band lines 58pt, hero figure 104–112pt, hero label 24pt; figure-row lead column 84pt; tall poster 280–340pt |
| iPhone Pro Max / Plus | 430–440pt | Reference: poster lines 108–116pt, band lines 64pt, hero figure 120–128pt, hero label 26pt; tall poster 300–380pt |

### Safe Area Handling
- Top: on a detail screen the poster's orange fills the status-bar area; on root screens white runs under it. Status-bar content is dark everywhere in light mode.
- Bottom: content scrolls under the floating tab bar (80pt of end padding); detail screens end just above the home indicator.

## 9. Agent Prompt Guide

### Quick Color Reference
- Ground `#FFFFFF` · Band `#F7F7F7` · Chip `#E5E5E5` · Hairline `#E4E4E4` · Text `#111111` · Secondary `#757575` · Tertiary `#B2B2B2`
- Poster only: orange `#FF4400`, magenta `#FC20A5`; on it, big lines `#FFFFFF`, small type and disc word `#111111`, disc `#FFFFFF`, glyph disc `rgba(0,0,0,0.3)`
- Sky `#45C8F7` — bars and selected segment only

### Example Component Prompt
- "Build a Duotone Slant tall poster: a full-width, square-cornered block of flat `#FF4400`, 320pt tall, clipped. Picture in `#FC20A5`: a circle 240pt across whose centre is 50pt inside the right edge, ringed by a thick dashed outline (rays), with a 45°-rotated grid of `#FF4400` dots inside it at 9pt pitch, radius growing from 0 at upper-left to 4pt at lower-right, and a row of magenta blocks along the bottom-right edge. Over it, 14pt from the left and starting at the top: two lines of white ALL-CAPS in a heavy compressed sans sheared −10° at 104pt, line pitch 0.9. Bottom-left, 20pt in: a 72pt white circle with a 23pt slanted ink word, 12pt gap, then two ink lines (15pt semibold over 13pt regular)."

### Iteration Guide
1. The page is white with black-and-grey type; the only saturated area is one orange poster
2. Poster = flat `#FF4400`, edge to edge, square; layered magenta `#FC20A5` silhouette with halftone dots, cropped by the edge; two white slanted caps lines; white action disc bottom-left
3. Orange and magenta never leave the poster; sky `#45C8F7` is only bars and the selected segment
4. Every key number is heavy, compressed and sheared 10°; its label is small, grey, upright, underneath
5. One hero figure per screen, clear of the poster above it; row figures 46pt; small figures 36pt
6. Radii: 0, 3pt or full — if you see a 12pt rounded card, remove it
7. Groups are named by full-width `#F7F7F7` bands; rows are split by hairlines; nothing is boxed
8. Charts: square sky bars, hairline grid with right-hand numbers, one dotted ink average
9. Missing a control? Capsule for controls, disc for actions, ink for fills — never a new colour, never a shadow
