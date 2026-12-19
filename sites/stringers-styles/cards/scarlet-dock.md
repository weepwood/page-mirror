---
version: alpha
name: Scarlet Dock
description: "A cover-first iOS style: pure white pages, tight walls and rows of loud square pictures, cool-grey fields, near-black ink, and one scarlet used only in small doses — a round button, a thin progress fill, a ring, the selected tab. Navigation floats at the bottom as white capsules with a soft shadow; everything else is flat."
colors:
  primary: "#F43E37"
  primary-tint: "#FDE9E7"
  ground: "#FFFFFF"
  field: "#EEF1F3"
  hairline: "#E8EBEE"
  ink: "#1D2025"
  ink-secondary: "#767B83"
  ink-tertiary: "#A1A6AD"
  night: "#05090C"
  night-panel: "#13171B"
  night-chip: "#262A2F"
  night-secondary: "#8D929A"
typography: # all SF Pro (Chinese: PingFang SC)
  hero-figure: { fontSize: 52px, fontWeight: 600 }
  page-name: { fontSize: 24px, fontWeight: 600 }
  tile-value: { fontSize: 22px, fontWeight: 600 }
  bar-title: { fontSize: 17px, fontWeight: 600 }
  row-title: { fontSize: 16px, fontWeight: 500 }
  button: { fontSize: 15px, fontWeight: 600 }
  body: { fontSize: 15px, fontWeight: 400 }
  meta: { fontSize: 12.5px, fontWeight: 400 }
  overline: { fontSize: 10.5px, fontWeight: 600, letterSpacing: 0.5px }
  tab-label: { fontSize: 10px, fontWeight: 600 }
rounded:
  tile: 4px
  thumb: 5px
  hero-picture: 8px
  control: 10px
  panel: 12px
  toolbar: 16px
  full: 9999px
spacing:
  page-margin: 16px
  data-margin: 20px
  wall-gutter: 4px
  row-gap: 12px
  chrome-margin: 14px
---

# Design System: Scarlet Dock (iOS)

All dimensions are iOS points (the front matter writes `px`; 1px = 1pt), measured on a 393–440pt-wide phone. This file describes a *style*. The sample screens it was drawn from showed one kind of product; their subject, labels and numbers are only examples. Carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Scarlet Dock is a white gallery wall with a remote control floating under it. The page is pure white (`#FFFFFF`) from the status bar to the home indicator, and nothing on it is boxed: no cards around lists, no tinted section bands, no borders around content. What fills the white is **pictures** — square, flat, loud, poster-like covers packed three across with gutters so thin (4pt) that the wall reads as one mosaic. The covers bring every colour the screen has. The interface itself is colourless: near-black ink (`#1D2025`), two cool greys, one cool-grey fill (`#EEF1F3`) and 1pt hairlines (`#E8EBEE`).

Against that neutrality there is **one scarlet** (`#F43E37`), and it is always small and always means "this is live / this is the action": a 38pt round button, a 3pt progress fill, a 1.6pt ring around a row's play glyph, the icon and label of the selected tab on a pale tint (`#FDE9E7`), the one current bar in a chart, one filled primary button. Scarlet never floods a header, never becomes a card background, never colours a paragraph. Squint at any screen and you should see white, a block of multicoloured pictures or grey data, and a handful of small scarlet marks.

The second signature is the **floating bottom chrome**. Navigation is not a full-width bar glued to the screen edge; it is a white capsule (62pt tall) floating 14pt in from the sides with a soft shadow and a hairline edge. When the product has something in progress, a second capsule — the **dock** (56pt) — floats 8pt above it, showing a small cover, a one-line title, a thin scarlet progress line and the scarlet round button. Content scrolls underneath both and fades to white before it reaches them. Only these capsules, the round bar buttons and a hero picture cast shadows.

