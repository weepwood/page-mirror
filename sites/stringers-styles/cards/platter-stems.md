---
version: alpha
name: Platter Stems
description: "A light-led iOS style built from two worlds: a pure white page of lowercase grotesk type, soft-grey round buttons and square artwork, and a charcoal 'stage' where everything live or hands-on happens — thin-bar waveforms, mono read-outs, console keys, faders. Chrome is strictly black, white and grey. One signal yellow appears only on charcoal, as a 2pt playhead line, a small dot, or a single commit capsule. All other colour belongs to the content's own square artwork."
colors:
  signal: "#F4E409"
  on-signal: "#111111"
  page: "#FFFFFF"
  soft: "#F1F1F1"
  ink: "#111111"
  grey: "#6F6F6F"
  hairline: "#E8E8E8"
  stage: "#1C1C1C"
  stage-raised: "#262626"
  stage-key: "#343434"
  dock: "#151515"
  stage-text: "#F3F3F3"
  stage-grey: "#9C9C9C"
  bar-live: "#D2D2D2"
  bar-idle: "#565656"
rounded:
  mini: 7px
  thumb: 8px
  tile: 10px
  fader: 12px
  panel: 20px
  stage: 24px
  full: 9999px
spacing:
  page-margin: 24px
  stage-margin: 16px
  grid-gutter: 18px
  row-height: 62px
  thumb: 44px
  soft-button: 38px
  dock-height: 56px
---

# Design System: Platter Stems (iOS)

All dimensions are iOS points (the front matter writes `px`; 1px = 1pt). Reference device: a 393–440pt-wide iPhone. This file describes a *style*. The example labels and data are only examples — carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Platter Stems looks like a shelf of record sleeves next to a piece of studio equipment. It is built from two worlds that never blend.

The **page world** is pure white (`#FFFFFF`), edge to edge. On it sit lowercase grotesk titles in near-black (`#111111`), 38pt soft-grey (`#F1F1F1`) round buttons, 1pt hairlines, and the content itself, shown as flat square artwork with 8–10pt corners. Nothing on the page has a border, a tint or a shadow. The page is where you browse, read a figure, scan a list.

The **stage world** is charcoal (`#1C1C1C`). It is where anything live, measured or hands-on happens: what is running now, a chart, an editor, the floating dock. A stage is a rounded panel on the white page (24pt corners with a shadow for a hero, 20pt flat for a chart), or the whole screen for a console. On the stage the type switches to a small lowercase monospace, data is drawn as a **waveform of thin vertical bars**, controls become dark rectangular keys, and one **signal yellow** (`#F4E409`) is allowed — a 2pt playhead line standing taller than the bars, a small status dot, the one active axis label, one commit capsule. Yellow never appears on white.

The chrome of both worlds is black, white and grey only. Every other colour on screen comes from the content's own artwork: flat, saturated, two-colour geometry (rings, bars, dots, rays) in squares, and — for the one thing that is "on" right now — cropped into a disc with grooves and a spindle: the **platter**.

**Key Characteristics:**
- Pure white page (`#FFFFFF`); charcoal stage (`#1C1C1C`) for anything live, charted or hands-on
- Chrome is monochrome; one signal yellow (`#F4E409`) lives only on charcoal, in very small amounts
- All other colour belongs to content artwork: flat two-colour geometric squares, 8–10pt corners
- Grotesk for names and titles (lowercase Latin), monospace for every figure, time, unit and stage label
- Data is a waveform: hair-thin bars centred on a midline, passed bars light, coming bars dim, one tall yellow playhead for "now"
- A floating charcoal dock (`#151515` capsule + separate 56pt round button) instead of a full-width bar

## 2. Color Palette & Roles

### Signal (stage only)
- **Signal Yellow** (`#F4E409`): playhead line, "on" dot, active axis label, the single commit capsule (label `#111111`).
- Budget: at most three yellow marks on any one charcoal surface (a panel and the dock count separately), and never a yellow area larger than a 32pt capsule. Never on the white page, never as a chart fill.

### Page World (Light)
- **Page** (`#FFFFFF`): every non-stage screen background, including behind the status bar and under the dock.
- **Soft** (`#F1F1F1`): round icon buttons, bar tracks, input fields, secondary capsules, soft tiles.
- **Ink** (`#111111`): titles, names, the hero figure, bar fills on white, glyphs in soft buttons.
- **Grey** (`#6F6F6F`): subtitles, mono meta, units, times, leaf labels, overflow dots.
- **Hairline** (`#E8E8E8`): 1pt row dividers and leaf separators.

