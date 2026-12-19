---
version: alpha
name: Fir Lantern
description: A dark, lamplit mobile style — a green-black page that every screen enters under a fir-green glow falling from the top edge; borderless fir cards; white type, white bars and white capsule actions; and three tiny signal colours with one job each (gold highlighter band, mint glyph, coral flag).

colors:
  page: "#0B0F10"
  lamp-top: "#1F4640"
  lamp-mid: "#132A28"
  card: "#1F3B38"
  card-quiet: "rgba(31,59,56,0.52)"
  tile: "rgba(31,59,56,0.62)"
  card-on-tint: "rgba(255,255,255,0.07)"
  panel: "#151B1C"
  chip: "rgba(255,255,255,0.08)"
  chip-strong: "rgba(255,255,255,0.12)"
  chip-solid: "#1C2224"
  field: "#182022"
  hairline: "rgba(255,255,255,0.08)"
  text: "#F3F5F4"
  text-secondary: "#A7B3B0"
  text-tertiary: "#6F7C79"
  ink: "#0B0F10"
  white: "#FFFFFF"
  bar-on: "rgba(255,255,255,0.96)"
  bar-off: "rgba(255,255,255,0.26)"
  gold: "#E8B84A"
  gold-band: "rgba(232,184,74,0.46)"
  mint: "#3FD6A2"
  coral: "#F2705C"
  amber-lamp-top: "#4A3418"
  amber-lamp-mid: "#241A0F"

---

# Fir Lantern — Design System (mobile)

## 1. Visual Theme & Atmosphere

Fir Lantern is a desk at night with one lamp on. The page is green-black (`#0B0F10`), and **every screen is entered under a lamp**: a glow of deep fir green (`#1F4640`) at the very top edge that falls through `#132A28` and has dissolved into the page by about the middle of the screen. The status bar, the title and the first block of content all sit inside that glow; the lower half is quiet near-black. It is a real gradient, never a header band with an edge, and the only source of depth — there are no shadows and no outlines anywhere.

Content sits in **borderless fir cards** (`#1F3B38`, 18pt corners). One card per screen — the one that matters most right now — is fully solid; the others are the same fir at about half opacity, so they sink into the page and the solid one seems lit. Everything that can be pressed or measured is **white**: the main action is a white capsule with near-black label, the main control is a white disc, the selected filter is a white pill, and every chart is drawn as rounded white bars — bright white (96%) for the part that counts, dim white (26%) for the rest. Type is one neutral grotesk (the system sans) in confident weights: Bold titles, Semibold card titles, Regular 17pt reading text.

Colour is rationed to **three tiny signals, each with exactly one job**. **Gold** (`#E8B84A`) is a highlighter: one phrase per screen sits on a translucent gold band, and small gold capital labels name what a block is. **Mint** (`#3FD6A2`) is the "alive / saved / it's the system speaking" mark: a tick, a caret, a 6pt dot, a 24pt disc behind a glyph. **Coral** (`#F2705C`) is a 6pt flag that sits above a bar to say "something happened here". None of the three is ever a button fill, a card fill or a text colour for sentences.

**Key Characteristics:**
- Green-black page `#0B0F10`; a fir lamp gradient (`#1F4640` → `#132A28` → page) from the top edge on every screen
- Borderless, shadowless cards in fir `#1F3B38`, 18pt radius; one solid hero card, the rest at 52%
- White is the action colour: white capsule button, white disc control, white selected pill, all with ink (`#0B0F10`) content
- Data is drawn as rounded white bars — 96% white for the emphasised part, 26% for the rest; never coloured bars
- Gold highlighter band behind one phrase per screen; 11pt gold capital labels above card titles
- Mint only at glyph scale (ticks, dots, caret, ≤26pt discs); coral only as 6pt flags above bars
- One system grotesk: 30 Bold titles, 18 Semibold card titles, 17 Regular body, tabular digits; capsule chips and buttons
- Each item may bring its own lamp tint (amber, plum) to its detail screen; fir is the default

## 2. Color Palette & Roles

