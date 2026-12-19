---
version: alpha
name: Jade Tessera
description: "A dark collector's style: true-black page, borderless charcoal panels, floating smoked-glass controls, rounded bold titles and figures, and one clear jade used only as a solid fill with near-black ink. Square pictures carry all other colour; five flat poster hues give tags an identity."
colors:
  page: "#000000"
  panel: "#1C1C1E"
  panel-2: "#2A2A2D"
  glass: "rgba(38,41,39,0.80) + blur 24"
  glass-on-black: "#1E201F"
  glass-keyline: "rgba(255,255,255,0.10)"
  hairline: "rgba(255,255,255,0.08)"
  text: "#FFFFFF"
  text-2: "#9A9AA0"
  text-3: "#636368"
  jade: "#2FCDA5"
  jade-rest: "rgba(47,205,165,0.34)"
  ink-on-fill: "#06110E"
  tag-crimson: "#C23B55"
  tag-sun: "#F7D038"
  tag-sky: "#43C0D7"
  tag-tangerine: "#F5854A"
  tag-violet: "#C583E8"
typography:
  display: { fontFamily: SF Pro Rounded, fontWeight: 700, sizes: "60 / 30 / 26 / 20 / 12.5px" }
  row-title: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 500 }
  row-sub: { fontFamily: SF Pro, fontSize: 14px, fontWeight: 400 }
  section-label: { fontFamily: SF Pro, fontSize: 15px, fontWeight: 500 }
  capsule-label: { fontFamily: SF Pro, fontSize: 12px, fontWeight: 700 }
rounded: { wall: 0px, chip: 3px, bar: 5px, picture: 6px, tile: 12px, panel: 22px, full: 9999px }
spacing: { side: 20px, tile-gap: 8px, row-gap: 14px, panel-pad-x: 16px, label-to-panel: 10px, section-gap: 24px, bottom-clearance: 110px }
---

# Design System: Jade Tessera (mobile)

All dimensions are points on a 393–440pt-wide phone. This file describes a *style*; the sample screens it was measured from are only examples, and none of their subject matter is part of it. Carry the treatment to whatever the product is.

Two kinds of statements appear below. **Rules** define the style ("always / never"). **Sample choices** are things one sample screen happened to do, marked as such: prefer them, but when the product needs something else, build it as described. Never turn a sample choice into a prohibition. Parts marked *derived* were not in the sample; they are built from its vocabulary.

## 1. Visual Theme & Atmosphere

Jade Tessera is a black display case. The page is true black (`#000000`) from the status bar to the home indicator, and everything on it is one of three materials. **Pictures** — square, flat-coloured, poster-like — are the content and bring nearly all the colour. **Charcoal panels** (`#1C1C1E`, 22pt corners, no border, no shadow) group rows and figures into quiet blocks. **Smoked glass** is reserved for things that float: round buttons, paired-icon capsules, the tab capsule. Nothing else has depth.

Against that, one colour does the talking: a clear jade (`#2FCDA5`). It is never a tint, glow or outline — always a **solid fill with near-black ink on it** (`#06110E`): a state capsule, an action capsule, a tag tile, the tallest bar of a chart, an 8pt dot. A screen carries one to five small jade fills and no other saturated UI colour, so state and action are found instantly. Five flat poster hues (crimson, sun, sky, tangerine, violet) exist only to give *tags and categories* an identity; they appear as tiles, 10pt chips and bar segments, never as backgrounds, text or icons.

The voice is friendly but not childish: screen titles, big figures and tile labels are a **rounded bold grotesk**, white on black; rows are the plain system grotesk, white Medium over grey Regular. Type is large — 30pt titles, 17pt row titles, 60pt hero figures — and rows are tall (68–80pt) because each leads with a picture.

**Key Characteristics:**
- True-black page `#000000`; never grey, gradient or tinted
- Borderless charcoal panels `#1C1C1E`, radius 22 — the only container
- Charcoal glass (tint over blur, 1pt white-10% keyline, soft black shadow) for floating controls only
- One jade `#2FCDA5`, always a solid fill carrying `#06110E` ink
- Five poster hues as tag identity: `#C23B55` `#F7D038` `#43C0D7` `#F5854A` `#C583E8`
- Rounded bold for titles, figures and tile labels; plain grotesk for rows
- Every list row leads with a square picture, radius 6; hairlines (white 8%) start at the text edge
- States and actions are capsules: 24pt state, 30pt inline tag, 54pt primary button
- Radius ladder 0 · 3 · 5 · 6 · 12 · 22 · capsule; no shadows except under glass