Shapes are tight where content is and soft where chrome is: pictures have 4–5pt corners, buttons and fields 10pt, data tiles 12pt, floating chrome is fully round. Type is the plain system grotesk at modest sizes, so the covers are the loudest thing on the page.

The style also keeps one **night view** in reserve: a single immersive "doing it right now" screen (player, timer, session in progress) inverts to near-black (`#05090C`).

**Key Characteristics:**
- Pure white ground edge to edge; content is never wrapped in cards, panels or shadows
- Square, flat, poster-like pictures carry all the colour; chrome is white, grey and ink
- Three-column picture wall with 4pt gutters, 4pt corners, 16pt page margins
- One scarlet (`#F43E37`) in small doses only: discs, rings, thin fills, selected state, one filled button; pale tint `#FDE9E7` behind selected/positive things
- Floating white capsules at the bottom (tab bar 62pt, optional dock 56pt) with the style's one soft shadow; content fades to white beneath them
- Rows: 44–48pt square thumb + tiny capital overline + 16pt Medium title + 12.5pt grey meta, closed by a hairline inset to the text edge
- System grotesk, weights 400 / 500 / 600; sentence case; overlines in capitals
- One optional near-black immersive view; everything else is light

## 2. Color Palette & Roles

### Accent
- **Scarlet** (`#F43E37`): the only accent. Fills: the dock's round button, a floating action button, one primary button per screen, progress fills, the current chart bar, a checked mark. Strokes: the 1.6pt ring of row action buttons, the 1.5pt outline of the current item on the night view. Text/glyphs: the selected tab, a "live" overline, the #1 rank numeral, short labels inside a tint pill. Never a background larger than a button; never body text.
- **Scarlet Tint** (`#FDE9E7`): the pale partner. Behind the selected tab, behind selected filter chips, delta/status pills, and all *non-current* chart bars.
- **Scarlet 38%** (`rgba(244,62,55,0.38)`): fills of comparison lines that are not the leader.

### Canvas & Surfaces
- **Ground** (`#FFFFFF`): every light screen, every sheet, the floating capsules, round bar buttons.
- **Field** (`#EEF1F3`): search and text fields, data tiles, unselected chips, action tiles, an empty/future chart stub. The only grey fill.
- **Hairline** (`#E8EBEE`): 1pt row separators, the 1pt edge of floating capsules and outline buttons, progress tracks.

### Text
- **Ink** (`#1D2025`): titles, row titles, values, icons in bars, *unselected* tab icons and labels (they are dark, not grey).
- **Secondary** (`#767B83`): meta lines, sublines, secondary glyphs in the dock.
- **Tertiary** (`#A1A6AD`): overlines, placeholders, axis labels, rank numerals, disabled.

### Night View
- Ground `#05090C`; panels `#13171B`; chips and tracks `#262A2F`; text `#FFFFFF` / `#8D929A`. Scarlet is unchanged and used even more sparingly.

### Picture Colour (content, not UI)
Covers are the palette. Real photos or artwork go in square-cropped, full-bleed. When there is no imagery, draw each cover as a small flat poster: one saturated background (or a simple 2–3 stop vertical gradient), one or two bold geometric shapes (a disc, a band, a triangle, stacked bars), and usually the item's name set inside the square in two short lines (lettering 14–19% of the tile side, weight 700–800, inset 8% from the left edge, sitting in the top or bottom third; white or a dark tone of the ground). Below 60pt (row thumbs, dock cover, mini covers) drop the lettering and keep ground + shapes. Good grounds: teal `#1C98A6`, royal `#1B5FD6`, violet `#4349E8`, deep green `#1E4B39`, sun yellow `#F6C91C`, signal red `#E8140F`, pink `#F4AFC0`, cream `#EFE7D8`, off-white `#FCFCFA`, charcoal `#11151A`. Neighbours should contrast — light beside dark, warm beside cool — and every cover is its own design: do not repeat one shape-and-colour recipe (the same disc in the same corner) across a screen; vary motif, ground, lettering style and where the name sits. Lettering inside a cover may be serif, rounded, heavy or italic; that freedom stops at the cover's edge. Never leave covers as grey placeholders or single-icon tiles — a wall of quiet tiles is the fastest way to lose this style.

