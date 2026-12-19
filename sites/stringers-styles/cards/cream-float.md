---
version: alpha
name: Cream Float
description: "A light mobile style: cream graph-paper canvas with a lilac-pink haze at the foot, flat white tiles, one electric ultramarine for the title, links, round buttons and one big content block, and exactly one white surface per screen floating on a wide soft shadow across the edge of the content. Bottom controls are full capsules. Font: SF Pro (PingFang SC for Chinese)."
colors:
  primary: "#2B2BE8"
  on-primary: "#FFFFFF"
  primary-deep: "#1E1EBE"
  primary-deeper: "#17179A"
  primary-mid: "#5C5CF2"
  primary-soft: "#B9BCF5"
  primary-tint: "#D5D5FB"
  spot-yellow: "#FACC15"
  chip-red: "#F0453A"
  chip-orange: "#F59E0B"
  chip-violet: "#A855F7"
  light: { canvas: "#F5F4E1", grid: "#ECEAD2", haze-a: "#D8DCEC", haze-b: "#F0DFE3", surface: "#FFFFFF", ink: "#1F1E22", ink-2: "#5C5B66", ink-3: "#9C9BA8" }
  dark: { canvas: "#2B282C", grid: "#333036", haze-a: "#504F59", haze-b: "#47434D", surface: "#3A383D", ink: "#F4F3F6", ink-2: "#B2B0C4", ink-3: "#838297", primary: "#7C7CFF", on-primary: "#14131A" }
typography:
  hero-figure: { fontSize: 56px, fontWeight: 600, lineHeight: 1.0, letterSpacing: -1px }
  screen-title: { fontSize: 22px, fontWeight: 600, lineHeight: 1.2 }
  card-title: { fontSize: 20px, fontWeight: 600, lineHeight: 1.2 }
  label: { fontSize: 17px, fontWeight: 500, lineHeight: 1.25 }
  value: { fontSize: 17px, fontWeight: 400, lineHeight: 1.25 }
  body: { fontSize: 16px, fontWeight: 400, lineHeight: 1.45 }
  section: { fontSize: 15px, fontWeight: 500, lineHeight: 1.3 }
  meta: { fontSize: 13px, fontWeight: 400, lineHeight: 1.3 }
  eyebrow: { fontSize: 12px, fontWeight: 600, lineHeight: 1.2, letterSpacing: 1.4px }
rounded: { chip: 8px, thumb: 16px, tile: 22px, float: 26px, full: 9999px }
spacing: { grid-pitch: 24px, margin: 20px, text-margin: 26px, float-inset: 36px, tile-gap: 12px, chip-row: 52px, plain-row: 40px, capsule: 56px }
---

# Design System: Cream Float (mobile)

All dimensions are points (front-matter `px` = pt) on a 393–440pt-wide phone. This file describes a *style*: the reference screens' subject matter, labels and numbers are not part of it — carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Cream Float looks like a sheet of pale graph paper with a few light objects resting on it. The canvas is a warm cream (`#F5F4E1`) ruled with a square grid so faint you only notice it in the empty areas, and the bottom third of every screen dissolves into a pale lilac-to-pink haze. On this paper sit flat white pieces — tiles, a capsule, a round button — with no borders and no shadows; white against cream is all the separation they need.

Against that quiet ground the style spends one loud colour, an electric ultramarine (`#2B2BE8`), in two doses. In *small* doses it is the interactive ink — the centred screen title, the text links, the round action button, the one filled capsule. In *one large* dose it is the **hero block**: a big flat ultramarine tile (22pt corners) carrying the screen's main content — a picture, a map, a diagram, a headline number with its chart — drawn in flat shapes from the ultramarine family with a single yellow dot as the warm spot. Roughly a third of a typical screen is ultramarine; that saturated slab on cream is what makes the style recognisable.

The signature move is the **float**. Each screen has exactly one white surface that leaves the paper: a 26pt-radius card (or a full capsule) on a wide, soft, neutral shadow. It holds the one thing that matters right now and sits *across the lower edge* of the hero block, half on the ultramarine, half on the cream. Nothing else casts a shadow.

Type is the system grotesk at modest sizes (12–22pt), medium and semibold, never bold. Bottom controls are 56pt full capsules.