## 2. Color Palette & Roles

### Lead
- **Jade** (`#2FCDA5`): positive/complete state capsule, the single primary button, selected tag tile, the highlighted chart bar, 8pt "yes" dots. Pressed `#25A887`.
- **Jade Rest** (`#2FCDA5` at 34% opacity): the non-highlighted bars of a chart. The only translucent use of jade.
- **Ink on Fill** (`#06110E`): all text and glyphs on jade and on the bright tag hues. Never white on jade.

### Canvas & Surfaces
- **Page** (`#000000`): every screen, edge to edge, including behind bars.
- **Panel** (`#1C1C1E`): grouped rows, stat strips, inline tag capsules, input fields.
- **Panel 2** (`#2A2A2D`): the "off" state inside a panel — an empty dot, an empty bar stub, a progress track, a pressed row.
- **Glass**: `rgba(38,41,39,0.80)` over a 24pt background blur (native: an ultra-thin dark material tinted `#1B1E1C` at 62%), a 1pt *inner* keyline white 10% (an inset stroke or inset box-shadow; it does not add to the box size), shadow black 45% blur 16 y 8. Over the black page glass must resolve to dark charcoal, about `#1E201F` — as light as a panel and clearly lighter than the page. If it looks near-black, raise the tint, not the keyline.
- **Hairline** (white 8%): 1pt row separators and 1×40pt stat dividers.
- **Active lozenge** (white 16%): the selected item inside a glass or charcoal capsule.

### Text
- **Primary** (`#FFFFFF`): titles, row titles, figures.
- **Secondary** (`#9A9AA0`): sublines, section labels, units beside figures, legends.
- **Tertiary** (`#636368`): rank numerals, axis labels, disabled.
- On glass, inactive labels are white at 72%.

### Tag Hues (identity only)
| Hue | Value | Label ink on it |
|-----|-------|-----------------|
| Jade (also the "all / default" tag) | `#2FCDA5` | `#06110E` |
| Crimson | `#C23B55` | `#FFFFFF` |
| Sun | `#F7D038` | `#06110E` |
| Sky | `#43C0D7` | `#06110E` |
| Tangerine | `#F5854A` | `#06110E` |
| Violet | `#C583E8` | `#06110E` |

One hue per tag, reused wherever that tag appears (tile, chip, chart segment, legend). More than six categories: repeat hues, don't invent new ones.

### Semantic
- **Done / positive**: jade fill. **Pending / warning**: sun fill, ink label. **Destructive / error**: crimson fill, white label. **Off / missed**: Panel 2 fill.
- A delta is a jade State Capsule, not coloured text.

### Light appearance (derived, not sampled)
Page `#F5F5F2`, panels `#FFFFFF`, text `#111113` / `#6B6B70` / `#A3A3A8`, jade `#149C7A` with white ink, glass white 80%. Dark is the default.

## 3. Typography Rules

### Font Family
- **Display**: SF Pro Rounded Bold (`ui-rounded`; fallbacks Nunito, Varela Round). Screen titles, standalone figures, tile labels, chart call-outs, rank numerals.
- **Text**: SF Pro (system grotesk). Rows, labels, capsules, buttons, tabs.
- **Chinese**: the rounded face has no CJK glyphs. Display roles use the stack `ui-rounded, "SF Pro Rounded", "PingFang SC", sans-serif`: digits and Latin stay rounded, Chinese falls through to PingFang SC. Weight: 600 for Chinese-only titles and tile labels, 700 when the string is mostly digits. Chinese body is PingFang SC Regular / Medium.
- **Glyphs**: sizes below are symbol font sizes; with an outline icon library draw the box about 3pt larger at stroke 2–2.25. Tab glyphs are filled where the set offers fills, otherwise stroke 2.25.

### Hierarchy