### Semantic
- Positive, live, selected, done: scarlet on tint (this style has no green). Errors: scarlet text plus a plain sentence. Inactive: Field fill with Secondary text.

## 3. Typography Rules

### Font Family
- **Everything**: `SF Pro` (system font, default design). No serif, rounded, mono or condensed faces in the interface.
- **Digits**: tabular figures wherever numbers sit in rows, tiles, timers or the dock.
- **Chinese**: SF Pro has no Chinese glyphs — set Chinese in `PingFang SC` (Semibold for titles and values, Medium for row titles and buttons, Regular for meta and prose). Chinese overlines keep 10.5–11pt Semibold but drop the capitals rule and use tracking 0.

### Hierarchy

| Role | Size | Weight | Colour | Notes |
|------|------|--------|--------|-------|
| Hero Figure | 52pt | 600 | Ink | One per screen at most; unit follows on the baseline at 20pt 500, 6pt gap |
| Page Name | 24pt | 600 | Ink | Name of a collection/item under its hero picture, centred |
| Tile Value | 22pt | 600 | Ink | Number inside a data tile |
| Night Title | 19pt | 600 italic | White | The one italic in the system |
| Bar Title | 17pt | 600 | Ink | Centred in the top bar |
| Section Title | 17pt | 600 | Ink | Optional plain-language section head when an overline is too quiet |
| Row Title | 16pt | 500 | Ink | Every list row; one line |
| Button | 15pt | 600 | White / Ink | Filled and outline buttons |
| Body / Field | 15pt | 400 | Ink / Tertiary | Prose (line height 1.45), search placeholder |
| Subline | 14pt | 400 | Secondary | Sentence under a hero figure; dock title is 14pt 500 Ink |
| Meta | 12.5–13pt | 400 | Secondary | Under row titles, under page names, tile notes |
| Pill Label | 12.5pt | 600 | Scarlet | Inside tint pills |
| Dock Meta | 11pt | 400 | Secondary | "x left" beside the dock's progress line |
| Overline | 10.5pt | 600 | Tertiary | CAPITALS, +0.5pt tracking; scarlet when the row is live |
| Chart Label | 10.5pt | 600 | Tertiary | Current column's label in Ink, its value in 700 Scarlet |
| Tab Label | 10pt | 600 | Ink / Scarlet | Under tab icons |

### Principles
- **Covers shout, type talks.** Interface type stays between 10 and 24pt. Do not add a 34pt large title; the top bar title is 17pt and centred.
- **Three weights**: 400 for meta and prose, 500 for row titles, 600 for titles, values, buttons, overlines. 700 only for tiny chart values and glyphs.
- **Overline → title → meta** is the standard three-line stack for a row (3pt between lines). The overline is where category, order, state or time goes.
- **Italic** appears only on the night view's title.

## 4. Component Stylings

Each component says what it looks like, what it is good for, and what not to put in it.

### Top Bar
- 48pt tall, 16pt side padding, no background, no divider. Title centred, 17pt 600 Ink.
- **Round Bar Button**: 40pt white disc (`#FFFFFF` at 92%), 1pt Hairline edge, shadow `0 2 8 rgba(0,0,0,0.07)`, 16–18pt Ink line glyph (2px stroke). One leading, one trailing. Over a colour wash the title may be omitted and the buttons float alone.
- Good for: back, add, more, share, calendar. Not for: text labels, scarlet fills, more than one button per side.

### Search / Text Field
- 38pt tall (44pt for form inputs), Field fill, 10pt radius, 12pt side padding; 14pt Tertiary magnifier, 8pt gap, 15pt placeholder in Tertiary; typed text Ink. No border; focus adds a 1.5pt Scarlet edge.
- Sits 4pt under the top bar with 16pt margins. Use it on browse and list screens.