**Key Characteristics:**
- Cream canvas `#F5F4E1` + 24pt square grid in `#ECEAD2` + lilac→pink haze over the bottom 280pt
- Flat white (`#FFFFFF`) tiles and capsules — no borders, no dividers, no shadows
- Exactly **one** floating white surface per screen: radius 26 (or capsule), shadow `0 10px 30px rgba(0,0,0,0.12)`, overlapping the lower edge of the content by 56–70pt and inset 36pt
- One accent, ultramarine `#2B2BE8`: centred 22pt title, links, round action buttons, one filled capsule, one hero block
- A large flat ultramarine hero block (radius 22) per screen, drawn with its own tints and one yellow `#FACC15` dot
- Radius ladder 8 → 16 → 22 → 26 → capsule; SF Pro at 400 / 500 / 600 only
- Small saturated icon chips (red / orange / yellow / violet, 28pt, radius 8) — only inside the floating card
- Bottom of the screen is a single row of 56pt capsules and circles, never a full-width opaque bar

### What is fixed and what flexes
**Fixed (this is the style):** the canvas with grid and haze, the ink ramp, ultramarine as the only UI accent, flat white surfaces, the single float and its shadow, the radius ladder, capsule controls, chip colours only inside the float, the type sizes and weights.
**Flexes (how the reference screens happened to be built):** which components a screen uses, a hero picture or a hero number, an input capsule or a tab capsule at the bottom, how many rows a card has. The reference screens have no tab bar, no big numerals and no toggles; that is a fact about those screens, not a prohibition — sections 4 and 5 say how to draw such things in this language when the product needs them.

## 2. Color Palette & Roles

### Accent (the only UI colour)
- **Ultramarine** (`#2B2BE8`): screen title, text links, the "current" state of a meta line, round action buttons, the primary capsule, chart fills, the hero block ground.
- **On Ultramarine** (`#FFFFFF`): glyphs and labels on ultramarine.
- Pressed: opacity 0.85. Disabled: `#B9BCF5` fill with white label.

### Ultramarine family (inside hero blocks, thumbnails and charts only)
| Name | Hex | Use |
|------|-----|-----|
| Deep | `#1E1EBE` | large shapes a step darker than the ground |
| Deeper | `#17179A` | ground strip / base band at the bottom of a block, darkest shapes |
| Mid | `#5C5CF2` | lighter shapes, a second chart series |
| Soft | `#B9BCF5` | pale shapes, dotted connector lines, resting chart marks on white |
| Tint | `#D5D5FB` | secondary text on ultramarine, unplayed/remaining marks, pale grounds |

### Canvas & Surfaces (Light)
- **Cream Canvas** (`#F5F4E1`): every screen, edge to edge.
- **Grid** (`#ECEAD2`): 1pt lines every 24pt, both directions, first line 12pt from the edge. It must stay barely visible.
- **Haze** (`#D8DCEC` → `#F0DFE3`, left to right): fills the bottom 280pt of the canvas, fading from transparent at its top to 90% at the screen bottom. It lies over the grid. Canvas only — never on a card or control, never a hard-edged band (without a gradient primitive, stack 8–10 thin bands of rising opacity).
- **Surface White** (`#FFFFFF`): tiles, capsules, round buttons, the floating card.

### Text
- **Ink** (`#1F1E22`): labels, names, line icons.
- **Ink 2** (`#5C5B66`): values, subtitles, meta lines, body paragraphs, placeholders.
- **Ink 3** (`#9C9BA8`): leading index numbers, tiny chevrons, labels of inactive areas.
- On ultramarine: `#FFFFFF` primary, Tint `#D5D5FB` secondary.

### Icon chips (inside the floating card only)
Red `#F0453A`, Orange `#F59E0B`, Yellow `#FACC15`, Violet `#A855F7`. White glyph on each, except yellow which takes an Ink `#1F1E22` glyph. One colour per row, no colour twice in a card, in that order. They tell rows apart; they are not status colours.

### Warm spot
- **Yellow** (`#FACC15`) once per hero block: the sun in a picture, the current node on a map, the current bar in a chart. A tiny red `#F0453A` mark is allowed inside illustrations only.