| Role | Font | Size | Weight | Colour |
|------|------|------|--------|--------|
| Hero figure (one per screen) | Rounded | 60pt | 700 | white |
| Screen title | Rounded | 30pt | 700 | white |
| Stat figure | Rounded | 26pt | 700 | white |
| Row figure (17pt in log rows) | Rounded | 20pt | 700 | white |
| Rank numeral | Rounded | 17pt | 700 | `#636368` |
| Tile label, two centred lines | Rounded | 12.5pt | 700 | ink |
| Chart call-out | Rounded | 12pt | 700 | jade / `#9A9AA0` |
| Row title, one line | Text | 17pt | 500 | white |
| Button label | Text | 17pt | 600 | ink |
| Unit beside hero figure | Text | 17pt | 500 | `#9A9AA0` |
| Log-row key; body text (Regular, line height 24) | Text | 16pt | 500 | white |
| Section label, sentence case | Text | 15pt | 500 | `#9A9AA0` |
| Compact title on glass | Text | 15pt | 600 | white |
| Meta under a title | Text | 15pt | 400 | `#9A9AA0` |
| Row subline | Text | 14pt | 400 | `#9A9AA0` |
| Stat label / inline tag | Text | 13pt | 400 / 500 | `#9A9AA0` / white |
| Capsule label / legend | Text | 12pt | 700 / 500 | ink / `#9A9AA0` |
| Axis label | Text | 11pt | 500 | `#636368` |
| Tab label | Text | 10pt | 600 | white / white 72% |

### Principles
- **Rounded bold is for names and numbers, not sentences.** Anything longer than about three words is the plain grotesk.
- **Two weights per row**: Medium white over Regular grey. Rows never use Bold; capsules and figures do.
- **Figures stand alone**: rounded face, with the unit as a small grey word beside or under it.
- **Sentence case everywhere.** No uppercase eyebrows, letter-spacing, thin weights, serif or mono.

## 4. Component Stylings

### Buttons

**Primary Capsule**
- 54pt tall, full content width (20pt side margins), capsule, jade fill, label 17pt Semibold `#06110E`, centred, no icon needed
- Sample choice: pinned to the bottom of a detail screen on an opaque page-black strip (10pt above the button, 4pt below it, then the safe area) with no tab bar beneath; content is simply cut by the strip. Prefer that on pushed screens. Inline at the end of a form is also fine.
- Use for: the one commit action of a screen (add, log, save). Not for: navigation, filters, or a second action (that is a Charcoal Capsule).

**Charcoal Capsule (secondary; derived)**
- Same shape, Panel `#1C1C1E` fill, white 17pt Semibold label. Half-width pairs sit side by side with an 8pt gap, the jade one on the right.

**Glass Round Button**
- 44pt circle of glass, one 17pt Medium white glyph. Back, sort, close, add.
- **Glass Pair**: a 44pt-tall glass capsule holding two glyphs 22pt apart with 18pt side padding — two related utilities (view mode + shuffle, refresh + alerts, tag + more).
- **Glass Text Capsule**: 44pt tall, 16pt side padding, 15pt Semibold white label + 11pt bold chevron-down, 6pt gap — a picker for the screen's scope (a year, an account, a range).
- These live in the top row, right-aligned (back button left). At most one left and one right. Not for: primary actions, anything inside a panel.

**Jade Action Circle (the floating add button; derived)**
- When the product needs a floating "+": the 60pt round slot beside the tab capsule becomes solid jade with a 20pt `#06110E` plus glyph, same shadow as glass. There is no separate FAB hovering over content; it shares the tab bar's baseline. If the screen already has a Primary Capsule, keep that slot glass.

### Core Atoms

**Tag Tile**
- 70×70pt, radius 12, flat fill in one tag hue, label 12.5pt rounded Bold on two centred lines in `#06110E` (white only on crimson). 8pt gaps. Selected: a 2.5pt inner ring, white 95%.
- In a horizontal row that scrolls, starting at the 20pt margin; let the last visible tile be cut by the screen edge. Sits 16pt below the top row; 14pt above a picture wall, 22pt above a section label. For a *fixed* set of 3–5 (quick actions), tiles may instead stretch to equal widths across the content width, still 70pt tall; a 20pt ink glyph above a one-line label is allowed.
- Use for: filters, categories, collections, quick actions. The label is the name only — two short words on two lines, or one word on one line; no counts. A row filters one dimension and may open with an "All" tile in jade; a second dimension (state, sort) goes in a Glass Text Capsule or a segmented control. Not for: stats, long text, images; never a gradient, an icon badge, or two hues in one tile.