### Picture Wall
- Three columns, 16pt page margins, 4pt gutters both ways, square tiles with 4pt corners, starting 14pt below the search field. No shadow, no border.
- The sample leaves wall tiles **uncaptioned** because each cover already carries its name; do the same whenever the pictures are self-explanatory or the name is drawn inside the tile. When items need a visible name (photos of dishes, places, products), keep the wall and put one line under each tile — 12.5pt 500 Ink, 6pt above, 10pt below — or switch to two columns with a 14pt 500 title and a 12.5pt Secondary meta. Gutters stay 4pt horizontally.
- **Folder Tile**: a wall tile with a single flat colour, a centred 2×2 block of four mini covers (each 33% of the tile, 3pt corners, 4% gaps) starting 8% from the top, and one centred white Semibold label (≈9% of the tile side, min 11pt) under it. Pick a mid-dark saturated ground so the white label holds. Good for groups, playlists, categories; it may also be used at strip size in a Picture Strip.
- Good for: anything browsed by its face — collections, libraries, catalogues, galleries, category grids. Not for: text-only items (use rows), items with one grey icon each.

### Picture Strip (horizontal shelf)
- Not in the sample; use it when a home screen needs several short shelves. Square covers 112–132pt, 4pt corners, 4pt apart (same gutter as the wall), first tile on the 16pt margin, the row bleeding off the right edge. When the name is drawn inside the cover, skip the caption; otherwise add 14pt 500 Ink + 12.5pt Secondary, 8pt below the tile. A section header sits 10pt above the strip.

### Collection Header
- The top of a list, group or item page. Order, centred: floating round bar buttons → hero picture (≈40% of screen width, max 168pt, 8pt corners, shadow `0 10 18 rgba(0,0,0,0.18)`; a single cover, or a 2×2 collage of four covers with no gaps) → Page Name 18pt below → Meta line 5pt below (facts joined by " · ") → Button Pair 18pt below.
- **Colour wash** behind it: two or three large blurred blobs (260–330pt circles, blur ≈70) in hues taken from the hero picture, at 60–80% opacity, one at the top-left, one top-centre, one at the right, covering the top ~420pt and fading to white by the bottom of the buttons. Lift dark hues to a mid tone first so the wash stays clean, never muddy. If blur is unavailable, use a soft vertical gradient from a 25–30% tint of the cover's main hue to white, or leave the header white. The wash is the only place UI-level colour other than scarlet appears, and it always comes from the content.
- Good for: a playlist, an album, a trip, a recipe, a course — any page that *is* one thing with a face. Not for: dashboards or settings.

### Buttons
- **Button Pair**: two equal-width buttons, 44pt tall, 10pt radius, 10pt apart, inset 32pt from the screen edges under a header (16pt elsewhere). Left: **Outline** — white fill, 1pt Hairline edge, Ink label 15pt 600 with an optional 13pt glyph 7pt before it. Right: **Filled** — Scarlet fill, white label and glyph. The filled one is the screen's single primary action.
- A lone primary action uses one full-width Filled button, same metrics. Never two filled buttons on one screen.
- **Ring Button** (row action): 30pt circle, 1.6pt Scarlet stroke, transparent fill, 11pt filled Scarlet glyph (play, pause, plus, check). It is the trailing element of a row that can be started or added. Rows that only navigate have no trailing element (or a 14pt Tertiary chevron).
- **Scarlet Disc**: 38pt Scarlet circle with a 14pt white filled glyph — the dock's main control.
- **Floating Action Button**: not in the sample. When a product needs "create", draw it as a 56pt Scarlet Disc with a 22pt white glyph and the capsule shadow, 16pt from the right edge and 12pt above the topmost floating capsule. If a dock is present, its disc is already the screen's main action — put "create" in the top bar instead.
- **Text Button**: 13pt 500 Secondary with a 12pt chevron, no background ("See all"). Section-level links stay grey so that scarlet is left for live and primary things; rings, the dock disc and the selected tab are expected on most screens, but beyond them add at most one or two more scarlet marks. Pressed states: opacity 0.6; filled button darkens to `#D9352F`.