### Stage World
- **Stage** (`#1C1C1C`): floating panels, chart panels, full-screen consoles, action chips (at 94%).
- **Stage Raised** (`#262626`): fader columns, sub-panels and fields inside a stage.
- **Stage Key** (`#343434`): keys, neutral capsules, "off" dots.
- **Dock** (`#151515`): the floating dock capsule and its round button — one step darker than the stage.
- **Stage Text** (`#F3F3F3`) / **Stage Grey** (`#9C9C9C`): primary / secondary type on charcoal. Inactive leaves and tabs use Stage Grey at 75%.
- **Bar Live** (`#D2D2D2`) / **Bar Idle** (`#565656`): passed / coming bars of a waveform. On a full-screen console idle bars lighten to `#A8A8A8`.
- **Stage Hairline**: white at 8–10%.

### Content Artwork (content colour, not UI colour)
Artwork is the only place saturated colour is allowed. Each item owns one flat pair, written here as motif / field: `#F7F0E3` rings on `#F2542D`; `#0B0B14` dots on `#2A36F5`; `#EE2F92` slit disc on `#FFD3EA`; `#3AD694` rays on `#0D3B2E`; `#111111` bars on `#F4F3EE`; `#EFE9DC` crescent on `#17171B`. Keep signal yellow out of artwork.

### Dark Appearance & Semantics
- Dark: page `#0E0E0E`, soft `#1F1F1F`, ink `#F3F3F3`, grey `#9C9C9C`. The stage stays `#1C1C1C` and gains a 1pt white-6% keyline.
- There is no red/green status language. "On / current" = yellow dot or playhead (stage) or ink weight (page); "off / coming" = dim grey. Money out and money in are both ink; a minus sign is enough. If an error colour is unavoidable, `#E5484D` for message text only.

## 3. Typography Rules

### Font Family
- **Grotesk (page voice)**: SF Pro (`System`) — titles, names, the hero figure, button labels. Web fallback: `-apple-system, "SF Pro Text", Inter, "Helvetica Neue", sans-serif`.
- **Mono (stage voice and all data)**: SF Mono — every number, time, unit, count, axis label, and every small label on a stage. Fallback: `ui-monospace, "SF Mono", Menlo, monospace`.
- **Chinese**: neither face has CJK glyphs. Set Chinese in **PingFang SC** at the same size — Semibold wherever the grotesk is Semibold or Bold, Regular everywhere else (including inside mono lines and tab labels). Digits, times and Latin units inside a Chinese line stay mono.

### Hierarchy

| Role | Font | Size | Weight | Tracking | Colour | Notes |
|------|------|------|--------|----------|--------|-------|
| Hero figure | Grotesk | 56pt | 600 | -2.4pt | Ink | One per summary screen; currency sign same size |
| Screen title / wordmark | Grotesk | 23pt | 700 | -0.7pt | Ink | Lowercase; left in the header row |
| Stage title | Grotesk | 17–18pt | 500 | 0 | Stage Text | Centred at the top of a stage |
| Section head | Grotesk | 16pt | 700 | -0.3pt | Ink | Lowercase |
| Item name | Grotesk | 15pt | 600 | -0.2pt | Ink | Tiles and rows; 1 line |
| Dock title | Grotesk | 14pt | 600 | 0 | Stage Text | |
| Button / key label | Grotesk | 13pt | 600 (700 on yellow) | 0 | — | Sentence case |
| Item subtitle | Grotesk | 12.5pt | 400 | 0 | Grey | Under an item name on white |
| Mono value | Mono | 13pt | 400 | 0 | Ink or Grey | Trailing figure in a row; unit beside the hero |
| Mono meta | Mono | 11.5–12pt | 400 | 0 | Grey / Stage Grey | Meta lines, axis labels, legends, small labels |
| Mono micro | Mono | 10–11pt | 400 | 0 | Stage Grey | Dock subtitle, tab and leaf labels, fader values |