### Dark
See the front matter (`colors.dark`): charcoal canvas `#2B282C`, surfaces `#3A383D`, ultramarine lifts to `#7C7CFF`. Same rules.

### Semantic
No green/red status system. "Done" is Ink 2 text or a white node; "current" is ultramarine text or the yellow spot; errors are 13pt `#F0453A` text under the field.

## 3. Typography Rules

### Font Family
- **Latin and digits**: SF Pro (the system font); fallback `-apple-system, system-ui, Roboto, sans-serif`. No rounded, serif, mono or condensed faces.
- **Chinese**: SF Pro has no Chinese glyphs — set Chinese in **PingFang SC** at the same sizes (Semibold for 600, Medium for 500, Regular for 400). No letter-spacing on Chinese; the eyebrow's tracking and uppercase apply to Latin only.
- **Digits**: tabular (monospaced-digit) figures for times, counts, index numbers and chart labels; proportional for the hero figure.

### Hierarchy

| Role | Size | Weight | Colour | Notes |
|------|------|--------|--------|-------|
| Hero figure | 56pt | 600 | `#FFFFFF` | Only on a hero block; tracking −1; unit beside it 17pt 500 `#D5D5FB` |
| Screen title | 22pt | 600 | `#2B2BE8` | Centred between two glyphs, one line |
| Card title | 20pt | 600 | `#1F1E22` | The headline of the floating card |
| Label | 17pt | 500 | `#1F1E22` | Row labels, tile names, plain-row titles |
| Value | 17pt | 400 | `#5C5B66` | Trailing value in a chip row |
| Button | 17pt | 600 | `#FFFFFF` | Primary capsule |
| Placeholder | 17pt | 500 | `#5C5B66` | Input capsule |
| Body | 16pt | 400 | `#5C5B66` | Paragraphs, line height 1.45 |
| Section head / link | 15pt | 500 | `#1F1E22` / `#2B2BE8` | One line: head left, link right |
| Row lead / trail | 15pt | 500 / 400 | `#9C9BA8` / `#5C5B66` | Index number / trailing fact of a plain row |
| Meta | 13pt | 400 | `#5C5B66` | Subtitles, tile meta, chart labels; 500 + ultramarine when it marks the current item |
| Eyebrow | 12pt | 600 | `#D5D5FB` | Uppercase, tracking 1.4, on hero blocks only |

### Principles
- **Small and even.** Interface text is 12–22pt. The only large type is a hero figure on an ultramarine block.
- **Three weights**: 400 for values and prose, 500 for labels, 600 for titles and buttons. No 700+.
- **The title is the colour.** Only the screen title is ultramarine; section heads are small (15pt) Ink.
- **Meta lines are dot-joined**: facts on one 13pt line separated by a spaced middle dot (`A  ·  B  ·  C`).
- **Sentence case** everywhere except the eyebrow.

## 4. Component Stylings

Sizes are exact; content is yours. Components marked *(extension)* are not in the reference screens; they are how this language draws that need.

### Buttons

**Round Action Button** — the primary action of a card or capsule (play, send, start, add).
- Circle, 50pt in a floating card, 38pt inside a capsule; fill `#2B2BE8`; white filled glyph (18pt in 50, 14–16pt in 38), weight semibold
- Flat. One per container. Not for navigation or secondary actions.

**Primary Capsule** — the one committed action of a screen ("Start", "Save", "Continue").
- Full capsule, 56pt tall, fill `#2B2BE8`, flat; white 15pt filled glyph + 8pt gap + label 17pt 600, centred
- Lives in the bottom row. At most one per screen. Not inside the floating card.

**Round Surface Button** — a secondary action beside the primary capsule (save, share, filter).
- 56pt white circle, flat, 18pt regular line glyph in Ink; 10pt gap from the capsule

**Text Link** — 15pt 500 `#2B2BE8`, no underline, no chevron. Used at the right end of a section head ("See all"). Not for destructive or primary actions.

**Icon Button** — 20pt regular-weight line glyph in Ink, 44pt hit area, no background. Top heading corners; a quiet trailing action in a card (Ink 2, 21pt).

### Core Atoms

**Icon Chip** — 28pt rounded square, radius 8, one of the four chip colours, 14pt semibold filled glyph (white; Ink on yellow). Only inside the floating card, at the start of a chip row.