### Chips, Pills and Segments
- **Filter Chip**: 32pt capsule, 14pt side padding, 14pt 500. Unselected: Field fill, Ink label. Selected: Tint fill, Scarlet label 600. In a horizontally scrolling row, 8pt apart, starting on the page margin.
- **Status / Delta Pill**: 28pt capsule, Tint fill, 10pt side padding, 12.5pt 600 Scarlet label with an optional 11pt glyph. For a change versus last period, a state ("Live", "New"), a count. One or two per screen.
- **Segmented Tabs** (in-page): light screens — a row of text labels 14pt, the selected one 600 Ink on a Field chip (32pt tall, 9pt radius, 13pt side padding), others 500 Secondary with no chip. Night view — same with a Night Chip fill and white/`#8D929A` labels.

### List Row
- Layout: square thumb 48pt with 5pt corners → 12pt → text stack (Overline, Row Title, Meta; 3pt apart) → flexible space → optional Ring Button. 9pt vertical padding (line heights 13 / 20 / 16, row ≈ 72pt). Closed by a 1pt Hairline inset 60pt from the row's left edge (it starts under the text, not under the thumb). Rows sit directly on white with 16pt margins.
- **Live variant** (the item in progress): overline turns Scarlet, a 44×3pt progress capsule (Hairline track, Scarlet fill) sits before the meta text, and the ring's glyph becomes pause.
- The overline is optional per list but all rows in one list agree. Without a thumb (plain settings-style rows), keep the 16pt Medium title, put a 20pt Ink line glyph where the thumb was, and inset the hairline to the text.
- Good for: ordered or recent items, queues, search results, ingredients with pictures, sessions. Not for: long prose, more than three lines, boxed or shadowed "card" rows.

### Fact Row and Numbered Row
- Not in the sample; both follow the list row's language. **Fact Row**: label 15pt 400 Ink left, value 15pt 400 Secondary right (500 Ink when the value is the point, e.g. a price), 12pt vertical padding, Hairline below spanning margin to margin. For specs, quantities, settings values.
- **Numbered Row**: a 13pt 600 numeral in a 20pt column (Scarlet for the current step, Tertiary for the rest; first-baseline aligned with the text), then 15pt body text wrapping freely with line height 1.45, 12pt vertical padding, hairline inset to the text. For steps, instructions, rankings without pictures. A done/current marker may use a 22pt circle: 1.6pt Tertiary ring when open, Scarlet fill with a white check when done.

### Hero Figure Block
- Left-aligned on a 20pt margin: Overline → 2pt → the 52pt 600 figure with its 20pt 500 unit on the same baseline, and a Delta Pill pushed to the right edge, vertically centred on the figure → 2pt → a 14pt Secondary sentence that gives the supporting counts.
- Good for: one total that summarises the screen (hours, spend, streak, distance). Not for: two competing figures — the second goes into a Data Tile.

### Bar Chart
- Bars across the full content width, 6pt apart, 4pt corner radius, 110–150pt tall plot. All bars Tint (`#FDE9E7`); the **current** bar Scarlet with its value above it in 10.5pt 700 Scarlet; a not-yet-reached period is a 4pt Field stub. Below each bar, 6pt down, a 10.5pt 600 label in Tertiary (current one in Ink). No axes, no gridlines, no legend. 7 to 12 bars is ideal; for 30, drop the gap to 3pt and label every fifth.
- Good for: one series over time. Not for: multi-series comparisons (use Rank Rows) or pies/donuts — a proportion is a thin scarlet line here, not a ring.

