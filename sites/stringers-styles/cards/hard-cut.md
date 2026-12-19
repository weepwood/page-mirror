---
version: alpha
name: Hard Cut
description: "A printed listings sheet on a phone: true black, white condensed bold capitals, full-width 1pt rules, square corners, no shadows. The interface owns no colour; pictures bring it all. One 6pt red square signals live; emphasis is a black stamp on a picture or one white slab."
colors:
  live: "#FF3B30"
  stamp: "#000000"
  stamp-ink: "#FFFFFF"
  stamp-ink-2: "#B3B3B3"
  dark:
    canvas: "#000000"
    ink: "#FFFFFF"
    ink-2: "#B3B3B3"
    ink-3: "#737373"
    section-rule: "#FFFFFF"
    row-rule: "#3D3D3D"
    tag-line: "#6B6B6B"
    pressed: "#1F1F1F"
  light:
    canvas: "#FFFFFF"
    ink: "#000000"
    ink-2: "#4D4D4D"
    ink-3: "#8C8C8C"
    section-rule: "#000000"
    row-rule: "#D6D6D6"
    tag-line: "#9E9E9E"
    pressed: "#D9D9D9"
typography:
  figure: { fontFamily: SF Pro Condensed, fontSize: 64px, fontWeight: 700 }
  title: { fontFamily: SF Pro Condensed, fontSize: 24px, fontWeight: 700 }
  section-head: { fontFamily: SF Pro Condensed, fontSize: 20px, fontWeight: 700 }
  slab-label: { fontFamily: SF Pro Condensed, fontSize: 15px, fontWeight: 700 }
  row-name: { fontFamily: SF Pro Condensed, fontSize: 13px, fontWeight: 700 }
  note: { fontFamily: SF Pro Condensed, fontSize: 13px, fontWeight: 400 }
  label: { fontFamily: SF Pro Condensed, fontSize: 11px, fontWeight: 700 }
rounded:
  none: 0px
spacing:
  margin: 16px
  row: 55px
  section-head: 42px
  masthead: 48px
  slab: 48px
---

# Design System: Hard Cut (iOS)

All dimensions are iOS points (the front matter writes them as `px`; 1px = 1pt). The reference device is a 393–402pt-wide iPhone, dark appearance. This file describes a *style*. The reference screens happened to be a listings app; their subject, labels and numbers are only examples — carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Hard Cut is a listings sheet printed in black and white, with full-colour pictures pasted onto it. The whole screen — behind the status bar, behind every row, down to the home indicator — is true black (`#000000`). Nothing is raised off it: no cards, no panels, no grouped boxes, no bar fills, no shadows, no blur, no gradients. Every corner is square. Structure comes from **rules**: a 1pt white line (`#FFFFFF`) opens each section, a 1pt dark-grey line (`#3D3D3D`) sits between rows, and both run the full width of the screen, edge to edge, while text keeps a 16pt margin.

Almost all text is one **condensed bold grotesk set in capitals**, small and dense: 24pt for the screen title, 20pt for section heads, 13pt for row names, 11pt for labels, tabs and tags. The only relief is the description line: the same face in Regular 13pt, sentence case, grey (`#B3B3B3`). The page reads like a timetable or a gig poster's small print — tight, even, confident.

The interface itself has **no colour**: white, three greys and black. All colour arrives inside pictures, and pictures are loud — flat poster inks (terracotta, cobalt, mustard, teal, pink), square-cornered, running edge to edge and butting against each other with no gap. The single signal the chrome is allowed is a **6pt red square** (`#FF3B30`) that means "live / now / today".

**Pictures are half the style.** Three of the four reference screens are led by pictures; only the pure list screen is text alone. A home, summary or detail screen should give a quarter to a half of its first viewport to pictures. If the product has no photographs, its objects (a habit, a category, an account, a project, a playlist) get flat poster covers drawn from simple shapes — see Poster art. An app that is black-and-white text on every screen has lost the style.

Emphasis is done with two devices, never with colour. On a picture: the **stamp** — a solid black bar carrying white capitals, cut hard against the image, flush to its left edge. On the black page: the **slab** — one full-width white rectangle with black capitals, the single inverted element on the screen and the primary action.