**Number Badge** — 30pt white circle with a 15pt 600 ultramarine number; pinned top-right inside a hero block to say "which one this is". Pair it with an Eyebrow at top-left on the same line.

**Node Marker** — a 24pt circle with a 12pt 600 tabular number, for steps, stops, days or stages laid out on a block or along a line. States: *done* white fill + ultramarine number; *current* yellow `#FACC15` 26pt disc inside a 34pt white ring, Ink number; *upcoming (on ultramarine)* ultramarine fill, 1.5pt `#D5D5FB` stroke, white number; *upcoming (on white/cream)* white fill, 1.5pt `#9C9BA8` stroke, Ink 2 number. Connect markers with a dotted line: round dots, 2.5pt, 7pt apart, `#B9BCF5`.

**Tag** *(extension)*: capsule, 24pt tall, 10pt side padding, fill `#D5D5FB`, text 12pt 600 `#2B2BE8`. On an ultramarine block: white fill, ultramarine text. Don't use chip colours for tags.

**Toggle** *(extension)*: system switch shape, on-colour `#2B2BE8`, replacing the row's value.

### Navigation

**Top Heading**
- Row: 44pt icon button at each end (8pt from the screen edges), screen title centred between them; under it, 2pt gap, one centred Meta line as subtitle
- Leading glyph: menu on root screens, a back chevron on pushed screens. Trailing glyph: the one screen-level action.
- Transparent over the canvas; no bar fill, no hairline; about 70pt tall. On every screen: the title names the section or item, the subtitle carries context (date, count, position).

**Bottom Row** — one row docked 6pt above the bottom safe area, 20pt side margins, 56pt tall. Always capsules and circles on the bare canvas; never a full-width opaque bar. Content scrolls behind it. Pick one form per screen:
- *Input capsule* — white capsule; 20pt leading padding, 18pt line glyph in Ink 2, 10pt gap, placeholder; a 38pt round action button 9pt from the trailing edge. For search, quick entry, "ask" fields.
- *Status capsule* — white capsule; a 38pt round action button 9pt from the leading edge, 12pt gap, title in Label, then a tabular 15pt Ink 2 value and a 17pt line glyph, 20pt trailing padding. For a running timer, playback, an active session, a cart summary.
- *Action row* — primary capsule filling the width + one round surface button. For detail screens with one commitment.
- *Tab capsule* *(extension, for 3–5 top-level sections)*: a white capsule holding evenly spaced 44pt slots; inactive tabs are 22pt regular line glyphs in Ink 2 with no labels; the active tab is a 44pt ultramarine circle with a white glyph (or, with labels, an ultramarine capsule 44pt tall with glyph + 15pt 600 white label, 16pt side padding). 6pt inner padding at both ends.
- *Tab capsule + floating action* — when the product also needs an "add / start" button: the tab capsule shrinks and a 56pt ultramarine circle with a 22pt white glyph sits at the trailing end, 10pt gap. Keep the bottom row identical on every tab; do not hover a button over the content in the corner.

The bottom row is flat white when the screen already has a floating card. On a screen with no floating card (a pure grid or list), the bottom capsule becomes the screen's one float and takes the shadow (a circle beside it stays flat).

### Cards & Tiles