### Data Tile
- Field fill, 12pt radius, 14pt padding, left-aligned stack 4pt apart: Overline, Tile Value 22pt 600, a 12.5pt Secondary note. Two side by side, 10pt apart; a third row of tiles is too many.
- **Action Tile** (same shell, for quick actions): Field fill, 12pt radius, 64–72pt tall, a 20pt Ink line glyph above a 12.5pt 500 Ink label, centred; 3 or 4 in a row, 8pt apart. Use when a screen needs more than two shortcuts.
- Good for: secondary numbers, bests, shortcuts. Not for: lists, pictures, scarlet fills.

### Rank Row
- 13pt 600 rank numeral in a 12pt column (Scarlet for #1, Tertiary otherwise) → 12pt → 44pt thumb (5pt corners) → 12pt → a stack: Row Title left with a 12.5pt Secondary value right on the same line, then 7pt below a 4pt-tall capsule line (Hairline track; Scarlet fill for #1, Scarlet 38% for the rest) whose length is the value relative to the leader. 8pt vertical padding, no separators.
- Good for: top-N lists, budget categories, goals with progress. The same thin capsule line is the style's universal progress indicator (3pt in the dock and rows, 4pt in rank rows).

### Section Header
- Default: an Overline alone (10.5pt 600 capitals, Tertiary), 18–20pt above, 4pt below. When a screen has several shelves and needs louder heads, use Section Title (17pt 600 Ink) with an optional grey Text Button at the right, 20–24pt above and 10pt below. Do not mix both kinds on one screen.

### Floating Bottom Chrome
- **Tab Capsule**: 62pt tall, fully round, white, 1pt Hairline edge, shadow `0 6 16 rgba(0,0,0,0.11)`, 14pt from the screen sides, bottom edge ≈22pt above the screen bottom. Three to five equal items, 5pt inner side padding. Each item is 52pt tall: a 19pt line glyph (2px stroke) in a 24pt box, 4pt, a 10pt 600 label. Unselected items are **Ink**. The selected item turns Scarlet and sits on a Tint capsule that fills its 52pt cell. An item may be a 24pt avatar disc (dark `#3A4048` with white initials; Scarlet when selected) or a number + glyph instead of an icon.
- **Dock**: 56pt capsule, same fill, edge and shadow, 8pt above the tab capsule. Left to right: 40pt cover (8pt corners) inset 8pt → 10pt → a stack of a 14pt 500 one-line title and, 6pt below, a 68×3pt progress capsule + 8pt + 11pt Secondary remaining-amount text → flexible space → an 18pt Secondary glyph, the 38pt Scarlet Disc, another 18pt Secondary glyph, 10pt apart, 16pt from the right end.
- The dock is for **the one thing currently in progress** — playing, cooking, tracking, delivering, studying — and it repeats unchanged on every light screen. If the product has nothing in progress, omit the dock and keep the tab capsule alone; do not invent a fake one.
- **Fade**: behind the chrome the page fades from transparent to white over ~30pt, so content is fully white by the top edge of the topmost capsule (the fade occupies the 30pt above that edge) (a white-to-transparent gradient, or three stacked white strips at 40/70/100% opacity). Scrolling content ends with enough bottom padding to clear the chrome (≈170pt with a dock, ≈105pt without).
- Pushed pages may drop the tab capsule; the dock stays (it then floats alone, ≈22pt above the bottom). A page's Filled button and the dock's disc can coexist — one is the page's action, the other controls what is already running.

### Night View
- Ground `#05090C`, status bar light. Top row 48pt: a 17pt white chevron-down at the left, Segmented Tabs, a 17pt white glyph at the right.
- One large cover, width = screen − 56pt, 10pt corners, centred. Below: Night Title (19pt 600 italic, white, centred), then a 14pt `#8D929A` context line.
- **Scrubber**: 3pt track in Night Chip, Scarlet fill, a 13pt white knob; 28pt side margins; 11.5pt 500 `#8D929A` times under each end.
- **Transport**: an 84pt white disc with a 30pt Night glyph, flanked 44pt away by 34pt light-weight white glyphs.
- **Night Tiles**: equal-width tiles 54pt tall, 12pt radius, Night Panel fill, 8pt apart: a 10.5pt capital label over a 19pt 600 white value. The current one gets a 1.5pt Scarlet outline and a 5pt Scarlet dot before its label.
- **Toolbar**: 52pt panel, 16pt radius, Night Panel fill, four evenly spaced 19pt `#8D929A` glyphs.
- The sample uses the night view once, for the immersive in-progress screen opened from the dock. Keep it to that kind of screen; ordinary detail pages stay white and use the Collection Header.

## 5. Layout Principles

### Spacing System
- Base unit 4pt. Scale: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 28, 32.
- Page margin 16pt for bars, fields, walls and rows; 20pt for data blocks (figure, chart, tiles, rank rows); 14pt for floating chrome.
- Between blocks: 14–20pt. Inside a block: 2–8pt. The page is compact — a wall shows 4–5 rows of tiles, a list 5–6 rows, a data screen a figure, a chart, two tiles and 3–4 ranked rows without scrolling.

### Composing a Typical Home Screen
A common brief: summary number + small chart + quick actions + recent list + bottom tabs. Top to bottom:
1. **Top Bar** — centred title, one round button each side.
2. **Hero Figure Block** (20pt margins) — overline, 52pt figure + unit, Delta Pill at right, one grey sentence.
3. **Bar Chart**, 14–20pt below, 110–130pt tall, one scarlet bar.
4. **Quick actions**, 16pt below — a Button Pair (outline + filled) for two actions, or a row of 3–4 Action Tiles; or two Data Tiles if the slot is for numbers.
5. **Section Header** ("RECENT"), then 3–4 **List Rows** with thumbs, overlines and inset hairlines; the last row may dissolve into the fade.
6. **Dock** if something is in progress, then the **Tab Capsule** with the home tab on its tint.

A browse-first home is simpler: Top Bar → Search Field → optional Filter Chip row (10pt below) → Picture Wall to the bottom, or Section Title + Picture Strip repeated two or three times, then rows. An item/detail page: Collection Header with wash → Button Pair → Data Tiles or Fact Rows → Section Header → rows or Numbered Rows.

### Border Radius Scale
- 3–5pt: mini covers, wall tiles (4), row thumbs (5), chart bars (4)
- 8pt: dock cover, hero picture
- 9–10pt: segment chip, buttons, fields, the night view's large cover
- 12pt: data tiles, action tiles, night tiles
- 16pt: night toolbar; 24pt: top corners of a bottom sheet
- Full: capsules, pills, chips, discs, progress lines

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | none | Ground, walls, rows, tiles, charts, buttons |
| Bar Button | `0 2 8 rgba(0,0,0,0.07)` + 1pt Hairline | 40pt round buttons |
| Floating Chrome | `0 6 16 rgba(0,0,0,0.11)` + 1pt Hairline | Tab capsule, dock, floating action button, sheets |
| Hero Picture | `0 10 18 rgba(0,0,0,0.18)` | The single hero cover/collage of a Collection Header |

Shadows mean "this floats above scrolling content". Content never gets one. The capsules are opaque white, not glass or blur. On the night view there are no shadows at all; separation comes from the Night Panel fill.

## 7. Do's and Don'ts

### Hard rules (these define the style)
- Do keep every light screen on pure white `#FFFFFF`, with `#EEF1F3` as the only fill and `#E8EBEE` hairlines.
- Do keep scarlet `#F43E37` small: discs, rings, thin fills, selected states, one filled button. Its tint `#FDE9E7` is its only companion.
- Do let pictures supply the colour, and make them loud, flat and square with 4–5pt corners.
- Do float the bottom navigation as a white capsule with the soft shadow; keep unselected tabs in Ink.
- Don't add a second accent hue (no blue links, green success, orange badges) and don't put gradients on controls.
- Don't use scarlet as a header, card or screen background, or for paragraphs.
- Don't wrap rows or sections in cards, borders or shadows; don't give content a shadow.
- Don't round pictures like app icons (no 16pt+ corners on covers) and don't leave them as grey placeholders.
- Don't use large bold page titles, heavy weights, or decorative fonts in the interface.
- Don't dock a full-width edge-to-edge tab bar with a top border; the chrome floats.

### Sample habits (defaults — follow them unless the product needs otherwise)
- The sample's wall has no captions and three columns. Prefer that; add a caption line or go to two columns when items need names (see Picture Wall).
- The sample shows a dock on every light screen. Keep it when something is in progress; drop it when nothing is.
- The sample has five tabs and no floating action button. Use three to five tabs; add the scarlet FAB only when "create" is the core action and there is no dock.
- The sample's rows all end in a ring button. Use it for rows that start or add something; navigation-only rows end plain.
- The sample opens a list page under a colour wash. Use it on pages that have a hero picture; plain white is equally correct.
- The sample labels sections with overlines only. Use 17pt Section Titles when a screen has several shelves.
- The sample has one night view. Use at most one, for the immersive in-progress screen; a product without such a screen has none.

## 8. Responsive Behavior

- **Widths**: on 375pt phones keep three columns and 4pt gutters (tiles shrink) and a 150pt hero picture; on 430–440pt phones charts grow to 150–164pt. On tablets the wall goes to five or six columns and the capsules stay phone-width, centred.
- **Safe areas**: the top bar starts under the status bar; the tab capsule floats ~22pt above the bottom edge.
- **Dark appearance**: not defined beyond the night view. If required, reuse the night tokens (ground `#05090C`, fill `#13171B`, chips `#262A2F`), make capsules `#13171B` without shadow, keep scarlet and covers unchanged.

## 9. Agent Prompt Guide

### Quick Color Reference
- White `#FFFFFF` · Field `#EEF1F3` · Hairline `#E8EBEE` · Ink `#1D2025` / `#767B83` / `#A1A6AD` · Scarlet `#F43E37` · Tint `#FDE9E7` · Night `#05090C` / `#13171B` / `#262A2F` / `#8D929A`. Shadows are listed in section 6.

### Example Component Prompts
- "Build a browse screen on pure white: a 48pt top bar with a centred 17pt Semibold title and a 40pt white round button (hairline edge, faint shadow) on each side; a 38pt search field (`#EEF1F3`, 10pt radius, grey magnifier and 15pt placeholder) with 16pt margins; then a three-column wall of square covers with 4pt gutters and 4pt corners, each cover a flat saturated poster with a bold shape and its name set inside. Float a 62pt white tab capsule 14pt from the sides near the bottom (hairline edge, shadow `0 6 16 rgba(0,0,0,0.11)`), four dark-ink items and the selected one in scarlet `#F43E37` on a `#FDE9E7` capsule; let the wall fade to white behind it."

### Iteration Guide
1. Is the ground pure white with nothing boxed? Remove cards, panels and content shadows first.
2. Count the scarlet: small discs, rings, thin lines, one selected tab, at most one filled button. If a large area is scarlet, shrink it.
3. Are the pictures loud, flat, square, 4–5pt corners, 4pt apart? Grey or icon-only tiles break the style.
4. Is the bottom chrome floating — white capsules, hairline edge, soft shadow, fade behind — with unselected tabs in dark ink?
5. Are rows overline + 16pt Medium title + grey meta on an inset hairline, grey fill limited to fields and 12pt tiles, and nothing above 24pt except one 52pt figure?
6. If something is in progress, is it in the dock — and if nothing is, is the dock absent rather than faked?