**Key Characteristics:**
- True black canvas (`#000000`) edge to edge; no cards, panels, bar fills, shadows, blur or gradients
- Radius 0 on everything: pictures, tags, buttons, bars, check boxes, tiles
- One condensed bold grotesk in CAPITALS at 24 / 20 / 13 / 11pt; notes in Regular 13pt sentence case grey
- Full-width 1pt rules: white opens a section, `#3D3D3D` separates rows
- Colourless chrome; colour only inside flat, square, full-bleed pictures; a 6pt red square is the only signal
- Black stamps with white capitals over pictures; one white slab per screen; outlined rectangular tags
- Thin white line icons with no containers; dense 55pt rows, 42pt heads, 48pt masthead and tab bar

## 2. Color Palette & Roles

### Canvas & Rules (dark — the lead appearance)
- **Black** (`#000000`): the only background. Every screen, sheet and bar.
- **Section Rule** (`#FFFFFF`): 1pt, full width. Above every section head, under the masthead, on top of the tab bar.
- **Row Rule** (`#3D3D3D`): 1pt, full width. Above every row in a list; vertical dividers in a stat strip; chart tracks and empty cells.
- **Tag Line** (`#6B6B6B`): the 1pt outline of resting tags and unchecked boxes.
- **Pressed** (`#1F1F1F`): fill of a row while it is being pressed — the only time a row has a fill.

### Text
- **Ink** (`#FFFFFF`): titles, section heads, row names, values, icons, the active tab, the slab's fill.
- **Ink 2** (`#B3B3B3`): descriptions, meta on the right of heads, times, resting tag text, chevrons.
- **Ink 3** (`#737373`): inactive tabs, muted or unavailable values ("CLOSED", "—").

### Signal
- **Live Red** (`#FF3B30`): only ever a 6×6pt square. It marks the item that is live, open, current or today. Never text, never a fill, never an icon tint, never a bar or button. A screen typically has one to three.

### Stamps (same in both appearances)
- **Stamp Black** (`#000000`) bar with **white** (`#FFFFFF`) capitals; secondary stamp text `#B3B3B3`. Stamps sit on pictures, so they do not invert in light mode.

### Pictures (content colour, not UI colour)
Pictures supply all colour: photographs, or flat poster art in 3–4 solid inks. Grounds: terracotta `#D8452A`, cobalt `#1D3FD0`, mustard `#E8AE1E`, deep teal `#0E4B4A`, blush `#F2C9B6`, bone `#EDE5D3`, navy `#10204F`, green `#0D7A5E`, red `#D62839`. Figures: cream `#F3E7CF`, yellow `#F2B231`, pink `#F5C4C0`, orange `#EE6C2B`, near-black `#141414`. These colours stay *inside picture rectangles*. They never tint text, rules, icons, tags, bars or buttons.

### Light appearance
The straight inversion (values in the front matter): white canvas, black ink and section rules, row rules `#D6D6D6`, black slab with white capitals. Stamps stay black.

### Semantic
No green, amber or blue. Done = a white-filled box with a black check; not done = an empty outlined box; unavailable = Ink 3; error = a plain Ink sentence after a red square.

## 3. Typography Rules

### Font Family
- **Everything**: one condensed bold grotesk. SwiftUI: `.system(size:, weight: .bold).width(.condensed)` (SF Pro Condensed Bold); descriptions use the same with `.regular`.
- **React Native / web** (no font loading): iOS `AvenirNextCondensed-Bold` and `AvenirNextCondensed-Regular`; Android `sans-serif-condensed`; web `"Roboto Condensed", "Avenir Next Condensed", "Arial Narrow", sans-serif` with weight 700 / 400. If none resolves, a normal-width bold sans in capitals still works — never substitute a rounded, serif or monospaced face.
- **Chinese**: the condensed face has no Chinese glyphs. Set Chinese in `PingFang SC` — Semibold for every role that is bold capitals, Regular for descriptions — at the same sizes, with +2% tracking. Latin words and numerals inside Chinese text keep the condensed face.