### Principles
- **Two voices, two jobs.** Grotesk names things; mono measures them. If it is a number, a time, a unit or a label on charcoal, it is mono. The only large number in grotesk is the hero figure.
- **Lowercase Latin.** Titles, names, section heads and mono labels are lowercase (`this week`, `up next`, `peak 86%`); button labels are sentence case (`Save`). Chinese is unaffected.
- **Small and tight.** Nothing between 23pt and 56pt exists. Hierarchy is weight and ink-vs-grey on the page, `#F3F3F3`-vs-`#9C9C9C` on the stage.
- **Mono meta joins facts with a spaced bullet**: `kitchen • 5 items`.
- No serif, no italics, no all-caps, no letter-spaced eyebrows.

## 4. Component Stylings

Each component says what it fits. Components marked *(derived)* are not in the reference screens; they are how this style draws a common need.

### Header Row (page)
- 44pt tall, 4–6pt under the status bar, 24pt side margins. Left: screen title 23pt Bold lowercase. Right: one to three soft buttons, 10pt apart. No bar background, no divider.
- Pushed / modal variant: soft button left (chevron), a centred mono 12pt grey label, soft button right.

### Buttons

**Soft Button** — 38pt circle, `#F1F1F1`, a 15pt ink glyph. **Fits**: utility and navigation — search, profile, alerts, calendar, share, back, more. **Not for**: the primary action, anything with a label, anything coloured.

**Action Chip** — 30pt square, 8pt corners, `#1C1C1C` at 94%, 1pt white-14% stroke, an 11pt white solid glyph, inside the lower-right corner of an artwork tile, 8pt in. **Fits**: the one direct action on an item (play, start, open). **Not for**: free-standing use on white.

**Stage Key** — 40pt tall, 10pt corners, `#343434`. Icon key: 44×40 with a 14pt `#F3F3F3` glyph. Text key: 13pt Semibold `#F3F3F3`, 18pt side padding (content simply centred when keys share the width), optionally a 14pt glyph before the label (6pt gap). Keys in a row are 10pt apart and may share the width equally. **Fits**: repeatable hands-on controls on charcoal — step, hold, toggle, quick-add shortcuts inside a panel. **Not for**: the white page.

**Capsules (stage)** — 32pt tall pills. Neutral: `#343434`, 13pt Semibold `#F3F3F3`, 14pt padding (`Cancel`). Commit: `#F4E409`, 13pt Bold `#111111`, 16pt padding (`Save`). **Fits**: the cancel / commit pair at the top corners of a console or sheet. Exactly one yellow capsule per screen.

**Page Buttons** *(derived)* — when a white screen needs a labelled button: primary is a 48pt `#1C1C1C` capsule with a 15pt Semibold `#F3F3F3` label, full width inside the margins; secondary is a 40pt `#F1F1F1` capsule with a 13pt Semibold ink label. No yellow, no outlines.

**Transport Glyphs** — bare `#F3F3F3` solid glyphs on a hero stage, 40pt hit areas, no backgrounds: centre 28pt, its neighbours 19pt, the outer pair 17pt, spread edge to edge. **Fits**: the 3–5 controls of the live thing.

**Icon weight** — solid glyphs wherever the set has them. With a stroke-only icon set: stroke 2.25 in soft buttons and keys, 1.75 in leaves and dock tabs. Icons are always monochrome.

### Artwork

**Artwork Tile** — a square, 10pt corners, no border, no shadow, two per row (gutter 18pt, row gap 20pt), with an action chip in its corner. Caption 8pt below: item name 15pt Semibold, 2pt, subtitle 12.5pt grey; a 13pt bold grey `•••` at the caption's right. **Fits**: a browsable collection whose items have a visual identity (scenes, mixes, albums, recipes, boards). **Not for**: transactions, settings, anything read as text.

**Group Tile** — the same square holding four 7pt-corner minis in a 2×2 with 8pt gaps, no chip. **Fits**: a folder or set.

**Thumbnail** — a 44pt square, 8pt corners; the leading mark of every list row.

**Pattern Mark** *(when items have no imagery)* — categories, accounts, habits and tags still get a square: a flat field colour and one geometric motif in a second colour, nothing else. Motifs buildable from plain shapes: concentric rings from an off-centre point; vertical bars of varying width; a dot grid whose dots grow toward one corner; a disc cut by horizontal slits; rays fanning from a corner; a crescent. Each identity keeps its pair and motif everywhere it appears; on the white page prefer saturated or dark fields over near-white ones. A row whose own subject has no identity (a transaction, an entry) wears the mark of the category it belongs to. **Do not** put an icon inside the square or use tinted-circle icons — the name beside the mark does the reading.