### Ground
- **Page** (`#0B0F10`): the base of every screen and the foot of every lamp. Not pure black.
- **Lamp Top** (`#1F4640`) → **Lamp Mid** (`#132A28`) → **Page**: vertical gradient. Stops at 0, at 52% of the lamp's reach, and at the reach. Reach is **46% of screen height** on list and dashboard screens, **56–70%** on focused single-item screens.
- **Tinted lamps** (optional, per item): amber `#4A3418` → `#241A0F` → page; plum `#2A1B4D` → `#171029` → page. A detail screen that belongs to one item may use its tint; everything else stays the same.

### Surfaces
- **Card** (`#1F3B38`): the single hero card on a screen, solid.
- **Card Quiet** (`#1F3B38` at 52%): every other card. **Tile** (`#1F3B38` at 62%): small stat tiles.
- **Card on Tint** (white at 7%): cards under an amber or plum lamp, where fir would clash.
- **Panel** (`#151B1C`): bottom sheets and docked panels. **Field** (`#182022`): text inputs. **Chip Solid** (`#1C2224`): chips that sit on bare page and must stay opaque.
- **Chip** (white 8%): filter pills, lozenges, tracks. **Chip Strong** (white 12%): secondary buttons, small round controls, the user's own message bubble.
- **Hairline** (white 8%): the single line on top of the tab bar. Cards and rows do not use it.

### Text
- **Text** (`#F3F5F4`): titles, body, values. **Text Secondary** (`#A7B3B0`): meta, captions, quiet glyphs. **Text Tertiary** (`#6F7C79`): placeholders, unselected tabs.
- Quotes and body inside quiet cards drop to Text at 80%.
- **Ink** (`#0B0F10`): text and glyphs on white or mint.

### Signals (each has one job)
- **Gold** (`#E8B84A`): (1) the highlighter band — gold at 46% behind white text; (2) the 11pt capital label and its small glyph. Nothing else.
- **Mint** (`#3FD6A2`): done/saved tick, live dot, text caret, the disc behind the system's own glyph. Never wider than 26pt.
- **Coral** (`#F2705C`): 6×6pt flags (2pt radius) above bars. In forms it may also colour a 13pt error line. Never a fill larger than the flag.

## 3. Typography Rules

### Font Family
- **Everything**: the system grotesk — SF Pro on iOS, the platform sans elsewhere (Inter is the substitute). No serif, no rounded, no mono face.
- **Numbers and time codes**: the same face with tabular (monospaced) digits.
- **Chinese**: PingFang SC — Semibold where the Latin is Bold or Semibold, Regular for body and quotes. Caps labels in Chinese keep 11pt Semibold gold with +1pt tracking and no uppercase transform.

### Hierarchy

| Role | Size | Weight | Line Height | Colour | Notes |
|------|------|--------|-------------|--------|-------|
| Screen Title | 30pt | 700 | 36 | Text | Left-aligned, top of list / dashboard screens |
| Statement | 26pt | 700 | 32 | Text | One-sentence summary; may carry the gold band |
| Tile Figure | 30pt | 700 | 36 | Text | The number in a stat tile; units inline, same size |
| Quote Large | 22pt | 600 | 32 | Text | The featured line on a detail screen |
| Item Title | 20pt | 700 | 25 | Text | Centred title under a large cover |
| Card Title | 18pt | 600 | 23 | Text | Title in a card; title beside a thumbnail |
| Body / Quote | 17pt | 400 | 26 | Text (80% in quiet cards) | Reading text, answers, bullets |
| Button | 17pt | 600 | 22 | Ink | Label in the white capsule |
| Row Label | 16pt | 500 | 21 | Text | Row names, bubbles, input text, speed toggles |
| Section Label | 15pt | 600 | 20 | Text | Small heading above a group; sheet titles; 15 Regular Secondary for sub-lines |
| Chip | 14pt | 500 (600 selected) | 18 | Text / Ink | Pills, suggestion chips, tile captions (400, Secondary), percentages |
| Meta | 13pt | 400–500 | 17 | Secondary | Times, dates, footers; tabular digits |
| Caps Label | 11pt | 700 | 14 | Gold | Uppercase, +0.9pt tracking, small leading glyph |
| Tab Label | 10pt | 500 (700 selected) | 12 | Tertiary / Text | Under tab icons |