### Hierarchy

| Role | Size | Weight | Case | Colour | Notes |
|------|------|--------|------|--------|-------|
| Figure | 64pt | 700 | — | Ink | One big number per screen at most; line height 1.0 |
| Title | 24pt | 700 | CAPS | Ink | Masthead title; large stamp; stat-strip values |
| Section Head | 20pt | 700 | CAPS | Ink | Opens a section; small stamp on tiles |
| Slab Label | 15pt | 700 | CAPS | Black on white | Only on the slab |
| Row Name | 13pt | 700 | CAPS | Ink | First line of a row; right-hand values; leading time column (Ink 2); back label |
| Note | 13pt | 400 | Sentence | Ink 2 | Second line of a row; paragraphs (line height 1.3) |
| Label | 11pt | 700 | CAPS | Ink 2 / Ink / Ink 3 | Meta beside heads, tags, tabs, status stamps, stat labels, chart labels |

### Principles
- **Capitals do the talking.** Every name, head, label, tab, tag and button is bold capitals. Mixed case appears only in the Regular 13pt note line and in paragraphs.
- **Small and even.** Most of a screen is 13pt and 11pt; hierarchy comes from the 24 → 20 → 13 → 11 steps and from white vs grey. Two weights only: Bold, and Regular for notes.
- **Tracking 0, leading 1.1.** Never letter-space the capitals.
- **Left-aligned.** Text hangs from the 16pt margin; right-aligned text is only trailing meta and values; centred text is only the slab label and tab labels.
- **Running labels** join facts with a spaced middle dot: `SAT 28 NOV  ·  4 ITEMS`. Times and dates sit in a fixed-width leading column so rows align.

## 4. Component Stylings

Each component says what it looks like, what content it suits, and what it does not.

### Rules
- **Section rule**: 1pt, `#FFFFFF`, full screen width (no side inset).
- **Row rule**: 1pt, `#3D3D3D`, full screen width.
- A section is always: section rule → section head → (row rule → row) × n. The last row of a section needs no closing rule if another section rule follows; the last row on a screen may be closed with a row rule.

### Masthead (top of every top-level screen)
- 48pt tall, 16pt side padding, directly under the status bar, black, followed by a section rule
- Left: screen or product title, 24pt bold caps, Ink
- Right: one meta label, 11pt bold caps, Ink 2 (date, range, count), then one 17pt line icon in Ink, 14pt to its right
- **Issue line** (optional, under the masthead rule): 30pt tall, 11pt caps — a short Ink label left, an Ink 2 summary right — closed by another section rule. Suits a one-line status of the whole screen ("NO. 48" / "14 THIS WEEK  ·  2 OPEN NOW"; "DAY 212" / "5 OF 7 DONE  ·  1 LEFT TODAY").
- Not for: large collapsing or centred titles, avatars, greeting sentences.

### Nav row (pushed screens)
- 44pt tall, 16pt padding, no rule beneath when a picture follows
- Left: back arrow line icon 17pt + parent name in 13pt bold caps, 10pt gap, both Ink
- Right: one or two 17pt line icons, 20pt apart

### Section head
- 42pt tall, 16pt padding, baseline-aligned: title 20pt bold caps Ink on the left; meta 11pt bold caps Ink 2 on the right
- Always has a white section rule above it
- Suits: day names, categories, "RECENT", "THIS MONTH". The meta is a fact, not a link ("29 NOV  ·  3 ITEMS"); if it must be tappable ("SEE ALL"), keep it the same 11pt Ink 2 caps with no arrow or colour.

### List row (the workhorse)
- 55pt tall, 16pt side padding, vertically centred, row rule above
- **Leading column** (optional), 56pt wide: a time, date, index or short number in 13pt bold caps Ink 2
- **Two lines**, 3pt apart: name 13pt bold caps Ink, one line; note 13pt Regular sentence case Ink 2, one line. If the item is live/current, a 6pt red square precedes the name with a 7pt gap.
- **Trailing**: an outlined tag (see Tags) holding a short code or state, then a 12pt light chevron in Ink 2, 12pt to its right. Either may be dropped.
- Suits: anything scheduled or enumerable — events, tasks, habits, transactions, tracks, messages, settings. Put the scannable key (time, amount, count) in the leading column or the trailing tag.
- Not for: long text that needs three lines, rows with thumbnails larger than the row (use tiles), rows inside a box. Do not round, fill or inset rows; do not put coloured category icons in front of them.