**Platter** — the emphasis device for *the one thing that is on now*: the item's artwork cropped to a disc (about 62% of the screen width in a hero stage; 38pt in the dock), turned ~22°, with five faint groove rings (black 13%, 0.8pt, at 93/78/63/48/33% of the diameter), two narrow white sheen wedges at ≤20%, a charcoal spindle hole 16% of the diameter with a `#343434` pin, a 1pt white-10% rim, and a shadow `0 14 20 rgba(0,0,0,0.55)`. **Fits**: a now-playing track, a running session or timer, the active preset — a single live object. **Not for**: lists, statistics, or more than one per screen. A product with no live object has no platter; the waveform and playhead carry the emphasis.

### Stage Surfaces

**Hero Stage Panel** — floats on the white page: 24pt corners, `#1C1C1C`, 16pt from the screen edges (it overhangs the text column by 8pt each side), padding 26 top / 22 sides / 24 bottom, shadow `0 18 28 rgba(0,0,0,0.26)`. Content is centred: stage title, 5pt, mono 11.5pt grey line; 28pt; platter; 32pt; a 46pt waveform inset 30pt; 8pt; mono time read-out; 24pt; transport glyphs. **Fits**: the screen whose subject is one live item. **Not for**: a list of several items.

**Chart Panel** — sits in the text column (24pt margins): 20pt corners, `#1C1C1C`, 18pt padding, **no shadow**.
- Top row: a mono 11.5pt label left, a mono read-out right. Normally the label is `#F3F3F3` and the read-out `#9C9C9C` (`peak 86%`). When the read-out is a fact the user came for (today's total, the current value), flip it: label `#9C9C9C`, value mono 13pt `#F3F3F3`.
- 14pt below, the waveform strip: 112pt tall as a screen's main chart (down to 88pt when the list below needs room), 64–72pt as a small chart on a home screen. Shrink the strip before cutting list rows.
- 10pt below, five to seven axis labels in mono 11.5pt `#9C9C9C`, each centred under the bar it names, at a regular step chosen so that "now" is one of them; that one is Bold `#F4E409`, directly under the playhead.
- Then a white-8% hairline (14pt above, 12pt below) and a legend row: 3×11pt capsule swatches in `#D2D2D2` / `#565656`, each with a mono 11.5pt grey label, and a mono read-out at the right (`fri 20:14`).
- When the panel is also where the user acts, a row of stage keys replaces the legend; a mono 11.5pt `#9C9C9C` label may sit 10pt above the keys.
- **Fits**: one time series plus two or three read-outs. **Not for**: long text, forms, or nested cards.

**Waveform** — the only chart type in the reference. Think of recorded speech, not a histogram.
- 56–84 hair-thin bars across a full-width panel (15 in the dock), each 1.5–2.5pt wide with a gap at least as wide, rounded ends, **centred vertically on a midline** — they grow up and down, never from a baseline. Pick the data grain that gives that many bars (hours for a day, half-days for a month, days for a quarter); the bars are texture, the mono read-outs carry exact values.
- Heights are irregular with a slow swell: measured against the tallest bar allowed, most bars are 10–50%, quiet stretches drop to 6–15%, and two or three clusters rise to 70–100%. Never a clean sine, a staircase, or a wall of tall bars.
- Bars before "now" are `#D2D2D2`; bars after it are `#565656` and follow the same envelope, not taller than the past. If the future has no data, draw the plan, the budget pace or the previous period there, and say which in the legend.
- The playhead is a 2pt `#F4E409` line with round ends, 7–9pt taller than the tallest bar at each end; bars therefore fill at most the strip height minus that overshoot. On a console it crosses the whole strip (34pt overshoot).
- **Fits**: activity over time, progress through a period, a schedule, audio. **Not for**: comparing categories (use ranked rows).

**Fader** — a 12pt-corner `#262626` column; three to five side by side, 10pt apart, sharing the width. Top: mono 11pt value (`74`, or `off` in `#9C9C9C`). Middle: a 3pt black-55% vertical track crossed by 13 ticks 1pt tall (every fourth 26pt wide at white 42%, the rest 16pt at white 20%) and a 40×5pt white cap with 2pt corners and shadow `0 3 4 rgba(0,0,0,0.6)` (grey cap when off). Bottom: mono 11.5pt name, then a 5pt dot — yellow when on, `#343434` when off. **Fits**: a few independent 0–100 levels adjusted together — a mix, per-channel volume, per-category limits. **Not for**: a single value or a read-only display.

**Leaves** — a row of two to four equal segments, each an 18pt line glyph over a mono 11pt label (6pt gap), separated by 1×40pt hairlines. On white every leaf is `#6F6F6F` (secondary actions attached to the thing above). On charcoal they are tabs: the selected leaf `#F3F3F3`, the others `#9C9C9C` at 75%, separator white 10%. **Fits**: `notes | edit`, `adjust | channels`, a 4-up quick-action strip on white. **Not for**: the primary action.

### Lists (page)

**Thumbnail Row** — 62pt tall, on white, no container. 44pt thumbnail, 14pt gap, item name 15pt Semibold (optional 12.5pt grey subtitle 2pt below), then a trailing mono 13pt value — grey for a time, ink for a measure or amount. A 1pt `#E8E8E8` divider between rows starts at the text edge (58pt in) and runs to the right margin; none after the last row. No chevrons, no card around the list. **Fits**: queues, recents, transactions, results.

**Ranked Row** — 64pt tall. As above, but 8pt under the name sits a 3pt capsule bar: track `#F1F1F1`, fill `#111111`, width relative to the largest row (the top row is 100%). The mono 13pt ink value is right-aligned in a 70pt column; a second figure (a share, a count) goes 3pt below it in mono 11.5pt grey. **Fits**: top-N, category breakdowns, shares of a total — this is how the style compares categories; there are no pies or multi-colour bars.

**Section Head** — 16pt Bold lowercase ink, 28pt above, 6pt below; a mono 11.5pt grey note or link (`all`, `5 items`) may sit at its right. A minor list uses a mono 11.5pt grey label instead (24pt above, 4pt below).

### Data

**Hero Figure** — 56pt Semibold ink, tracking −2.4pt, 20pt under the header, left on the margin. On its baseline, 8pt to the right, a mono 13pt grey unit or one-word qualifier (`lit`, `left`, `km`); 2pt below, a mono 12pt grey meta line (`9 items • 4.2 kWh`). No label above it. Choose the number the user opens the screen for (for a budget, what is left). **Fits**: one per screen, always on white, never in a card.

**Soft Tile** *(derived)* — for a pair of secondary figures: `#F1F1F1`, 10pt corners, 14pt padding, flat; mono 11.5pt grey label over a 22pt Semibold ink figure. Prefer the hero's meta line or a panel read-out first.

**Progress Line** *(derived)* — on white: the 3pt capsule bar of the ranked row. On charcoal: a 3pt `#565656` track, `#D2D2D2` fill, and a 2pt yellow tick 4pt taller than the line at the current point.

**Tag** *(derived)* — prefer plain mono 11pt grey text. As a pill: 22pt tall, 8pt padding, mono 11pt — `#F1F1F1` with ink on white, `#343434` with `#F3F3F3` on charcoal. State is a 5pt dot before the label: ink on white, yellow on charcoal.

**Period Switch** *(derived)* — 32pt capsules 8pt apart: selected `#111111` with a white 13pt Semibold label, others `#F1F1F1` with ink labels.

**Input Field** *(derived)* — 44pt tall, 10pt corners, 14pt padding, 15pt text: `#F1F1F1` with a 1.5pt ink focus border on white; `#262626` with `#F3F3F3` text on charcoal.

### Navigation

**Dock** — floats 16pt from the sides and 4pt above the home-indicator area, shadow `0 6 14 rgba(0,0,0,0.20)`; content scrolls under it. Two pieces 10pt apart: a 56pt-tall `#151515` capsule taking the remaining width, and a separate 56pt `#151515` circle with a 19pt white `+`. In the reference the capsule is a mini-player: a 38pt platter, a 14pt Semibold title over a mono 10.5pt grey line, a 54×26pt mini waveform with its yellow playhead, and a 15pt glyph.

**Tab Dock** *(derived — the tab bar of this style)* — when the product has sections, the tabs go *inside the dock capsule*, not in a full-width bar: three to five equal tabs, each a 19pt line glyph over a 10pt label, 3pt gap. Selected: `#F3F3F3`, with a 4pt yellow dot centred 3pt under the label. Others: `#9C9C9C` at 75%, no dot. The round `+` stays at the right as the floating action button; without a create action the capsule spans the full width. A product with both tabs and a live item puts the tabs in the dock and the live item in a stage panel.

**Console Screen** — a full-screen editor is all stage: `#1C1C1C` to the edges, light status bar, neutral capsule top-left, yellow commit capsule top-right, a centred stage title with a mono line, then waveform, keys, faders, and leaves as tabs at the bottom. No dock.

## 5. Layout Principles

### Spacing System
- Page margin 24pt. Hero stage panel margin 16pt. Dock margin 16pt. Chart panel padding 18pt.
- Header → hero figure 20pt; hero block → chart panel 22pt; panel → section head 28pt; section head → first row 6pt.
- Grid: two columns, 18pt gutter, 20pt row gap, first row 14pt under the header.
- The dock covers the bottom ~100pt. Give scroll content that much bottom padding, and size the first screenful so the dock's top edge meets a gap between rows rather than cutting a row in half — show one row fewer if needed.

### Screen Archetypes
Map any product screen to the nearest of four:
1. **Collection** — header, two-column artwork tiles, dock.
2. **Live item** — pushed header, hero stage panel with platter and waveform, leaves, a short thumbnail list.
3. **Summary** — header, hero figure, chart panel, section head, ranked or thumbnail rows, dock.
4. **Console** — all charcoal: capsules, waveform, keys, faders, leaves.

### Composing a Typical Home Screen
A common request — a total, a small chart, quick actions, a recent list, bottom tabs — is a **Summary** screen. Top to bottom:
1. **Header row**: title left, one or two soft buttons right.
2. **Hero figure** (the main total) with its mono qualifier, and a mono meta line carrying the secondary facts (`spent 1,520 • 12 days left`).
3. **Chart panel**: label and the day's read-out in the top row (read-out bright, since it is a headline fact); a 64–72pt waveform of the period with the yellow playhead at today; axis labels with today in yellow. Below the hairline, the **quick actions as a row of stage keys** (glyph + label, equal widths) in place of the legend.
4. **Section head** (`recent`) and three or four **thumbnail rows** with pattern marks, names, grey subtitles and mono amounts.
5. **Tab dock** floating at the bottom with the round `+` at its right.

The chart panel and the dock are the only dark blocks and the only places yellow appears (playhead, today's label, the selected tab's dot). Aim for roughly three parts white to one part charcoal. If the quick actions do not belong with the chart, draw them as a 4-up leaves strip on white between panel and list.

### What Is Rule and What Is Habit
Hard rules define the style: the white page, the charcoal stage, monochrome chrome, yellow only on charcoal and only in small marks, grotesk + mono with lowercase Latin, the radius scale, flat tiles, shadows only under floating things.

The following are things the reference screens happen to do. Follow them first; when the product needs otherwise, extend in the same language:
- *The reference has no labelled tab bar* (its dock is a mini-player). Products with sections use the **Tab Dock**.
- *The reference shows one stage panel per screen.* Prefer one. A chart panel plus the dock is fine; do not stack two chart panels — merge them or use soft tiles.
- *The white page in the reference has no labelled buttons.* When a call to action is needed, use the **Page Buttons**.
- *Every reference item has artwork.* Without imagery, use **Pattern Marks**.
- *The only chart is a waveform.* A product that needs a ring or gauge draws it on charcoal with a `#343434` track, a `#D2D2D2` arc and one yellow tick; one that compares categories uses ranked rows.
- *The reference summary screen has no quick actions, filters or tags.* Use stage keys, the period switch and tags as defined above.
- *Reference text is lowercase English.* Chinese products keep the sizes and weights in PingFang SC and keep digits mono.

### Border Radius Scale
- 2pt: fader cap · 7pt: group minis · 8pt: thumbnails, action chips · 10pt: artwork tiles, stage keys, fields, soft tiles · 12pt: fader columns · 20pt: chart panel · 24pt: hero stage panel · pill: capsules, dock, bars · circle: soft buttons, platter, dots.
- Content squares never exceed 12pt. 20–24pt belongs to stage panels only.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow, no border | Page, tiles, thumbnails, rows, soft buttons, chart panel, keys |
| Dock | `rgba(0,0,0,0.20) 0 6px 14px` | Dock capsule and round button |
| Hero stage | `rgba(0,0,0,0.26) 0 18px 28px` | The floating 24pt stage panel |
| Platter | `rgba(0,0,0,0.55) 0 14px 20px` | The disc on the stage |
| Fader cap | `rgba(0,0,0,0.6) 0 3px 4px` | The white cap only |

**Shadow philosophy**: a shadow means "this object floats above the page". Depth otherwise comes from value — white, charcoal, and the charcoal steps `#151515` → `#1C1C1C` → `#262626` → `#343434`. No gradients except the platter's sheen. No blur, no glass.

**Motion**: the platter turns slowly while its item is live; the playhead stays still and bars flip from idle to live as they pass it; stage panels rise in 300ms ease-out; the dock never moves.

## 7. Do's and Don'ts

### Do
- Use yellow `#F4E409` only on charcoal: a 2pt playhead, small dots, one active label, one commit capsule
- Set every number, time and unit in mono; names in grotesk; Latin lowercase; Chinese in PingFang SC
- Draw time data as a centred hair-thin waveform: light past, dim future, one tall playhead
- Compare categories with ranked rows: 3pt ink bars on a soft track, mono values at the right
- Give every item a square mark — its artwork, or a flat two-colour pattern
- Float the dock as a dark capsule with a separate round button; put tabs inside it

### Don't
- Don't put yellow on white or fill a chart with it; don't show two yellow capsules
- Don't add a second accent, status reds/greens, or coloured icons in the chrome
- Don't wrap page content in cards, borders, tints or shadows — rows sit directly on white
- Don't round content squares beyond 12pt or make thumbnails circular (only the platter is a disc)
- Don't draw fat columns, baseline-anchored bars, pies or multi-colour charts
- Don't use gradients, glass or blur; don't tint the stage — it is neutral charcoal
- Don't use a full-width tab bar with a top border

## 8. Responsive Behavior

- **Widths**: at 375pt use a 20pt page margin, a 232pt platter and a 50pt hero figure; at 390–402pt the values above (platter ~244pt, tiles ~164pt); at 430–440pt the platter is 272pt and tiles ~187pt.
- **Touch targets**: soft buttons and chips get 44pt hit areas.
- **Safe areas**: the white page runs under a dark-text system status bar; the dock floats above the home indicator. A console uses a light status bar.

## 9. Agent Prompt Guide

### Example Component Prompts
- "Create the tab dock: floating 16pt from the sides above the home indicator, shadow `0 6 14 rgba(0,0,0,0.2)`. A 56pt `#151515` capsule with four equal tabs (19pt line glyph over a 10pt label; selected `#F3F3F3` with a 4pt `#F4E409` dot under the label, others `#9C9C9C` at 75%), then 10pt, then a 56pt `#151515` circle with a white 19pt plus."
- "Build a pattern mark: a 44pt square, 8pt corners, overflow hidden, field `#F2542D`; inside, concentric circles alternating `#F7F0E3` / `#F2542D`, centred at 30% / 72% of the square, each ring 3.3pt wide."

### Implementation Notes
- A waveform is a row of fixed-width views aligned `center` on the cross axis, heights from data or a seeded pseudo-random series with a slow swell. The playhead is a 2pt view taller than the bars.

### Iteration Guide
1. Page is pure white; nothing on it has a card, border, tint or shadow
2. Stage is `#1C1C1C`: 24pt floating hero, 20pt flat chart panel, or the whole screen; the dock is `#151515`
3. Yellow only on charcoal — playhead, small dot, one active label, one capsule; if yellow touches white, remove it
4. Names in grotesk 15pt Semibold; every number, time and unit in mono 11.5–13pt; one 56pt Semibold hero figure per summary screen
5. Time data = hair-thin centred bars with a tall yellow playhead; categories = ranked rows with 3pt ink bars
6. Every item has a square mark with 8–10pt corners in flat two-colour geometry; chrome icons are monochrome
7. Navigation floats: a dark capsule dock with tabs inside and a separate round plus; shadows only under the hero stage, the platter and the dock