### Principles
- **Weight carries hierarchy, colour does not.** Titles are white Bold; the only coloured text is the gold caps label.
- **Section labels are small.** A group heading is 15pt Semibold white, not a second big title. One 30pt title per screen.
- **Numbers are plain.** Figures are 30pt Bold white with units inline at the same size ("3 h 42 m", "61") and a 14pt grey caption beneath; if a figure would overflow its tile, shorten the unit or drop to 26pt. No giant hero numerals, no coloured figures.
- **Tabular digits** for every time, duration, count and percentage.

## 4. Component Stylings

### Buttons

**White Capsule (primary action)**
- 54pt tall capsule, fill `#FFFFFF`, label 17pt Semibold Ink. Hugs its content (16pt leading / 24pt trailing padding) and is centred; may go full-width at the foot of a form.
- Optional leading badge: 26pt mint disc with an 11pt ink glyph, 10pt before the label.
- Good for: the one thing this screen is for ("Start session", "Save", "Continue"). One per screen. Not for: lists of equal options — use chips.

**White Disc (primary control)**
- 64pt white circle, 24pt ink glyph (play / pause / plus / check). Flanked by plain 27pt white glyphs with no backing; outermost items are a 16pt Semibold text toggle ("1×") and an 18pt glyph.
- Good for: the centre of a transport or timer row. Not for: decoration.

**Glass Disc (secondary control)**
- 36pt circle, white 12%, 13pt white glyph. Inline play buttons, add/more on a card.

**Soft Capsule (secondary button)**
- 40pt tall capsule, white 12%, 16pt Medium Text, 16pt side padding. Also the shape of the user's own message in a conversation (right-aligned).

**Icon Button**
- 18pt glyph (20pt for the single trailing action beside a screen title), Text colour, medium stroke (2pt in a 24-grid line set), no backing shape, 44pt hit area with the glyph's own edge on the page margin. 22pt between neighbours.

### Core Atoms

**Gold Caps Label**
- 9pt bold glyph + 6pt gap + 11pt Bold uppercase, +0.9pt tracking, all gold. Sits 7–10pt above a card title, statement or quote. It names the *kind* of thing ("FEATURED", "THIS WEEK", "NOTE · 07:14").
- Good for: one label per card or block. Not for: sentences, values, buttons.

**Highlighter Band**
- Inline background of gold at 46% behind a run of white text, exactly the height of the text line, square ends, wrapping with the words. Text stays white, same weight.
- Marks the 1–6 words that are the point of the screen — inside a quote, or the key word or number in a Statement. In code it is simply a background colour on the inline text run.
- **One band per screen.** In a list of cards only the hero card has one.

**Mint Marks**
- Status tick: 17pt filled check-circle in mint + 14pt Semibold label ("Saved", "Done"), 7pt gap.
- Live dot: 6pt mint circle after a label.
- System disc: 24pt mint circle with an 11pt ink glyph — marks text that the app itself is saying.
- Caret: 2×20pt mint bar with 1pt radius in an input.

**Coral Flag**
- 6×6pt square, 2pt radius, centred above a bar with 5–8pt of air. Marks where something worth returning to sits on a timeline or chart. A handful per chart at most.

**Filter Pill**
- 34pt capsule, 15pt side padding, 14pt Medium Text on white 8%. Selected: white fill, 14pt Semibold Ink. 8pt gaps, left-aligned in a row 16pt under the screen title. A dropdown is the same pill with a 10pt chevron-down, placed at the trailing end of the title row.

**Suggestion Chip**
- 38pt capsule, fill `#1C2224`, 14pt side padding, 12pt Secondary line glyph + 7pt + 14pt Medium Text. Laid out in one or two rows that run off the screen edges (the second row offset) to read as scrollable.
- Good for: prompts, shortcuts, quick actions. No emoji.