### Value row
- 56pt tall, same two-line left side as a list row, no leading column
- Right: a value in 13pt bold caps Ink ("09:00 – 18:00", "£42.50", "12 DAYS"); a muted or empty value in Ink 3
- Suits: label–value facts such as hours, totals, per-item statistics, settings with a current value.

### Check row (derived — the reference has none)
When the product needs done / not-done, use a list row and replace the trailing chevron with a **22pt square box**, radius 0 (a tag may stay before it):
- Not done: 1pt outline `#6B6B6B`, empty
- Done: filled `#FFFFFF` with a black line check (14pt, stroke 2.5). The name stays white capitals; the note may say what was logged. No strike-through, no green, no dimming of the whole row.
- A count or streak ("12 D") can sit in an outlined tag 12pt before the box. Check boxes and done marks do not count as the screen's "one inverted element" — that limit is about buttons.

### Tags
- 28pt tall, 10pt side padding, 1pt outline, **no fill**, radius 0, 11pt bold caps, 8pt apart
- Resting: outline `#6B6B6B`, text Ink 2. Active/selected: outline and text `#FFFFFF`.
- A **tag row** is 52pt tall with 16pt padding. Keep labels short so the row fits the width (5 tags at most on a phone); if it cannot fit, let it scroll horizontally rather than wrapping or shrinking.
- Suits: filters, segmented choices, attributes, short codes in rows, secondary quick actions ("LOG", "SKIP", "+ NOTE").
- Not for: the primary action (that is the slab), long phrases, anything with a filled or tinted background.

### Stat strip
- 62pt tall, between two section rules; 2–4 equal cells, each left-aligned with 16pt leading padding; cells divided by 1pt × 36pt vertical row rules
- Cell: value 24pt bold Ink; 2pt below, label 11pt bold caps Ink 2. One cell may carry a red square before its label (5pt gap) if it counts something live.
- Suits: the 2–4 headline counts of a screen. Not for: sentences, trends with arrows, coloured deltas.

### Figure (derived — for a single hero number)
- 64pt bold Ink, line height 1.0, left on the 16pt margin; 10pt to its right an 11pt bold caps label of one or two lines whose last line shares the figure's baseline (first line Ink, second Ink 2: "DAY STREAK" / "BEST 31")
- Sits in a band 96pt tall between two section rules. One per screen at most; if there are several numbers of equal rank use the stat strip instead.
- No ring, no tile, no coloured backdrop.

### Pictures and stamps
- **Hero picture**: full-bleed (screen edge to screen edge), square corners, 200–260pt tall, or half the free height when two stack. Pictures butt against rules and against each other with **0 gap**.
- **Status stamp**: black bar 24pt tall, 10pt side padding, 11pt bold caps white; optional red square before the text (6pt gap). Flush to the picture's left edge, 16pt below its top.
- **Title stamp**: black bar with 24pt bold caps white, 12pt side padding, 38pt tall, flush to the picture's left and bottom edges; one line, hugging its text.
- **Key row** (optional, under the title stamp, still on the picture): a 44pt black square with a white 17pt line arrow (↗), followed by a 44pt-tall black strip holding 11pt bold caps `#B3B3B3` meta, 12pt trailing padding, no leading padding. The title stamp then sits directly on top of it.
- Suits: the one or two featured things on a screen — the current item, today's focus, the next thing up. The stamp carries its name; the status stamp its state.
- Not for: decoration without a subject, text laid directly on the image without a bar, scrims, rounded image cards, captions under the picture.