**State Capsule**
- 24pt tall, 11pt side padding, capsule, label 12pt Bold `#06110E`. Jade = done / here / positive; sun = pending / upcoming; in progress (derived) = Panel 2 fill with a white label. One or two words, or a short delta ("+38 on last year").
- Sits at the trailing edge of a row (with an optional 12pt grey line 5pt beneath it for a date), or at the far right of the hero-figure line.
- Not for: categories (use Inline Tag), counts, buttons.

**Inline Tag**
- 30pt tall capsule, Panel fill, 12pt side padding: a 10pt square chip (radius 3) in the tag's hue, 7pt gap, label 13pt Medium white. 8pt between tags; wrap to a second line rather than scroll.
- Use for: the categories an item belongs to, shown under its title. Not for: state or tappable filters (Tag Tiles).

**Picture (thumb)**
- Square, radius 6, no border, no shadow. 56pt in standard rows, 48pt in ranked rows, 46pt in the glass mini-capsule, 64% of screen width as a detail hero.
- Pictures are flat and poster-like: 2–4 solid colours, simple geometry (discs, bands, arches, waves, grids), each on its own ground — some cream or pastel, some near-black — so a column of them reads as a varied shelf. Real images are cropped square. An item with no image gets a drawn tile: a muted solid ground with one or two overlapping shapes, or a 1–2 character rounded-Bold initial. Never a grey placeholder or a glyph on charcoal for every row — the varied squares are half the style.

**Section Label**
- 15pt Medium `#9A9AA0`, sentence case, indented 6pt from the panel's left edge, 24–26pt below the previous block, 10pt above its panel. May carry a count ("Reading · 3"). A "See all", when needed, is a 15pt Medium white word at the right.

### Panels & Rows

**Grouped Panel**
- Panel fill, radius 22, 16pt horizontal padding, 4pt vertical padding, full content width. Rows inside separated by 1pt hairlines that begin at the row's text edge and run to the panel's inner right edge; no hairline after the last row. 2–6 rows per panel; split longer lists into labelled groups.
- Not for: a single headline number or decoration. Never nested, bordered or colour-filled.

**Picture Row** — the default list row
- 80pt tall (12pt vertical padding around a 56pt picture). Picture, 14pt gap, title 17pt Medium white over subline 14pt grey (3pt apart), flexible space, then one trailing element: a State Capsule (with optional 12pt grey date under it), a 20pt rounded figure (its unit, if any, 12pt grey right after it), or nothing. Progress in a row is that figure, not a bar. Hairline inset 70pt.
- Use for: any item with a name and a maker / source / place. Not for: settings or key-value facts (Plain Row).

**Ranked Row**
- 68pt tall: rank numeral (17pt rounded Bold `#636368`, 14pt wide), 14pt, 48pt picture, 14pt, title + subline (2pt apart), trailing 20pt rounded Bold white figure. Hairline inset 90pt.
- Use for: top-N lists, leaderboards, "most used". Three to five rows.

**Log Row**
- About 48pt tall (14pt vertical padding): 8pt dot (jade = positive outcome, Panel 2 = neutral), 12pt gap, date or key 16pt Medium white in a fixed 64pt column, detail 15pt grey, trailing 17pt rounded Bold figure. Hairline inset 20pt. Panel vertical padding 2pt.
- Use for: history and any dated line without a picture.

**Plain Row (derived)**
- 52pt tall: label 17pt Medium white, trailing value 15pt grey or a 13pt bold chevron-right `#636368`. For settings and facts.

**Text Row (derived)**
- For notes, quotes, comments: 14pt vertical padding, body 16pt Regular white with 24pt line height (up to ~6 lines), then a 13pt grey meta line 8pt below (page, time, source). A 10pt hue chip may precede the meta line to show the note's category; an 8pt jade dot instead marks a starred one. No trailing element. Hairlines full-width inside the panel padding. Show two or three per panel on the first screen.