**Lozenge**
- 58pt tall, 10pt radius, white 8%; 14pt side padding. Two lines: 12pt Medium Secondary with a 10pt glyph (state or duration), then 15pt Medium Text title, one line. Trailing 12pt Secondary glyph.
- Progress is shown by a second layer of white 9% covering the completed fraction from the left edge — the lozenge itself is the progress bar.
- The sample lays lozenges in a horizontal strip, each 318pt wide, 8pt apart, bleeding off the right edge. Stacked vertically at full width, 8pt apart, they make a list of parts — chapters, lessons, steps: a finished part shows a 10pt mint tick in its first line, the current part carries the progress layer and "x min left", later parts just their duration.
- Good for: segments of one whole. Not for: unrelated navigation rows.

**Generated Cover**
- A square with 16pt corners (12pt when ≤64pt), drawn in code: a dark ground in the lamp's hue (`#0C1F1D`), a soft radial glow (`#2B6155` → clear), and a ring of ~88 short round-capped bars of varying length radiating from a small circle, mint shading to gold around the ring, with a 3%-wide white dot at the centre. An optional tracked caps caption (white 62%) sits near the bottom edge.
- The large version (about 268pt, centred) has a wide radial halo of `#2E6357` at 55% behind it, so the cover seems to be the lamp.
- At 64pt and below use ~40 bars. For other tints swap mint for the tint's bright tone (amber `#F2A65A`) and the ground for its darkest (`#21160B`).
- If the product has real artwork or photos, use them in the same frames. Vary the ring per item; no icons or letters inside.

### Cards & Blocks

**Note Card** (the default container)
- Fill: Card Quiet (52%); 18pt radius; 18pt padding all round; full width inside 22pt page margins; 12pt between cards. No border, no shadow.
- Inside, top to bottom: Gold Caps Label → Card Title (7pt below) → body or quote in 17pt Regular at 80% white, one to three lines (8pt below) → footer row (16pt below), all Secondary: 13pt Medium tabular time or duration, a 112×16pt mini bar-wave, spacer, 13pt Regular note. The footer can carry any two short facts with a small bar-wave or thin progress line between them.
- Good for: any item with a title and one or two lines of substance. Not for: single values (use a Tile) or long forms.

**Hero Card**
- Same card with a solid `#1F3B38` fill and 100% white body. Adds a status row at the top (a mint mark + 14pt Semibold label on the left, a 16pt Secondary glyph on the right), 16pt above the gold label. The mark is the tick for something completed or saved, the 6pt live dot for something recommended or in progress.
- One per screen: the newest, the recommended, the in-progress. It goes first. It carries the Highlighter Band only when the screen has no Statement.
- When the hero is something to start, the White Capsule sits centred 16pt beneath the card, not inside it.

**Feature Card** (detail screens)
- The detail screen's hero: 18pt radius, 18pt padding; fill white 7% under a tinted lamp, solid Card under fir; no status row. Gold Caps Label → Quote Large with a band (10pt below) — a quoted line, or one plain sentence stating the key fact → optional control row (14pt below): 36pt Glass Disc + 14pt + a bar-wave 38pt tall filling the rest (~46 bars ≤3pt wide, a short bright run, at most one flag).
- 22pt under the Media Header; following content starts 26pt below it.

**Media Header**
- 60pt Generated Cover (12pt radius) + 14pt + Card Title over 14pt Regular Secondary meta. Opens a detail screen 10pt under the nav row. The larger form is the centred 268pt cover with Item Title 22pt below and 15pt Secondary meta 3pt under that.

**Stat Tile**
- Two equal columns, 12pt gutter, 12pt between rows. Fill Tile (62%), 18pt radius, padding 16pt vertical / 18pt horizontal, left-aligned: Tile Figure, then 14pt Regular Secondary caption 2pt below.
- Good for: 2–4 headline counts. Not for: charts inside tiles, coloured deltas, icons.

**Sheet Peek**
- A Panel-coloured slab with 22pt top corners, inset 10pt from the screen sides, rising from the bottom edge; header row 15pt Semibold title + mint dot, 14pt chevron-up at the trailing end; 20pt side padding. Shows that more (details, transcript, queue) can be pulled up.

**Conversation**
- The user's line: right-aligned Soft Capsule. The app's reply: no bubble — a 24pt mint System Disc, 12pt gap, then 17pt Regular text; list items get a 4pt Secondary dot and 12pt between lines.

### Data