### Poster art (covers when the product has no photographs)
- One ground colour fills the rectangle; on it, 2–4 **large** flat shapes in two or three other inks: a disc (a sun, 30–40% of the short side); stepped blocks or a staircase; a row of arches (rectangles with fully rounded tops); stripes; a grid of small windows. Shapes overlap and are cropped by the picture's edges (`overflow: hidden`).
- No outlines, gradients, shadows, texture, icons, emoji or lettering inside the art. Keep the bottom-left quiet so stamps read.
- Each object keeps its own ground colour and motif wherever it appears (hero, tile). Neighbouring covers use contrasting grounds.
- In React Native build it from absolutely positioned `View`s (discs and arch tops use `borderRadius`; nothing outside a picture ever does).
- It is a cover for a *thing*, never a coloured panel behind numbers or controls.

### Tile grid
- Square tiles, 3 across, **0 gap**, full-bleed; each tile is a picture with a small stamp (20pt bold caps, 8pt side padding, 34pt tall) flush bottom-left
- A live tile carries a 22pt black square with the 6pt red square centred, flush top-left. A tile may instead carry a 22pt-tall black stamp there with one short 11pt caps fact ("96%", "NEW"), 8pt side padding
- Suits: a browsable index of 6–12 things (3 across; 6 make two rows), each with its picture or poster cover and named by a short code or word — venues, categories, habits, albums, projects. Not for: plain stat cards — a tile is always a picture.

### Cell grid (derived — calendars, month views)
The colourless cousin of the tile grid. It stays mostly black — do not fill whole cells white.
- 7 columns edge to edge, cells 44pt tall, a 1pt `#3D3D3D` rule under every row of cells and no vertical lines; above, a 24pt row of weekday letters (11pt caps Ink 2). Numbers and letters sit 8pt in from each cell's left edge, numbers 8pt from its top.
- Done day: number 13pt bold Ink, and a **4pt white bar along the cell's bottom edge, full cell width** — consecutive done days join into one unbroken white line, so a streak is visible as a line.
- Partly done: number Ink, the bar only as wide as the share done, from the left. Missed or future: number Ink 3, no bar. Slots outside the month stay blank.
- Today: a 6pt red square at the cell's top-right, 8pt in.
- Close the grid with a section rule. No rounded cells, no gaps, no opacity ramps, no colour scales.

### Bar chart (derived)
- 7 equal slots inside the 16pt margins. Each bar is a square-cornered solid `#FFFFFF` rectangle, 60% of its slot wide, left-aligned in the slot, standing on a full-width white rule. Tallest bar 96pt on a statistics screen, **48pt on a home screen**.
- Empty or future slot: a 4pt-tall `#3D3D3D` block of the same width.
- 6pt under the rule: slot labels, 11pt bold caps Ink 2, left-aligned with their bars. The current slot's label is Ink and a red square sits 4pt above its bar's top-left corner.
- 14pt of black above the tallest bar and below the labels. Value labels, if needed, 11pt bold Ink above bars. No axes, gridlines, legend, line or area fills.
- Many slots (14–31): bars 6–8pt wide, label every 7th.
- **Progress bar**: 4pt tall, square ends, track `#3D3D3D`, fill `#FFFFFF`; state the ratio in type beside it.

### Slab (primary action)
- Full content width (16pt side margins), 48pt tall, fill `#FFFFFF`, label 15pt bold caps black, centred, radius 0; pressed `#D9D9D9`
- Usually pinned above the tab bar with 12pt of black above and below
- **One per screen.** Its label is a verb phrase: "OPEN THE MAP", "LOG TODAY", "ADD ENTRY".
- Secondary actions are tags or line icons, never a second slab, never a grey-filled button.

### Text tabs (in-page)
- A 40pt row, 16pt padding, labels 11pt bold caps 26pt apart, left-aligned; active Ink with a 1pt white underline at the row's bottom edge spanning the label; inactive Ink 3; a section rule closes the row
- Suits: 2–5 views of one object or period ("INFO / WORKS / VISIT", "WEEK / MONTH / YEAR").

### Tab bar (bottom)
- Black, 48pt tall plus the bottom safe area, a white section rule across its top
- The reference draws tabs as **text only**: 3–5 equal slots, each an 11pt bold caps label centred; active Ink with a 1pt white underline 6pt below the label, spanning the label's width; inactive Ink 3. Prefer this.
- If the product needs icons: a 20pt line icon (stroke 1.5) above the same label, 4pt gap, bar 56pt; same colours, underline under the label. No pill, no filled icon, no red, no blur, no floating capsule.