### Data

**Hero Figure**
- One line on bare black, 18pt under the title row: number 60pt rounded Bold white, unit 17pt Medium grey on the same baseline 10pt after it, and — optionally — a jade State Capsule at the far right with a delta. No panel, no icon, no label above.
- Use for: the single number that answers "how am I doing" (a count, a total, a balance, a streak). For currency, the symbol is part of the number; a budget or denominator is the grey unit ("/ 4,000"). Above 5 characters drop to 48pt. Not for: two competing numbers — the others go into a Stat Strip.

**Bar Chart**
- On bare black directly under the hero figure, 158pt tall including labels (shrink to 110pt when it shares the screen with many modules). Evenly slotted bars, each `slot − 9pt` wide (about 20pt for 12 bars; never wider than 28pt — with fewer bars keep 28pt and centre each in its slot), radius 5, bottoms aligned. All bars Jade Rest (34%); **one** bar — the peak or the current period — solid jade. A zero value is a 3pt Panel 2 stub. Axis letters 11pt Medium `#636368` centred under each bar, the highlighted one white. Call-outs: the value in 12pt rounded Bold sits 4pt above the highlighted bar in jade, and optionally above one other bar (the lowest) in grey. No grid, no y-axis, no baseline rule.
- Use for: 5–14 periods of one measure. More than 14: thin the bars to `slot − 3pt`, radius 3, label every fourth. Not for: multiple series. A required trend line (derived) is a 2pt jade polyline, no fill, one 8pt jade end dot.

**Stat Strip**
- A panel (radius 22, padding 18pt horizontal, 16pt vertical) with three equal cells left-aligned: figure 26pt rounded Bold white over label 13pt grey, 2pt apart. Cells divided by 1×40pt hairlines with 18pt before the next figure. 20pt below the block above.
- Use for: three supporting numbers (counts, percentages, durations). Two or four cells also work; never stack two strips.

**Share Bar**
- A 14pt-tall row of flat segments, one per tag hue, radius 4, 3pt gaps, widths proportional; 4pt side inset. 12pt below: a legend line of 9pt chips (radius 3) + 12pt Medium grey names, spread across the width. 24pt above it.
- Use for: how a whole splits across 2–5 tags. **Progress (derived)**: the same 14pt bar with a Panel 2 track and one jade segment for a single goal; put "62%" in a jade State Capsule or a stat cell, not on the bar.

### Navigation

**Top Row**
- Starts 6pt under the safe area, 44pt tall, 20pt margins. Default form: screen title 30pt rounded Bold at the left, glass control(s) at the right. Pushed screens: Glass Round back button left, Glass Pair right, no title in the bar — the title comes later in content. No bar background, no hairline; content scrolls under the glass.
- Sample choice: the picture-wall screen uses a compact form — Glass Round left (sort, search or profile), a centred two-line title (15pt Semibold white over 13pt grey), Glass Pair right. Use that form only when the first thing under the bar is a tile row or full-bleed pictures.

**Glass Tab Capsule**
- Floats 20pt from each side, sitting just above the home indicator. A 60pt-tall glass capsule with 4pt padding holds 2–4 equal items, each a 52pt-tall cell: filled glyph 19pt Medium, 3pt, label 10pt Semibold. Inactive white 72%; active pure white on a white-16% capsule lozenge filling its cell. 10pt to its right, a separate 60pt glass circle with a 20pt Semibold glyph (search by default, or the Jade Action Circle).
- Five tabs: drop the round slot and let the capsule span the full width. No jade in the tab bar except the action circle. Scrolling content needs 110pt of bottom padding so the last row clears the glass.
- Sample choice: top-level screens show the tab capsule; the pushed detail screen replaces it with a pinned Primary Capsule. If a product wants tabs on every screen, keep the capsule and move the primary action into the round slot.

**Glass Mini-Capsule**
- 62pt tall glass capsule floating 10pt above the tab capsule, same side margins: 46pt picture (14pt from the left), 12pt, title 15pt Semibold white over 13pt white-70% status line, trailing 20pt filled white glyph 22pt from the right edge — the one action for that thing (pause, resume, open).
- Use for: one ongoing thing — a running timer, an active session, the item in progress. Omit it when nothing is ongoing; not a banner or promo.