**Bar-Wave** — the system's single chart language. Vertical bars with fully rounded ends, vertically centred on an invisible midline (they grow up and down together), white 96% when emphasised and 26% otherwise. No axes, no gridlines, no colour.
- *Scrubber*: ~76 bars across the content width, 70pt tall, bars ≤3pt wide. Played portion bright; one-bar gaps where segments change; coral flags above; a 2pt white playhead slightly taller than the bars. Under it, 6pt down: elapsed and remaining in 13pt Medium tabular Secondary at the two ends.
- *Mini*: 30 bars in 112×16pt inside card footers; a middle run is bright to show which part the card refers to.
- *Period chart*: one bar per day or unit (up to ~30), **slender — 4–5pt wide with gaps at least twice the bar width** — about 196pt tall overall (30pt reserved above for a callout, 24pt below for labels; keep both reserves when the chart is trimmed). The tallest bar spans the full bar area; typical bars reach 30–70% of it. **Bright bars are the exception: 3–5 separate bars** (one weekday, the best days, today), never a run of neighbours — a "last 7 days" story is told by the Statement, not by lighting a block. Empty units are a 3pt dot at white 30%, future units at 14%. Coral flags ride above a few bars to mark events the product can name (a saved item, a milestone). Label only the bright bars beneath, 11pt Medium Secondary; one 12pt Semibold white value above the peak.
- Ordinary bottom-anchored bars are acceptable when values need a zero baseline; keep the rounded ends, 96/26 whites and no axes.

**Share Row** (ranked horizontal bars)
- 38pt row: 16pt Medium label in a fixed ~74pt column, 14pt gap, a 4pt capsule track (white 8%) with a white 78% fill, 14pt gap, 14pt Medium tabular Secondary value right-aligned in ~38pt. No dividers. The largest value fills the track.
- The same 4pt line is the system's linear progress bar.

**Statement Block**
- Gold Caps Label (26pt under the title row) → Statement, 8pt below, with the key word or number on the Highlighter Band → the Period chart 22pt below. This is how the style says a headline number: as a sentence, not as a giant numeral.

### Navigation

**Title Row (list / dashboard screens)**
- Screen Title at the leading edge, 8pt under the safe area; trailing: one 20pt glyph or one Filter Pill dropdown. No bar background — it sits on the lamp.

**Nav Row (pushed / modal screens)**
- 44pt tall, glyphs only: back chevron (or chevron-down for a modal) leading, 1–2 glyphs trailing, 18pt Medium white. No title in the bar; the title lives in the content.

**Tab Bar**
- Fill Page (opaque; 96% only where a blur sits behind it — content must not read through) with a 1pt Hairline on top, edge to edge. 2–5 items, equal widths: 20pt glyph in a 24pt box, 4pt, 10pt label; 10pt padding above, home-indicator inset below (about 84pt total on a notched phone).
- Selected: Text colour, filled glyph (or the same line glyph at a heavier stroke if the icon set has no filled form), Bold label. Others: Tertiary. No pill, no dot, no accent colour.
- The sample shows it on top-level screens and omits it on the player and the pushed detail; follow that unless the product keeps tabs everywhere. Lists scroll under it (90pt bottom padding).

**Prompt Bar (docked input)**
- 52pt capsule, fill `#182022`, 18pt side padding, inset 22pt: 14pt mint glyph, mint caret, 16pt Regular Tertiary placeholder, trailing 16pt Secondary glyph. It sits on an opaque Page-coloured dock at the bottom, with Suggestion Chip rows above it.
- A plain search or form field is the same capsule without the mint glyph.