### Floating action (derived)
The reference puts the primary action in the slab, so prefer that. If a floating add button is required: a **56pt white square**, radius 0, black 24pt line plus, no shadow, 16pt from the trailing edge and 16pt above the tab bar's rule. It then counts as the screen's one inverted element — do not also show a slab.

### Inputs (derived)
- Text field: 48pt tall, no fill, 1pt outline `#6B6B6B` (focused `#FFFFFF`), radius 0. On/off: a check box or a pair of tags.

### Icons
- Line icons only, white, 17pt in bars (stroke ≈1.5), 12pt light chevrons in rows. No filled icons, no tinted icon tiles, no emoji, no icon in front of list rows.

## 5. Layout Principles

### Spacing System
- Side margin: 16pt for all text; **0pt** for rules, pictures and grids
- Heights: masthead 48 · issue line 30 · nav row 44 · section head 42 · list row 55 · value row 56 · tag row 52 · stat strip 62 · figure band 96 · text tabs 40 · slab 48 · tab bar 48
- Small gaps: 3 (between a row's two lines), 6–7 (red square to text), 8 (between tags), 12–14 (around the slab, paragraph to tags)
- There is no "section gap": sections are separated by the white rule alone, with no empty band above it

### How a common home screen is assembled
A typical home (summary numbers + small chart + quick actions + recent list + tabs), top to bottom:
1. **Masthead** — product or screen title in 24pt caps; date on the right; one line icon. Section rule.
2. **Issue line** — one 11pt status line for the day. Section rule. (Optional.)
3. **Hero picture**, 160–200pt, for the featured thing — what is current, next or newest — with a status stamp, its name in a title stamp and a key row of meta. Use poster art if there is no photo. This is the default opening; replace it with the **figure** band only when the product truly has no objects, just one number.
4. **Stat strip** — 2–4 summary numbers. Section rule.
5. **Small chart** — section head ("THIS WEEK" + meta), then the 7-slot bar chart at 48pt.
6. **Quick actions** — a tag row.
7. **Recent list** — section rule, section head, list or check rows.
8. **Slab** pinned above the **tab bar**.

The page scrolls under the pinned slab and tab bar; rows may be cut off by them. If the first viewport is tight, drop in this order: issue line, tag row, chart. Never shrink rows or type, never drop the picture first, and do not wrap any step in a box.

A **statistics or summary screen** is built the same way: masthead → (text tabs for the period) → stat strip → cell grid or 96pt bar chart → a tile grid of the objects with one fact stamped on each, or value rows → tab bar.

### Screen archetypes seen in the reference
- **Cover**: masthead → issue line → two hero pictures stacked with 0 gap, each stamped → tab bar
- **Listing**: masthead → tag row → sections of list rows → tab bar (text only; one red square)
- **Index**: masthead → stat strip → 3-across tile grid → slab → tab bar
- **Detail**: nav row → hero picture with stamps → a 42pt meta line (13pt caps: Ink left, Ink 2 right) + row rule → text tabs → paragraph (13pt Regular Ink 2, 14pt above) → tag row → section rule → section head → value rows

### Whitespace Philosophy
- **Dense, not cramped**: small type, 55pt rows, rules do the separating; there is no empty band between sections
- **Black is the margin**: if content ends early the rest stays empty black; never stretch components or add filler panels
- **Edge to edge**: rules, pictures and grids touch both screen edges; only text is inset
- **Radius**: 0pt on everything; there is no second step

## 6. Depth & Elevation

Completely flat, one plane. There are no shadows, blur, glass, gradients, scrims over pictures or glows anywhere. Layering is expressed in only two ways: a solid black stamp on a picture, and a solid white slab on the black page.

### Motion
Hard and short (120–180ms). Pressed rows flash `#1F1F1F`, the slab `#D9D9D9`; nothing scales, bounces or fades slowly.

## 7. Do's and Don'ts

### Do
- Paint every screen true black `#000000`, including bars and the area behind the home indicator
- Set names, heads, labels, tabs, tags and buttons in condensed bold capitals; notes in Regular 13pt sentence case `#B3B3B3`
- Separate with full-width 1pt rules: white before a section, `#3D3D3D` before a row
- Keep every corner square
- Let pictures bring all the colour, full-bleed and gapless, with black stamps cut over them; give objects poster covers when there are no photos, and lead home and summary screens with them
- Use the 6pt red square — and only it — to say live / now / today
- Give each screen at most one white slab; use outlined tags for filters, codes and secondary actions
- Build numbers from the stat strip, the figure, white square bars and the cell grid

### Don't
- Don't use rounded corners, capsules or pills on anything
- Don't add cards, panels, grouped lists, tinted bands, shadows, blur, glass or gradients
- Don't colour the interface: no accent hue for links, buttons, icons, tabs, chart bars or tags; no green for success; red only as the 6pt square
- Don't set titles or labels in mixed case, letter-space the capitals, or use a rounded, serif or mono face
- Don't put a second slab or a grey filled button on a screen; don't fill tags; don't use filled or coloured icons
- Don't lay text straight onto a picture — put it on a black stamp
- Don't inset rules or pictures from the screen edges
- Don't draw rings, donuts, gauges, area charts or rounded bars
- Don't use system `List` / `Form` / `TabView` / large-title chrome — it brings rounded groups, blur and capsules

### Reference habits (follow by default, adapt when the product needs)
- The reference has text-only tabs → if icons are needed, see Tab bar
- It has no floating button → see Floating action
- It never shows a number above 24pt — numbers live in the stat strip → for one hero number, see Figure
- It has no checkboxes, charts, calendars or inputs → see the *derived* components, which are drawn in the same language
- Its pictures are flat poster art → photographs work the same way, square and full-bleed
- Its list screen has no picture at all → fine for lists and settings, not for every screen of an app

## 8. Responsive Behavior

- **Widths**: 393–402pt is the reference. Narrower: tag rows scroll, hero 160pt. Wider: hero up to 280pt. Rows, type and the 3-across tile grid do not change.
- **Safe areas**: black runs under the status bar (light content) and the home indicator; the masthead starts at the top inset, the tab bar sits above the bottom inset; rules and pictures ignore side insets

## 9. Agent Prompt Guide

### Quick Color Reference
- Canvas `#000000` · Ink `#FFFFFF` · Ink 2 `#B3B3B3` · Ink 3 `#737373`
- Section rule `#FFFFFF` · Row rule `#3D3D3D` · Tag outline `#6B6B6B` · Pressed row `#1F1F1F`
- Live square `#FF3B30` (6pt) · Stamp `#000000` with `#FFFFFF` text · Slab `#FFFFFF` with `#000000` label

### Example Component Prompts
- "Draw a Hard Cut poster cover with plain Views: a 393×180pt rectangle filled `#1D3FD0` with `overflow: hidden`; a 90pt `#F2B231` disc upper left; a staircase of eight `#F5C4C0` blocks rising to the right and cropped by the right edge; one `#141414` arch on the top step. No outlines, no gradients."

### Iteration Guide
1. The page is flat `#000000` — if you see a card, a panel, a shadow or a rounded corner, remove it
2. Every label is condensed bold CAPITALS at 24 / 20 / 13 / 11pt; only notes are Regular sentence case, grey
3. Rules are full width: white opens a section, `#3D3D3D` precedes a row; text sits 16pt in; rhythm is 48 / 42 / 55pt with no empty bands
4. The chrome has no colour; colour lives only inside square, full-bleed pictures — and a home or summary screen should have some
5. Red is a 6pt square and nothing else
6. Text on a picture always sits on a black stamp, flush to the picture's left edge
7. One white slab per screen; everything else that is tappable is a row, an outlined tag or a line icon
8. Numbers: stat strip, one 64pt figure, white square bars on a white rule, a month grid with white streak lines
9. When the product needs something the reference lacks, build it from a rule, an outline, a white fill or a black stamp — never from a radius, a tint or a shadow