**Hero Block** — the screen's main content, as one big flat ultramarine tile.
- Radius 22, 20pt side margins, exactly 14pt below the top heading; flat, no border. Its height is flexible: it takes whatever the other bands leave — typically 36–45% of the screen (300–340pt on a home screen, 150–190pt as the compact summary on top of a list).
- Inside, top line (centred 40pt below the block's top): Eyebrow at left (22pt in), Number Badge or a white Tag at right (22pt in) — both optional.
- Drawn flat with the ultramarine family, white, lilac `#D8DCEC`, pink `#F0DFE3` and one yellow spot: big simple geometry (arches, circles, steps, stripes, beams), no outlines, no gradients. A `#17179A` base band across the bottom anchors a picture or a chart (26pt, plus the float's overlap); a compact block holding only a node map or a figure has none.
- A hero block is a picture even when it only carries data: put one or two big flat shapes behind the figure or chart — a Deep `#1E1EBE` round-headed arch or circle bleeding off an edge, a diagonal slab one step darker (`#2424D2`) — so it never reads as a plain coloured rectangle. Keep these shapes behind the upper half, clear of chart bars.
- Keep the bottom 70pt free of anything important when a floating card covers it.
- **Use for** a cover picture, a map or plan, a diagram, or the headline number (Hero Figure + a small chart, see Data). Real photographs may replace the drawing.
- **Not for** lists, forms, paragraphs or more than one number. One hero block per screen.
- A screen whose content is a diagram of several regions may split the block into separate tiles on the canvas (radius 16, 12pt gaps): active regions ultramarine with `#D5D5FB` 12pt labels, inactive ones white with Ink 3 labels.

**Floating Card** — the one elevated surface.
- White, radius 26, shadow `0 10px 30px rgba(0,0,0,0.12)`, no border
- When it follows a hero block: inset 36pt from the screen edges and pulled up 56–70pt over the block's lower edge. When it follows open content (a diagram on the canvas): inset 20pt, 18pt below it, no overlap.
- Two bodies:
  - *Now card* — padding 16 top / 18 sides / 14 bottom. Row: 50pt round action button, 14pt gap, card title + Meta subtitle (2pt apart), trailing 21pt line glyph in Ink 2. Then, 10pt below, a 30pt-tall slot holding micro-bars (full height) or a progress strip (6pt, vertically centred), then a row with two tabular Meta labels at the ends. **Use for** the thing in progress or next up: a session, a track, a task, a delivery, a booking.
  - *Fact card* — padding 8 top/bottom, 18 sides; 3 or 4 chip rows, no dividers. **Use for** the few facts or settings that matter on this screen.
- **Not for** long lists (more than 4 rows), paragraphs, or stacking — never two floating cards, never a card inside a card.

**Tile** — a flat white container for one item with a picture.
- White, radius 22, flat; padding 8 (14 at the bottom). Thumbnail on top: radius 16, full tile width, 80–110pt tall. Name in Label, 10pt below, inset a further 6pt; Meta line 2pt under it.
- The current item's meta line turns ultramarine 500; nothing else on the tile changes.
- **Tile grid**: two columns, 12pt gaps, 20pt margins; the right column starts 30pt lower and thumbnail heights vary slightly, so the columns never line up.
- Thumbnails without real images are small flat posters in the hero-block drawing language — two to four shapes (a circle, an arch, stripes, steps, a bar) — each on a different ground (`#D5D5FB`, `#D8DCEC`, `#F0DFE3`, `#2B2BE8`, `#1E1EBE`). Vary the grounds from tile to tile; a column of identical squares is wrong.
- State lives in the meta line, not in the container: a finished item ends its meta with a word (`  ·  Done`), the current one is ultramarine. Tiles never dim, strike through or change fill.
- **Use for** browsable collections of things with a look. **Not for** stats (no "KPI tiles") or text-only items.

**Row Tile** *(extension; a tile laid on its side for vertical lists)*: white, radius 22, flat, 8pt padding, 12pt gaps between tiles, 20pt margins. Leading thumbnail 56pt square, radius 16: by default a mini poster as above hinting at the item's kind (two or three shapes); when items differ only by date or index, a family-colour square with a 17pt 600 number or glyph (white on `#2B2BE8` / `#1E1EBE`, ultramarine on `#D5D5FB` / `#D8DCEC` / `#F0DFE3`); grounds varied down the list; the current item's thumbnail may carry the yellow spot. 12pt gap; name in Label over a Meta line; trailing 15pt Ink 2 fact, 14pt from the edge. States as for tiles. **Use for** lists whose items deserve a container — plans, sessions, orders, files. As many as fit; the last may run under the bottom row.

### Lists

**Chip Row** (inside the floating card only) — 52pt tall: icon chip, 12pt gap, Label, flexible space, Value right-aligned, 12pt up-down chevron pair in Ink 3. No dividers. The chevron pair means "tap to change/open"; drop it for read-only facts, swap value + chevrons for a toggle when the row is a switch.

**Plain Row** (on the canvas) — 40pt tall, 26pt side margins, no chip, no divider, no background: a 38pt-wide lead in 15pt 500 tabular Ink 3 (an index, a time, a date), the title in Label, a trailing 15pt Ink 2 fact. **Use for** short supporting lists under the float — up next, recent, related; 3 to 5 rows. For more or richer items, use Row Tiles.

**Section Head** — one line at 26pt margins: 15pt 500 Ink at left; at right a Text Link, or a summary fact in the same ultramarine style (a total, a count). 20pt above it, 4–10pt below. Always small; never a big bold heading.

**Paragraph** — Body 16pt Ink 2, 26pt margins, directly on the canvas under a section head; no card around prose.

### Data

**Hero Figure** *(extension)* — on a hero block: Eyebrow at the top ("THIS WEEK"), then the figure 56pt 600 white with a 17pt 500 `#D5D5FB` unit on the same baseline, one Meta line in `#D5D5FB` beneath. One per screen; never a big number directly on the cream.

**Bar Chart** — on a hero block: 5–12 bars, 10–14pt wide, fully rounded ends, resting bars `#5C5CF2`, future/empty bars `#1E1EBE`, the current bar yellow `#FACC15` (or white); an empty slot is a 4pt stub in `#1E1EBE`; bars stand on the `#17179A` base band, and their 12pt 500 `#D5D5FB` labels sit in the band's top 26pt (make the band 26pt taller than the float's overlap). On white or cream: resting bars `#D5D5FB`, current bar `#2B2BE8`. No axes, no gridlines, no value labels on every bar.

**Micro-bars** — a 30pt-tall strip of 3pt-wide, fully rounded bars on a 6pt pitch with irregular heights; the elapsed part ultramarine, the rest `#D5D5FB`. Lives in the Now card. Use for elapsed/remaining of anything with texture (audio, pace, effort).

**Progress Strip** — a 6pt-tall capsule track `#D5D5FB` with an ultramarine fill; same place and labels as micro-bars.

**Proportion Band** — parts of a whole on the canvas: capsule segments 14pt tall, radius 7, 3pt gaps, widths proportional to share, all ultramarine at stepped opacity (largest 100%, then 62 / 42 / 28 / 18%). Under each segment, left-aligned: a 13pt 500 Ink label and a 13pt tabular Ink 2 value. Put a section head above it with the total as the link. Use instead of a pie or donut.

**Node Map** — node markers joined by the dotted line, best on a hero block or region tiles (on-ultramarine states; one yellow current node). Use for routes, multi-step plans, a week of days, stages.

### Input Fields
The input capsule in the bottom row is the style's field. A form field elsewhere is the same white 56pt capsule, flat, 20pt side padding, value in Label; focus adds a 2pt `#2B2BE8` ring.

## 5. Layout Principles

### Spacing System
- Screen margin 20pt for blocks, tiles, cards and capsules; **26pt for text and rows that sit directly on the canvas** (so bare text is optically inside the tiles' rounded corners); 36pt for a floating card that overlaps a hero block
- Gaps: 12pt between tiles; 14pt from top heading to first block; 20–24pt above a section head

### Screen Anatomy
Every reference screen is the same four bands, filling the device height:
1. **Top heading** — glyph, ultramarine title, glyph; grey subtitle.
2. **Content** — a hero block (or a tile grid, or region tiles) that absorbs the spare height.
3. **The float + a short tail** — the floating card across the content's lower edge, then at most one section head with 3 plain rows, a proportion band or one paragraph, on the bare canvas.
4. **Bottom row** — one capsule (plus at most one circle).

The content band is big. A screen that is mostly cream with a few small rows is wrong — enlarge the hero block or add tiles.

### Composing a Typical Home Screen
For a product home with a summary number, a small chart, quick actions, recent items and tabs:
1. **Top heading**: product or section name in ultramarine; subtitle = date or period (`Week 12  ·  Mar 18–24`); menu/profile glyph left, one action glyph right.
2. **Hero block**, 300–340pt tall: Eyebrow top-left, number badge or a white tag top-right; the Hero Figure with unit and one tint line; a Bar Chart (one bar per day, today in yellow) in the lower half, ending above the bottom 70pt.
3. **Floating Now card** overlapping the block by 60pt: round action button (the main quick action — start, add, resume), the next item's name as card title, a Meta subtitle, a progress strip with two end labels. If the product has several quick facts rather than one next thing, use a Fact card with 3 chip rows instead.
4. **Section head** ("Recent" + "See all" link) and **3 plain rows** (date or index lead, name, trailing fact).
5. **Bottom row**: Tab capsule; add the 56pt ultramarine circle beside it if "add / start" must be reachable from every tab. With no tabs, use an input or status capsule.

A list screen: top heading → a **compact hero block** (150–190pt) summarising the list — a Node Map of the stages, or a hero figure with a tag — → Row Tiles (or the staggered Tile grid when items have pictures) under one or two section heads → bottom row, which carries the float because nothing else does. The ultramarine mass of a list screen is that compact block plus the thumbnails; a list of white tiles on cream with no ultramarine block is too pale. A detail screen: top heading with back chevron → hero block → Fact card overlapping it → section head + paragraph → Action row.

### Whitespace Philosophy
- **Dense inside, loose outside**: tight 8pt padding and 40–52pt rows inside containers; the air is between pieces.
- **One of each**: one hero block, one float, one primary capsule, one yellow spot.

### Border Radius Scale
- 7–8pt: icon chips, band segments
- 16pt: thumbnails inside tiles, region tiles
- 22pt: tiles, row tiles, hero block
- 26pt: the floating card
- Capsule / circle: every bottom-row control, buttons, tags, node markers, bars
Inner radius is always smaller than its container's (16 inside 22). No square corners anywhere.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Paper | none | Canvas, grid, haze, text and rows on the canvas |
| Flat piece | none (white or ultramarine fill only) | Tiles, hero block, capsules, round buttons |
| Float | `0 10px 30px rgba(0,0,0,0.12)` | The one floating card or capsule per screen |

**Shadow philosophy**: the shadow is a pointer, not a texture. One per screen, neutral black, wide and soft; never tinted, never a tight 1–2pt "card" shadow, never on tiles in a grid. Everything else separates by fill contrast alone: no hairlines, no dividers, no glass.

**Motion** is quiet: the float rises 4pt on press (150ms); chart bars grow from their base (300ms).

## 7. Do's and Don'ts

### Do
- Give each screen an ultramarine mass — a large hero block, or on lists a compact block plus ultramarine-led thumbnails — about a third of a home or detail screen, a fifth of a list
- Float exactly one white surface, radius 26 or capsule, with `0 10px 30px rgba(0,0,0,0.12)`, and overlap it 56–70pt onto the hero block
- Build the bottom of the screen from 56pt capsules and circles on the bare canvas
- Draw pictures and charts as flat geometry in the ultramarine family with one yellow spot

### Don't
- Don't use white or grey as the canvas, or a grid that competes with content
- Don't add a second accent hue to the UI — chip colours are confined to the float, yellow is one spot per block; no gradients except the canvas haze
- Don't give tiles, capsules or buttons shadows or borders, and don't draw dividers between rows
- Don't stack floating cards or build a dashboard of white stat cards
- Don't set headings larger than 22pt on the cream, or use bold/black weights
- Don't dock a full-width opaque tab bar or toolbar with a top hairline — draw the tab capsule

## 8. Responsive Behavior

- **Height**: the hero block (or tile thumbnails) absorbs spare height; everything else is fixed. On short screens shrink the hero block to no less than 240pt, then drop the third plain row.
- **Safe areas**: canvas, grid and haze run under the status bar and home indicator; the bottom row sits 6pt above the home-indicator inset.

## 9. Agent Prompt Guide

### Iteration Guide
1. Canvas is cream `#F5F4E1` with a grid you can barely see and a soft lilac-pink foot — not white or grey
2. Count the shadows: exactly one, on the floating card (or on the bottom capsule if there is no card)
3. The float overlaps the hero block's lower edge and is narrower than it (36pt vs 20pt margins)
4. A third of the screen (a fifth on lists) is flat ultramarine `#2B2BE8` with big flat shapes in it; if the screen looks pale or the block looks like a plain rectangle, fix that first
5. Everything white other than the float is flat and borderless; no dividers; bottom controls are 56pt capsules and circles on bare canvas
6. Chip colours only inside the float, yellow once per block; text on the canvas sits at 26pt margins, blocks at 20pt; weights stop at 600; Chinese is PingFang SC