### Extended Components (not in the sample; drawn in the same language)
- **Plain Row** (settings, recent items): 60pt row, optional 40pt lozenge-shaped icon well (10pt radius, white 8%, 18pt white glyph) or 44pt cover, 16pt Medium title over 13pt Secondary meta, trailing 14pt Medium Secondary value or 14pt Tertiary chevron. Group related rows inside one Card Quiet slab with 18pt side padding and no dividers; do not draw free-floating rows with hairlines.
- **Floating Action**: a 56pt White Disc with a 22pt ink glyph, 22pt from the trailing edge and 16pt above the tab bar; or a hugging White Capsule centred above the tab bar when the action needs a word. No shadow — white on near-black separates by itself. It counts as the screen's one white primary.
- **Checkbox / Done state**: 22pt circle; open = 1.5pt ring in Tertiary; done = mint filled check-circle. Done text drops to Secondary; no strikethrough.
- **Switch**: 51×31pt; on = white track with ink knob; off = white 12% track with Secondary knob.
- **Ring progress**: 6pt stroke, white 96% on a white 8% track, rounded caps; the figure inside in Tile Figure.
- **Badge / count**: 13pt Medium Secondary text beside the label; a mint 6pt dot for "new". No red count bubbles.
- **Empty state**: a 120pt Generated Cover at 60% opacity, Card Title, one 15pt Secondary line, a White Capsule.

## 5. Layout Principles

### Spacing System
- **Page margin 22pt** on every screen. Card padding 18pt. Card gap 12pt. Chip gap 8pt.
- Vertical rhythm on a list screen: title → 16 → pill row → 20 → cards. On a dashboard: title → 26 → caps label → 8 → statement → 22 → chart → 22 → tiles → 28 → section label → 8 → rows.
- On a focused screen: nav row → 10 → cover → 22 → title → 3 → meta → 22 → lozenge strip → 20 → scrubber → 16 → control row → 22 → white capsule, everything centred.

### Screen Recipes

**A typical home screen** (summary number + small chart + quick actions + recent list + tabs), top to bottom:
1. Lamp at 46% reach; Title Row with the screen's name or a greeting, one trailing glyph.
2. Statement Block: gold caps label ("THIS WEEK"), a one-sentence summary with the headline number on the gold band, then a Period chart (trim to 120–160pt tall if the list below matters more).
3. Two Stat Tiles in one row for the next two numbers (streak, total). Four tiles in a 2×2 only on a dedicated stats screen.
4. Quick actions: either one centred White Capsule for the main action, or one row of Suggestion Chips bleeding off the trailing edge — not a grid of coloured icon squares.
5. Section Label ("Recent") + the list: the first item as a Hero Card (solid, with its status row), the following as quiet Note Cards, 8pt under the label. Let the last card run under the tab bar.
6. Tab Bar.

If the home screen's job is "today's one thing", lead with it: title → 20 → Hero Card → 16 → White Capsule → 26 → Statement Block → tiles → Section Label → quiet Note Cards (the hero is already used, and chips are dropped unless there is room). A capsule and a chip strip may share a screen; two capsules may not.

**A detail screen**: Nav Row → Media Header → Feature Card (the key line or key fact, with the band) → body (17pt text, a vertical stack of Lozenges for parts, or Share Rows for breakdowns) → a docked foot: White Capsule for the main action, or Suggestion Chips + Prompt Bar when the screen converses. A tinted lamp is welcome here.

### Density
- A screen should feel full but calm: on an 852pt-tall phone a list shows three and a half cards; a dashboard shows the statement, the chart and at least one row of tiles. If the lower half is empty, add the next real block (another card, a section of rows) rather than enlarging what is there.
- Only one solid Hero Card, one White Capsule or Floating Action, one Highlighter Band per screen. Gold labels, mint ticks and coral flags may repeat.

### Border Radius Scale
- 2pt: coral flags. 10pt: lozenges, icon wells. 12pt: small covers. 16pt: large covers. 18pt: cards, tiles. 22pt: sheet top corners. Capsule: pills, chips, buttons, inputs, tracks. Circle: discs, dots.

## 6. Depth & Elevation