### Picture Wall & Hero

**Gapless Wall**
- Three columns of square pictures, zero gutter, zero radius, zero captions, starting right under the tag tiles and running off the bottom edge *under* the glass bars. Each picture carries its own title as part of the artwork: a short lockup about 10% of the tile width tall, in the picture's own ink. When covers are drawn, vary them like real ones — lockup top-left on some and bottom-left on others, faces alternating between rounded heavy, serif, condensed caps and mono (for Chinese: heavy sans, Songti-style serif, rounded); below 96pt wide the lockup is omitted. About 4.5 rows show on a phone; the bottom row is cut by the edge. Sample choice: wall pictures are bare. If one state must show on the wall (derived), mark the minority state (in progress, new) on at most five pictures with an 8pt jade dot inside a 16pt black circle at the top-right corner, nothing else.
- Use for: the home of a collection whose items have covers (books, records, films, products, places) — the style's signature. Add a Glass Mini-Capsule for whatever is in progress, and put states and progress on the list and detail screens. If the home must show per-item data, use a Grouped list as home instead, or let the first glyph of the Glass Pair switch between wall and list. It is **not required**: products without imagery start with a hero figure or a grouped panel instead.

**Hero Picture**
- A square 64% of the screen width (250pt at 393, 280pt at 440), radius 6, centred, 14pt under the top row. The artwork may carry the item's own title lockup. Non-square originals are fitted onto a flat square ground, not stretched. When the rows below are the point of the screen (notes, history), shrink it to 200–220pt so the first screen still shows the section label and at least a row and a half above any pinned button. A state for the item itself is a State Capsule at the right end of the meta line. Then, left-aligned: title 30pt rounded Bold (24pt below), meta 15pt grey (2pt below), Inline Tags (14pt below), Stat Strip (20pt below), section label + panel.

### Input Fields (derived)
- **Search / text field**: 44pt capsule, Panel fill, 16pt side padding, 17pt grey glyph, text 16pt white, placeholder `#9A9AA0`. Focus: 1.5pt jade ring. Multi-line: radius 22 panel, 16pt padding.
- **Segmented control**: 36pt Panel capsule, 3pt padding, labels 13pt Semibold; active segment is a white-16% lozenge with white text, others grey.
- **Check / toggle**: 24pt circle — on: jade with a 14pt ink check; off: Panel 2, empty.

## 5. Layout Principles

### Spacing System
- Side margin 20pt everywhere; the wall and scrolling tile rows are the only things that touch the screen edge
- Tile gap 8pt; row inner gap 14pt; panel padding 16pt (stat strips 18/16)
- Title row → first block 16–24pt; block → section label 24–26pt; label → panel 10pt; module → module 20–24pt

### Screen Archetypes
1. **Wall** — top row (compact centred title), tag tiles, gapless pictures under floating glass.
2. **Grouped list** — title row, then two or three labelled panels of Picture Rows.
3. **Summary** — title row with a scope picker, Hero Figure + delta capsule, Bar Chart, Stat Strip, Share Bar, a labelled panel of Ranked Rows.
4. **Detail** — glass back + pair, Hero Picture, title block, Inline Tags, Stat Strip, a labelled panel of Log Rows, pinned Primary Capsule.
Map any new screen to the nearest archetype and swap rows in or out; do not invent a fifth container.

### Composing a typical home screen
A generic home (summary number + small chart + quick actions + recent list + tabs), top to bottom:
1. **Top row**: title 30pt rounded Bold left; one Glass Pair or Glass Text Capsule right.
2. **Hero Figure** on bare black, 18pt below: the total, its grey unit, a jade delta capsule at the right.
3. **Bar Chart** at 110pt, 2–8pt below, the current period solid jade. (If a second and third number matter, add a Stat Strip 20pt below; otherwise skip it.)
4. **Quick actions**: four Tag Tiles stretched to equal widths, 70pt tall, 8pt gaps, 22pt below — first one jade, the rest one poster hue each, ink labels.
5. **Section label** ("Recent") + a **Grouped Panel** of 3–5 Picture Rows, each ending in a rounded figure or a State Capsule.
6. **Glass Tab Capsule** floating at the bottom with the round slot as search or the Jade Action Circle; the list scrolls under it.
The screen should feel full: modules follow each other at 20–26pt with no empty bands, and the last panel may be cut by the tab glass.