Five levels, all made of light: the **ground** (page + lamp); **quiet surfaces** (fir at 52–62%, white at 7–8%: cards, tiles, chips, lozenges); the **lit surface** (the one solid fir hero card); **docks** pinned to the bottom (opaque Page for the tab bar, action dock and prompt dock — square, no top line except the tab bar's; Panel `#151B1C` with 22pt top corners for sheets); and **white** (the primary action, top layer by contrast alone).

**Philosophy**: light, not shadow — nearer means brighter. No drop shadows, borders, blur or inner glows; only the lamp and a large cover's halo are soft-edged.

## 7. Do's and Don'ts

### Do
- Start every screen with the lamp gradient from the top edge; let it fade fully into `#0B0F10`
- Keep cards fir green and borderless; one solid, the others at 52%
- Make the primary action and the selected state white with ink content
- Draw data as slender rounded white bars, a few at 96% among many at 26%
- Let chip strips run off the edge and lists run under the tab bar; fill the lower half with real blocks before leaving it bare

### Don't
- Don't use gold, mint or coral as a button fill, card fill, icon tint for navigation, or sentence colour
- Don't highlight more than one phrase per screen
- Don't outline cards or add shadows; don't put hairlines between cards or rows
- Don't use a flat coloured header band, a pure black page, or a blue/purple-tinted dark
- Don't colour chart bars or add axes, gridlines or legends
- Don't tint the selected tab; it is white, the rest grey
- Don't use emoji or multi-colour icons; glyphs are single-colour line icons (filled inside discs and for the selected tab)
- Don't set oversized hero numerals (48pt+) or light/thin weights

## 8. Responsive Behavior

- **Widths**: values are for 390–440pt phones. At 375pt use a 20pt page margin, a 232pt large cover and 64 scrubber bars; tiles keep two columns.
- **Safe areas**: the lamp runs under the status bar; docks extend under the home indicator.

## 9. Agent Prompt Guide

### Implementation Notes
- The lamp is one full-screen linear gradient behind a transparent scroll view (stops 0 / reach×0.52 / reach). In React Native use a gradient view (`expo-linear-gradient`) or the `backgroundImage: 'linear-gradient(...)'` style where supported; without either, stack ~12 full-width bands stepping between the three colours — never one flat block.
- Bar-waves are rows of small rounded views (or one canvas); generate heights from a seeded pseudo-random envelope so neighbours rise and fall in phrases rather than as noise, minimum height 3pt.
- The Generated Cover's ring is ~88 thin views rotated about the centre (or one canvas path); if neither is practical, three concentric 1pt rings in white 16% around the glow and centre dot are an acceptable reduction.

### Example Component Prompts
- "Build a Fir Lantern list screen: page `#0B0F10` with a top linear gradient `#1F4640` → `#132A28` (24% of height) → `#0B0F10` (46%). Title 30pt Bold `#F3F5F4` at 22pt margins with a 20pt search glyph trailing. 16pt below, a row of 34pt capsule pills, 8pt apart: first white with 14pt Semibold `#0B0F10`, others white 8% with 14pt Medium white. 20pt below, cards 12pt apart, 18pt radius, 18pt padding, no border: first solid `#1F3B38` with a mint check-circle + 'Saved' row, the rest `#1F3B38` at 52%. Each: gold 11pt Bold caps label, 18pt Semibold title, 17pt/26 body, footer of 13pt time + 112×16 bar-wave + 13pt grey note. Tab bar `#0B0F10` 96% with a white-8% top line; selected tab white, others `#6F7C79`."

### Iteration Guide
1. Is there a lamp? Top edge fir green, fully faded to `#0B0F10` by mid-screen, no visible band edge.
2. Cards: fir `#1F3B38`, 18pt radius, no border, no shadow; exactly one solid, the rest 52%.
3. The primary action is white with ink text; so is the selected pill. Nothing else is filled with a bright colour.
4. Count the colour: one gold band, a few 11pt gold labels, mint only at glyph size, coral only as 6pt flags.
5. Data = slender rounded white bars centred on a midline, a few at 96% among many at 26%, no axes.
6. Type: 30 Bold title, 18 Semibold card titles, 17/26 body, 13 grey meta, tabular digits; section labels stay at 15pt.
7. Margins 22pt, card padding 18pt, card gap 12pt, chip gap 8pt; capsules for pills, chips, buttons, inputs.
8. If the screen looks empty or odd, add real content blocks in this vocabulary — do not remove standard parts of the product to imitate the sample.

## Known Gaps
- Only the dark appearance on a 440pt-wide phone has been drawn. If light mode is required, derive it: page `#F3F6F4`, lamp `#CFE5DE`, cards `#E2EFEA`, text `#0E1513` / `#52605C`, ink primary button, ink bars at 90% / 22%.
- Extended Components and the plum lamp are inferred, not measured.