### Whitespace Philosophy
- **Black is the mat, not empty space.** Modules sit close, like objects in a case.
- **Bare vs. panelled**: titles, the hero figure, charts, share bars, tile rows and hero pictures sit directly on black. Lists and stat cells go in panels. A chart inside a many-module dashboard may take a panel with 16pt padding.
- **Density**: fewer than four content blocks on a top-level screen looks unfinished.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| 0 Page | `#000000`, flat | Everything bare: titles, figures, charts, wall |
| 1 Panel | `#1C1C1E`, no border, no shadow | Grouped rows, stat strips, inline tags, fields |
| 2 Glass | charcoal tint + blur, 1pt white-10% keyline, shadow `rgba(0,0,0,0.45)` 0 8 16 | Top controls, tab capsule, mini-capsule, action circle |
| 3 Sheet | Panel fill, 22pt top corners, black 50% scrim | Modals, pickers |

Depth comes from the material ladder, not shadows: pictures and panels never cast one. Glass must visibly float, with content scrolling beneath it.

## 7. Do's and Don'ts

### Do
- Keep the page true black and let pictures bring the colour
- Use jade only as a solid fill with `#06110E` ink — capsule, button, tile, bar, dot
- Lead every list row with a varied square picture, radius 6
- Group rows in borderless `#1C1C1E` panels, radius 22, hairlines starting at the text edge
- Highlight exactly one bar in a chart; leave the rest at 34% jade
- Fill the screen: stack modules at 20–26pt intervals down to the tab glass

### Don't
- Don't use jade as text on black (except a 12pt chart call-out), as an outline, glow, gradient or panel tint
- Don't put white text on jade, sun, sky, tangerine or violet
- Don't use poster hues for panels, icons, body text or buttons
- Don't add borders, shadows or coloured fills to panels; don't nest panels
- Don't use grey or navy page backgrounds, gradients, or thin / serif / mono / uppercase type
- Don't round wall pictures or put gutters and captions between them
- Don't draw an opaque full-width tab or nav bar with a top hairline — bars are floating glass capsules
- Don't replace pictures with identical grey squares or line icons

## 8. Responsive Behavior
- 375pt wide: hero figure 52pt, chart 110–140pt. 393–440pt: the values in this file.
- Touch targets: glass buttons 44pt, tab cells 52pt, rows ≥48pt, tiles 70pt. A State Capsule is not a target; its row is.
- Safe areas: top row starts 6pt under the top inset; the tab capsule rests on the bottom inset; a pinned Primary Capsule sits on its black strip above the inset.

## 9. Agent Prompt Guide

### Quick Color Reference
- Page `#000000` · Panel `#1C1C1E` · Panel 2 `#2A2A2D`
- Glass `rgba(38,41,39,0.80)` + blur 24 (reads `#1E201F` on black) · keyline white 10% · hairline white 8% · active lozenge white 16%
- Text `#FFFFFF` / `#9A9AA0` / `#636368`
- Jade `#2FCDA5` · rest bars jade 34% · ink on fills `#06110E`
- Tags: crimson `#C23B55` (white label) · sun `#F7D038` · sky `#43C0D7` · tangerine `#F5854A` · violet `#C583E8`

### Iteration Guide
1. Page `#000000`; panels `#1C1C1E` radius 22, no border — if it looks grey or outlined, fix that first
2. Jade is a fill with dark ink, a few times per screen; jade text or white-on-jade is wrong
3. Titles and numbers rounded Bold; rows Medium white over Regular grey
4. Every list row starts with a varied square picture, radius 6; hairlines start at the text edge
5. Floating things are charcoal glass with a keyline; nothing else has a shadow
6. One hero figure per screen on bare black; bars 34% jade with one solid; supporting numbers in a stat strip
7. Sample choices are defaults, not laws — when the product needs a tab bar, an add button or a form, build it from the parts above
