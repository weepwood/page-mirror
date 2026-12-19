---
version: alpha
name: Oat Margin
description: "A reading-first iOS style: warm oat paper edge to edge, warm-grey ink that is never black, one system grotesk doing all the work through size and weight, no cards, no shadows, no filled buttons — and exactly one coral mark per screen. Round identity marks hang alone in a left margin; every line of text starts on one shared edge to their right."
colors:
  primary: "#D8523F"
  bar-rest: "#CDC8BF"
  light:
    paper: "#F4F1EB"
    well: "#E5E1DC"
    hairline: "#DEDAD2"
    ink: "#2E2B27"
    text: "#3F3B35"
    secondary: "#7A7671"
    tertiary: "#A39F99"
  dark:
    paper: "#1C1A17"
    well: "#2A2723"
    hairline: "#34302B"
    ink: "#EDE8DF"
    text: "#D6D0C6"
    secondary: "#9C968D"
    tertiary: "#6F6A63"
typography:
  hero-figure: { fontFamily: SF Pro, fontSize: 84px, fontWeight: 700, lineHeight: 1.0, letterSpacing: -2.5px }
  reading-title: { fontFamily: SF Pro, fontSize: 34px, fontWeight: 700, lineHeight: 1.12, letterSpacing: -0.7px }
  page-title: { fontFamily: SF Pro, fontSize: 33px, fontWeight: 700, lineHeight: 1.15, letterSpacing: -0.6px }
  section-head: { fontFamily: SF Pro, fontSize: 20px, fontWeight: 700, lineHeight: 1.2 }
  body: { fontFamily: SF Pro, fontSize: 18.5px, fontWeight: 400, lineHeight: 1.5 }
  row-label: { fontFamily: SF Pro, fontSize: 18px, fontWeight: 400, lineHeight: 1.2 }
  item-title: { fontFamily: SF Pro, fontSize: 17.5px, fontWeight: 600, lineHeight: 1.25 }
  row-value: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 600, lineHeight: 1.2 }
  excerpt: { fontFamily: SF Pro, fontSize: 16.5px, fontWeight: 400, lineHeight: 1.35 }
  meta: { fontFamily: SF Pro, fontSize: 15px, fontWeight: 400, lineHeight: 1.3 }
  caption: { fontFamily: SF Pro, fontSize: 13.5px, fontWeight: 400, lineHeight: 1.3 }
  chart-label: { fontFamily: SF Pro, fontSize: 12.5px, fontWeight: 400, lineHeight: 1.2 }
rounded:
  none: 0px
  bar: 3px
  mark-square: 6px
  picture: 9px
  well: 12px
  full: 9999px
spacing:
  row-height: 46px
  margin-index: 12px
  margin-timeline: 18px
  margin-summary: 22px
  margin-reading: 26px
  hang-edge: 68px
  section-gap: 22px
---

# Design System: Oat Margin (iOS)

All dimensions below are iOS points (the front matter writes them as `px`; 1px = 1pt). The reference device is a 402–440pt-wide iPhone. Everything in this file describes the *style*; the example screens and labels are only examples — carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Oat Margin is a sheet of warm paper with type on it and almost nothing else. The whole screen — behind the status bar, behind the navigation glyphs, behind every row, down to the home indicator — is one flat oat tone (`#F4F1EB`). Nothing sits *on* the paper in a container: no cards, no panels, no grouped-list boxes, no bar backgrounds, no shadows, no borders around content. Structure comes from three quiet tools only: **position** (a small set of shared left edges), **type** (one grotesk, where bold-and-dark means "this matters" and regular-and-grey means "this supports"), and **1pt hairlines** (`#DEDAD2`) that are used sparingly and never span the full width when a row has a mark in the margin.

The ink is warm grey, never black. Titles are the darkest (`#2E2B27`), running labels a step lighter (`#3F3B35`), supporting text a mid warm grey (`#7A7671`), and the quietest metadata — counts, ages, captions — a pale warm grey (`#A39F99`). Because the page is nearly monochrome, the eye reads the screen like a printed page: top to bottom, left edge to left edge.

Then there is **one coral mark** (`#D8523F`). On every screen exactly one small element is coral: the glyph of the current/home context, or the one "kept" icon in a toolbar, or the one current bar in a chart. It is never a background, never a button fill, never text, never two things at once. If you squint at any screen you should see oat, grey type, and a single coral dot. The only other colour allowed is *content*: pictures, and the small round identity marks of sources/people/collections — and those are muted, earthy, and flat.

The signature layout move is the **hanging margin**. Whenever a row belongs to someone or something with an identity (a source, a person, a project, a category with its own mark), its round mark hangs alone in the left margin and *everything else* — name, byline, title, excerpt, picture, even the hairline that closes the row — starts on one shared vertical edge to its right (68pt from the screen edge with a 38pt mark). The mark column stays empty below the mark. This is what makes a feed look typeset rather than assembled from cells.

The mood is calm, literate, unhurried: a good notebook, a well-set newsletter. Rows are tall (46pt) and labels are large (18pt regular) — the screen is airy, not dense. Controls are bare line glyphs with no shapes behind them. Numbers are set as type — a huge bold figure with a small grey unit beside it — rather than drawn as gauges.

**Key Characteristics:**
- One flat oat paper (`#F4F1EB`) edge to edge on every screen — no cards, panels, grouped boxes, shadows or gradients
- Warm-grey ink in four steps (`#2E2B27` / `#3F3B35` / `#7A7671` / `#A39F99`); never `#000000`
- Exactly **one** coral element (`#D8523F`) per screen; everything else interactive is grey
- One grotesk (SF Pro), two workhorse weights: Regular for labels and prose, Bold/Semibold for titles and values; sentence case everywhere
- The hanging margin: round marks alone in the left margin, all text and hairlines aligned on one edge to their right
- Bare, regular-weight line glyphs at 20–21pt with no circles, pills or tinted backgrounds behind them
- The only filled shape in the chrome is the **well**: a warm-grey (`#E5E1DC`) 12pt-radius block behind the one selected/current row
- Tall plain rows (46pt), 18pt labels, pale-grey trailing counts, no row dividers and no disclosure chevrons in lists
- Data as typography: an 84pt bold figure + grey unit, thin grey bars with one coral bar, label–value fact rows on hairlines
- Pictures are flat, muted, and either small rounded thumbnails (9pt radius) or full-bleed with square corners
- No floating button, no large coloured header — navigation is a thin row of bare glyphs; if the product needs tabs, they are bare glyphs on the paper (see Navigation)

## 2. Color Palette & Roles

### Accent (one per screen)
- **Coral** (`#D8523F`): the single accent. Used on exactly one small element per screen — the current-context glyph, the one active/kept toolbar icon, or the current bar of a chart. Same value in dark mode. Never a fill for buttons, rows, chips or headers; never text; never a link colour.

### Canvas & Surfaces (Light)
- **Oat Paper** (`#F4F1EB`): the only background. Every screen, every sheet, behind the status bar and home indicator.
- **Well** (`#E5E1DC`): the single second tone — behind the selected/current row, and for the rare button or input field. Always a 12pt-radius block, never a full-width band.
- **Hairline** (`#DEDAD2`): 1pt separators, the 1pt ring around identity marks, and the stub for an empty chart bar.
- **Bar Rest** (`#CDC8BF`): chart bars, progress tracks' filled part, and other data marks that are *not* the current one.

### Canvas & Surfaces (Dark)
- **Night Paper** (`#1C1A17`): warm near-black page — not pure black.
- **Night Well** (`#2A2723`): selected row, button, input.
- **Night Hairline** (`#34302B`): separators and mark rings. Resting bars use `#4A453E`.

### Text
- **Ink** (`#2E2B27` / dark `#EDE8DF`): titles, section heads, item titles, values, the hero figure. Always paired with Bold or Semibold.
- **Text** (`#3F3B35` / dark `#D6D0C6`): row labels, body prose, source names, toolbar glyphs on pushed screens.
- **Secondary** (`#7A7671` / dark `#9C968D`): subtitles, excerpts, dates, units next to a figure, glyphs and chevrons on index screens.
- **Tertiary** (`#A39F99` / dark `#6F6A63`): trailing counts, relative ages, bylines in a feed, chart labels, footers and footnotes.

### Identity Marks (content colour, not UI colour)
Round marks give each source/person/collection a quiet identity. They use muted, earthy fills with a tone-on-tone glyph or initial — never bright, never coral.

| Mark | Fill | Glyph / Initial |
|------|------|-----------------|
| Charcoal | `#2E2B27` | `#F4F1EB` |
| Wheat | `#E6D4AE` | `#7A5A32` |
| Plum | `#6B2D5C` | `#F3DCE8` |
| Sage | `#8FA68A` | `#F4F1EB` |
| Clay | `#C9A08A` | `#5E3A2A` |
| Slate | `#6F7F8C` | `#F4F1EB` |

### Pictures
Pictures are content and may carry colour, but keep them in the same earthy register: flat fills, no gradients, no gloss. Good grounds: deep green-slate `#32403C`, sage `#9DAE8E`, dusty rose `#D8B5AD`, bark `#4A4038`, terracotta `#D78E63`. If you have no imagery, leave pictures out — the style is complete with type alone.

### Semantic
- **Destructive / error**: Ink text with a plain sentence; if a colour is unavoidable use Coral, and it then counts as that screen's one coral element.
- **Success / done**: no green. A completed state is shown by a *filled Ink glyph* (e.g. a filled check circle in `#2E2B27`) against an unfilled Tertiary outline glyph for "not yet".

## 3. Typography Rules

### Font Family
- **Everything**: `SF Pro` (the iOS system font — `Font.system(size:weight:)`, default design). One family, no serif, no rounded, no mono, no condensed.
- **Numbers**: same face with tabular figures (`.monospacedDigit()`) wherever digits align in a column — trailing counts, row values, chart labels. The hero figure keeps the default proportional digits so its left edge lands exactly on the page margin (a tabular "1" would push it ~7pt to the right).
- **Chinese**: SF Pro has no Chinese glyphs — set Chinese in `PingFang SC` (Semibold for titles/heads/values, Regular for labels and prose). Give Chinese prose line height 1.6 and drop the negative tracking on Chinese titles.

### Hierarchy

| Role | Size | Weight | Colour | Line Height | Tracking | Notes |
|------|------|--------|--------|-------------|----------|-------|
| Hero Figure | 84pt | 700 | Ink | 1.0 | −2.5pt | One per screen at most; proportional digits; its left edge optically flush with the title above it |
| Reading Title | 34pt | 700 | Ink | 1.12 (tight) | −0.7pt | Title of a reading/detail page, wraps to 2–3 lines; 30pt on small phones |
| Page Title | 33pt | 700 | Ink | 1.15 | −0.6pt | Title of a summary/settings page, below the glyph bar |
| Section Head | 20pt | 700 | Ink | 1.2 | 0 | Group heads on any screen; also the title inside the well row |
| Body | 18.5pt | 400 | Text | 1.5 (+5.5pt leading) | 0 | Long-form prose and plain content lines |
| Row Label | 18pt | 400 | Text | 1.2 | 0 | Every list row |
| Hero Unit | 18pt | 400 | Secondary | 1.2 | 0 | Sits on the hero figure's baseline, 10pt to its right |
| Item Title | 17.5pt | 600 | Ink | 1.25 | 0 | Title of a feed item |
| Source Name | 17.5pt | 600 | Text | 1.25 | 0 | First line of a feed item; also the bar title (700, Ink) |
| Fact Label | 17pt | 400 | Text | 1.2 | 0 | Left side of a label–value row |
| Row Value | 17pt | 600 | Ink | 1.2 | 0 | Right side of fact rows and ranked rows; tabular digits |
| Excerpt | 16.5pt | 400 | Secondary | 1.35 (+2.5pt) | 0 | Feed excerpt, max 3 lines |
| Source Line | 16.5pt | 500 | Text | 1.2 | 0 | Small source label above a reading title |
| Page Subtitle | 15.5pt | 400 | Secondary | 1.3 | 0 | One line under a page title |
| Meta | 15pt | 400 | Secondary / Tertiary | 1.3 | 0 | Dates, bylines, trailing counts, footnotes; 500 in Text for an inline icon+fact; 600 for an author name |
| Well Subtitle | 14.5pt | 400 | Secondary | 1.3 | 0 | Second line in the well row |
| Age | 14pt | 400 | Tertiary | 1.3 | 0 | Relative time at the trailing edge ("1d", "6d") |
| Caption | 13.5pt | 400 | Tertiary / Secondary | 1.3 | 0 | Footer status line, bar subtitle |
| Chart Label | 12.5pt | 400 | Tertiary | 1.2 | 0 | Values above and letters below bars; current one 700 Ink |

### Principles
- **Two voices only**: bold-dark (700/600 in Ink) and regular-grey (400 in Text/Secondary/Tertiary). 500 appears only on the tiny source line and inline facts. No 300, no 800/900.
- **Size carries hierarchy, colour carries quietness**. Never use colour (coral or otherwise) to make text important — make it bigger or bolder.
- **Sentence case everywhere**. No ALL-CAPS labels, no letter-spaced eyebrows, no title case on rows.
- **Left-aligned, always**. Titles, heads, figures and prose share the left margin. The only centred text is the one-line footer status. The only right-aligned text is a trailing count/value/age.
- **Big labels, not small ones**: the default list label is 18pt regular; nothing interactive is set below 15pt. The smallest text on a screen (12.5–14pt) is always Tertiary metadata.
- **Tight display, open prose**: large titles are tracked negative with tight leading; body prose gets +5.5pt of leading; excerpts +2.5pt.
- **Values are bold, labels are regular**: in any label–value pair the label is 400 Text on the left, the value 600 Ink on the right.

## 4. Component Stylings

### Buttons

This style has almost no buttons. Actions are glyphs in the top bar or plain rows. When a labelled action is unavoidable:

**Well Button (the only filled button)**
- Shape: rounded rectangle, 12pt continuous corner radius, full content width, 50pt tall
- Background: Well `#E5E1DC`; no border, no shadow
- Label: SF Pro 17pt weight 600, Ink `#2E2B27`, centred; optional 18pt regular line glyph before it
- Pressed: opacity 0.6
- At most one per screen. Never coral-filled, never dark-filled, never a capsule.

**Text Action**
- SF Pro 17pt weight 600, Ink `#2E2B27`; no background, no underline, no colour
- Secondary text action: weight 400, Secondary `#7A7671`

**Icon Button (top bar and toolbars)**
- Regular-weight line glyph (SF Symbols outline variants), 20–21pt, in a 44pt hit area
- Colour: Secondary `#7A7671` on an index screen; Text `#3F3B35` on pushed screens
- No circle, no pill, no tinted square behind it; no badge dots
- "On" state: the filled variant of the same glyph. If it is the screen's one coral mark it is filled Coral; otherwise filled Ink.

### Core Atoms

**Identity Mark**
- A circle with a flat muted fill (see Identity Marks table) and a 1pt Hairline `#DEDAD2` ring
- Inside: one semibold SF Symbol (fill variant where one exists) at 42% of the diameter, or one bold initial at 46% of the diameter, in the paired tone
- Sizes: **38pt** hanging in a feed margin; **30pt** in list rows and ranked rows; **27pt rounded square (6pt radius)** on a reading page's source line
- Never coral, never a gradient, never a photo with a coloured ring

**Line Glyph**
- SF Symbols, outline variant, regular weight, 20pt, Secondary `#7A7671`, centred in a 30pt-wide slot so labels align
- One glyph per row, same weight on every row — do not mix filled and outline, do not tint

**Well Row (selected / current context)**
- 62pt tall, 12pt continuous radius, fill Well `#E5E1DC`, inset 12pt from the screen edges, 14pt inner horizontal padding
- Leading: the context glyph — a **filled Coral** symbol at 25pt in a 32pt slot (this is typically the screen's one coral mark), 12pt gap
- Two lines: title 20pt 700 Ink; subtitle 14.5pt 400 Secondary directly under it
- Trailing: `chevron.down` 15pt medium, Secondary — or, when the row is a summary, a bold value (20pt 700 Ink, tabular) instead of the chevron
- Exactly one well row per screen; it marks "you are here", not "tap me"
- **What goes in it**: a piece of *content* that is current — the open notebook, today's entry, this month's account, "today: 4 entries · ¥86.40". **Never the app's name or the screen title.** The app/screen name is set as type on the paper (Page Title, 33pt 700 Ink, with an optional 15pt Secondary date line under it). If the screen has nothing that is "current", leave the well out

**Hairline**
- 1pt, `#DEDAD2`, no opacity tricks
- In a hanging-margin feed: starts at the text edge (68pt) and ends at the trailing margin (18pt) — never under the mark
- In a fact table: spans the content column (between the 22pt margins), one above the first row and one under every row

**Completion / Check Mark (when the product needs done vs not-done)**
- A small glyph at the trailing edge of an ordinary 46pt row: **22pt drawn diameter** (SF Symbol at font size 19, regular weight) — it must look lighter than the 30pt identity mark at the other end of the row, not compete with it
- Not done: outline `circle`, Tertiary `#A39F99`
- Done: `checkmark.circle.fill` in Ink `#2E2B27`; the row label stays Text colour (no strike-through, no dimming, no green, no re-sorting)
- A row may also carry a short trailing detail before the glyph ("20 pages", "10 min"): 15pt 400 Tertiary, 14pt gap to the glyph

**Progress Line (when the product needs a ratio)**
- Optional, and at most one per screen. A 3pt-high line with fully rounded ends (1.5pt radius), spanning the content column (26pt from both screen edges on an index screen, the page margin elsewhere), 14pt below the figure it explains
- Track Hairline `#DEDAD2`; filled part Secondary `#7A7671` — it reads like a heavier rule on the paper. (Do not fill it `#CDC8BF`: on the hairline track that is invisible.) It is coral only if nothing else on the screen is.
- State the ratio in type first ("3 of 5 done"); the line only echoes it. No rings, no gauges, no gradient arcs, no percentage badges.

### Navigation

**Glyph Bar (every screen)**
- 44–46pt tall, directly under the status bar, transparent on the paper — no fill, no blur, no bottom border, no centred title
- Index screen: one glyph at the leading edge and one at the trailing edge (e.g. filter left, add right), 21–22pt regular, Secondary, 26pt from the screen edge
- Pushed screen: `chevron.left` 21pt regular in Text at the leading edge; one or two trailing glyphs 20–21pt in Text; both sit on that screen's page margin (22pt on a summary page)
- Reading screen: five or six glyphs spread evenly across the full width (24pt side padding, equal spacers), all outline Text — except the one "kept" glyph, which is filled Coral

**Context Bar (pushed list / timeline)**
- Same 46pt row, 18pt side padding: back chevron → the context glyph in filled Coral at 19pt → a two-line title (17.5pt 700 Ink over 13.5pt 400 Secondary, e.g. "Name" / "Scope · 4 new") → spacer → one or two trailing glyphs in Text
- The title sits left, next to the chevron. Never centred, never a large collapsing title.

**Tabs, only when the product asks for them.** The reference app has no tab bar — top-level destinations are rows on the index screen — so prefer that. When the product does need persistent tabs (most budgeting, fitness and social apps do), draw them in the style's own terms:
- On the paper, no bar fill, no blur; one 1pt Hairline `#DEDAD2` across the top is allowed
- 3–5 equal slots; each a 22pt regular outline glyph with an 11pt label 3pt below (Chinese: PingFang SC 11pt)
- Current tab: glyph and label in Ink `#2E2B27`, label 600; others: glyph and label Tertiary `#A39F99`, label 400
- No pill, no coloured indicator, no coral — the screen's one coral mark lives in the content, not in the tabs
- Height 49pt plus the bottom safe area

### Lists

**Plain Row**
- 46pt tall, 14pt inner horizontal padding (inside a 12pt page margin → content starts 26pt from the screen edge and ends 26pt from the other)
- Leading 20pt line glyph in a 30pt slot (or a 30pt identity mark), 14pt gap, label 18pt 400 Text
- Trailing: an optional count, 15pt 400 Tertiary, tabular digits. Rows with nothing to count show nothing.
- **No dividers between rows, no disclosure chevrons, no row backgrounds.** Rows are separated by height alone.

**Section Head**
- On an index screen: a 40pt-tall row with the same padding as plain rows; label 20pt 700 Ink at the leading edge, `chevron.down` 15pt medium Secondary at the trailing edge (omit the chevron if the group cannot collapse)
- 22pt of empty paper above it. No rule above or below, no uppercase.
- On a summary or reading page the head is just its line of text on the page margin — no 40pt row, no chevron — with 28pt above and 6–10pt below.

**Footer Status**
- One centred line pinned to the bottom of an index screen, 13.5pt 400 Tertiary ("Updated a minute ago"), resting on the bottom safe-area inset (never less than 20pt from the screen edge). An index may simply end after its last row with empty paper down to this line — do not invent extra sections to fill the height.

### Feed (the hanging margin)

**Feed Item**
- 18pt side padding. A 38pt identity mark top-aligned in the margin, 12pt gap → text edge at **68pt**
- Line 1: source/owner name 17.5pt 600 Text; relative age 14pt 400 Tertiary on the same baseline at the trailing edge
- Line 2 (1pt below): byline 15pt 400 Tertiary
- Title (9pt below): 17.5pt 600 Ink, wraps freely
- Optional fact line (6pt below): a 13.5pt outline glyph + 15pt 500 Text ("1 hr 30 min")
- Excerpt (6pt below): 16.5pt 400 Secondary, +2.5pt leading, max 3 lines; an optional **78×78pt thumbnail, 9pt radius**, sits to its right (14pt gap), top-aligned with the excerpt's first line
- A short note-style item may have no title and no thumbnail — just name, byline and one line of excerpt, optionally followed by a wide picture (see below)
- Between items: 20pt of paper, a hairline from the text edge to the trailing margin, 20pt of paper. No card, no background, no action row of like/share icons.

**Inline Picture**
- Spans the text column only (leading 68pt, trailing 18pt), ~260pt tall, 9pt radius, 12pt below the text. Never borders, never captions on top of it. It is fine for the last picture to be cut off by the bottom of the screen.

### Data

**Hero Figure**
- The one number that summarises the screen: 84pt 700 Ink, −2.5pt tracking, proportional digits, left-aligned at the page margin (when the figure starts with a "1", whose side bearing leaves a visible step against the title above, pull it 3pt left; otherwise leave it)
- Its unit sits on the same baseline 10pt to the right: 18pt 400 Secondary, lowercase ("entries read", "day streak", "of 5 done")
- No ring, tile or coloured backdrop around it
- In SwiftUI give the figure a fixed 84pt-tall frame (or negative vertical padding of ~8pt) — the font's natural line box is taller and leaves a hole above and below
- On a summary screen it sits at the 22pt page margin. On an index screen (a home screen that opens with a figure) it sits on the row-content edge at 26pt, 22pt below the well row, and the first section head follows 28pt below it (or below its progress line)

**Bar Chart**
- Bars 20pt wide with 3pt corner radius, evenly distributed across the content width, bottoms aligned; tallest bar ~112pt
- Resting bars `#CDC8BF`; **the current bar Coral** `#D8523F` (the screen's one coral mark); an empty/future slot is a 3pt-tall Hairline stub
- Above each bar (7pt gap): its value, 12.5pt 400 Tertiary, tabular; below (7pt gap): a one-letter or short label, 12.5pt 400 Tertiary. The current bar's value and label are 700 Ink.
- No axes, no gridlines, no legend, no y-labels, no background plate.
- **Many slots (13–31, e.g. a month by day)**: the same chart, thinner. Bars 7pt wide with 2pt radius, evenly distributed edge to edge of the content column; empty/future slots are 7×3pt hairline stubs (a recorded zero and a day that has not happened yet look the same — that is fine). Only the current bar carries a value, 7pt above that bar (12.5pt 700 Ink). Below, label every 7th slot or so ("1", "8", "15", "22") in 12.5pt Tertiary, plus the current slot in 700 Ink; labels are centred on their bar and may overhang it. Skip a regular label that falls within 2 slots of the current one.

**Fact Row (label–value table)**
- 46pt tall; label 17pt 400 Text left, value 17pt 600 Ink right (tabular), baselines aligned
- A hairline above the first row and under every row, spanning the content column

**Entry Row (mark + two lines + value)** — for any list of dated items that belong to a category: transactions, workouts, meals, log entries
- 60pt tall; 36pt identity mark on the page margin (20–22pt), 12pt gap → text edge at ~68pt (the hanging margin, compact)
- Line 1: title 17.5pt 600 Ink (e.g. shop · item); line 2 (2pt below): meta 14pt 400 Tertiary ("Today 12:26 · Food")
- Trailing: value 17pt 600 Ink, tabular, vertically centred; no sign colour (spending is not red, income is not green)
- A hairline between rows from the text edge to the trailing margin, never under the mark

**Mark Strip (quick choice among 3–6 categories)** — e.g. "add an entry: food / transit / coffee / shopping"
- One horizontal row of inline pairs: a 30pt identity mark + 6pt gap + 17pt 400 Text label, pairs ~14pt apart, starting on the page margin
- No chip backgrounds, no borders; a trailing bare `plus` glyph (20pt, Secondary) for "more" is allowed
- Prefer this over a grid when the choices fit on one line; if they don't, use plain rows with marks instead of a 2×2 grid

**Ranked Row**
- 46pt tall; 30pt identity mark sitting directly on the page margin (no extra row padding), 14pt gap, label 18pt 400 Text, value 17pt 600 Ink at the trailing edge — a bare number or number + short unit ("21", "25 days"). Sorted high to low. No dividers, no rank numbers, no inline bars.
- An optional footnote under the list, 15pt 400 Tertiary, indented to the label edge (44pt) — "and 9 from everywhere else"

### Reading Page

- 26pt side margins. Under the glyph bar (22pt): **source line** — a 27pt rounded-square mark (6pt radius) + 9pt gap + source name 16.5pt 500 Text
- **Reading title** 12pt below: 34pt 700 Ink, −0.7pt, tight leading, 2–3 lines, left-aligned
- Date 6pt below: 15pt 400 Secondary; author 3pt below: 15pt 600 Secondary
- **Lead picture** 24pt below: full-bleed (screen edge to screen edge), ~286pt tall, **square corners**, no overlay text
- Below (22pt): one summary line 15pt 400 Tertiary with " · " separators; body prose 18.5pt 400 Text with +5.5pt leading (12pt below); sub-heads 20pt 700 Ink (24pt above, 10pt below); plain content lines 18.5pt 400 Text, 9pt apart, no bullets, no numbers in circles

### Input Fields

**Search / Text Field**
- 44pt tall, Well `#E5E1DC` fill, 12pt radius, no border; leading 17pt outline magnifier in Secondary; placeholder 17pt 400 Tertiary; typed text 17pt 400 Text
- Focus: no coloured ring — the caret is Ink

**Toggle / Selection**
- Prefer a trailing filled-Ink check glyph on the chosen row over a switch. If a switch is required, tint it Ink `#2E2B27`, never coral or green.

## 5. Layout Principles

### Spacing System
- Base unit: 2pt; common steps: 2, 6, 10, 12, 14, 18, 20, 22, 24, 26, 28
- Row height: 46pt (plain, fact and ranked rows); section head 40pt; well row 62pt; glyph bar 44–46pt
- Glyph slot 30pt + 14pt gap → row labels start 44pt in from the row's content edge
- Group gap: 22pt of empty paper before a section head; 28pt before a section head on a summary page
- Feed rhythm: 20pt · hairline · 20pt

### Vertical Rhythm of a Summary Screen
Top to bottom, with the gap *above* each block (regular / compact). Start from the regular values; on a screen under 900pt tall (which includes the 874pt reference phone) tighten toward the compact values only as far as needed for the content to fit — if more than ~40pt of paper is left empty at the bottom, give it back to the gaps above:
- Glyph bar 46pt → **14 / 6pt** → page title → 3pt → subtitle
- **14 / 8pt** → hero figure + unit (84pt-tall line) — the figure must never look attached to the subtitle above it
- **8 / 2pt** → bar chart (each value label 7pt above its bar; max bar 112 / 88pt; axis labels 7pt below)
- **20 / 10pt** → first hairline → fact rows (46pt each)
- **28 / 16pt** → section head (a 20pt bold text line, not a 40pt row) → 6pt → ranked rows (46pt each) → 2pt → footnote (optional — the first thing to drop)
- Whatever is left over stays as empty paper at the bottom. If it still does not fit, drop a fact row or a ranked row; never shrink rows, type, or the hero figure.

### Page Margins (one per screen type — do not mix on a screen)
- Index / list screen: 12pt page margin + 14pt row padding (glyphs and heads start at 26pt; the well row's edge at 12pt)
- Feed / timeline: 18pt; text edge at 68pt
- Summary / stats / settings: 22pt
- Reading page: 26pt for text; pictures 0pt (full-bleed)

### Screen Archetypes
The style has four page shapes. Map any product screen onto the nearest one rather than inventing a dashboard.
1. **Index** — glyph bar (two corner glyphs, no title) → the well row naming the current context → plain rows → section heads with more rows (rows that have an identity use 30pt marks instead of glyphs) → centred footer status. A home screen, a library, a settings root.
2. **Timeline** — context bar → feed items in the hanging margin separated by inset hairlines. An inbox, an activity log, a list of entries, a to-do list with owners.
3. **Summary in type** — glyph bar → page title + grey subtitle → hero figure + unit → bar chart → fact rows on hairlines → a bold section head → ranked rows with marks → grey footnote. Any statistics, review, progress or account screen.
4. **Reading page** — spread glyph toolbar → source line → big tight title → date/author → full-bleed picture → prose. Any detail screen.

A screen that mixes needs (a home screen with "this month / today / quick add / recent items") is built from the same pieces, top to bottom, on one page margin (20–22pt):
1. Glyph bar, or a Page Title (33pt 700 Ink) with a date line, with one or two bare glyphs at the trailing edge
2. The hero figure with its unit and one grey statement line under it ("Budget left · spent ¥1,520 · 12 days to go")
3. One small chart *or* one progress line under the figure — a 7-slot Bar Chart (resting `#CDC8BF`, the current slot coral) is the style's own way to show "the last week"; use it when the product has a daily number
4. Optionally the well row as a summary of "today" (title + subtitle + trailing value)
5. Section heads (20pt 700 Ink) with Mark Strips, Entry Rows or plain rows under them
6. Tabs at the bottom only if the product needs them

Pick the pieces the product actually needs; you do not have to use all of them. Still never tiles, never a grid of stat cards, never a horizontal carousel, never a second hero figure, and still exactly one coral element (if the chart has the coral bar, the well row's glyph is Ink, not coral).

### Whitespace Philosophy
- **Paper is the container**: groups are separated by empty paper and a bold head, not by boxes
- **One column, one edge**: every text line on a screen starts on one of at most two left edges (the page margin and the label/text edge)
- **Airy rows**: 46pt rows with 18pt labels; do not compress to 36–40pt to fit more
- **Let it run off**: content may end mid-screen (leave the paper empty) or be cut by the bottom edge; never stretch or pad components to fill the height

### Border Radius Scale
- Square (0pt): full-bleed lead pictures, hairlines
- Bar (3pt): chart bars, progress line
- Small (6pt): the 27pt square source mark
- Picture (9pt): thumbnails and inline pictures
- Well (12pt): the well row, the well button, input fields
- Circle: identity marks
- Nothing uses 16pt+ radii; there are no pills or capsules

## 6. Depth & Elevation

The style is completely flat. There is one plane — the paper — and one tonal step — the well.

| Level | Treatment | Use |
|-------|-----------|-----|
| Paper (Level 0) | `#F4F1EB`, no shadow, no border | Everything: bars, rows, feed items, charts, prose |
| Well (tonal step) | `#E5E1DC` fill, 12pt radius, no shadow | The one selected row; well button; input field |
| Hairline | 1pt `#DEDAD2` | Row separators in feeds and fact tables; ring on identity marks |
| Sheet (only true overlay) | Paper `#F4F1EB`, 16pt top corners, scrim `rgba(46,43,39,0.25)` | Menus and pickers — still no shadow |

**Shadow philosophy**: there are none — not on rows, pictures, marks, buttons or bars. No blur materials, no glass, no gradients, no inner shadows. If something needs to stand out, make it bolder, give it the well, or make it the coral mark.

### Motion
- Quiet and short: 150–250ms ease-out; pushes use the native iOS slide
- Selecting a row cross-fades the well in (150ms); nothing bounces or scales
- Toggling a glyph swaps outline → filled with a 120ms cross-fade and a soft haptic
- Chart bars may grow from the baseline once (250ms); numbers do not count up

## 7. Do's and Don'ts

### Do
- Paint the whole screen Oat Paper `#F4F1EB`, including behind the status bar and home indicator
- Keep text warm grey: Ink `#2E2B27` for bold titles/values, Text `#3F3B35` for labels and prose, `#7A7671` and `#A39F99` for support
- Spend Coral `#D8523F` on exactly one small element per screen (context glyph, kept icon, or current bar)
- Use bare regular-weight outline glyphs at 20–21pt, grey, with nothing behind them
- Reuse the reference app's components on new screens: the 7-slot bar chart for any daily number, entry rows for any dated list, the mark strip for a quick choice — change the content, keep the treatment
- Hang identity marks in the margin and start every text line and hairline on the shared edge to their right
- Mark the current row with the Well `#E5E1DC` at 12pt radius — once per screen
- Set rows 46pt tall with 18pt regular labels and pale-grey trailing counts
- Show numbers as type: an 84pt bold figure with a small grey unit, bold right-aligned values in fact rows
- Draw charts as plain `#CDC8BF` bars with one coral bar, values above and letters below, no axes
- Keep pictures flat and muted; 9pt radius when inset, square when full-bleed
- Write in sentence case, left-aligned

### Don't
- Don't put content in cards, tiles, grouped inset lists, bordered boxes or tinted panels — the paper is the only surface
- Don't add shadows, glows, gradients, blur or glass anywhere
- Don't use pure black `#000000` or pure white `#FFFFFF` for text or backgrounds
- Don't use coral on more than one element per screen, as a fill for buttons/rows/chips, or as text/link colour
- Don't introduce a second accent — no green for success, no blue for links, no coloured category chips
- Don't put circles, pills or tinted squares behind glyphs; don't use bold or filled glyphs for inactive actions
- Don't add a floating action button, a segmented control with a filled thumb, or a coloured header band; don't give tabs a bar fill, pill or coral indicator
- Don't use capsule buttons or coral/dark filled call-to-action buttons; the only filled button is the well button
- Don't write ALL-CAPS or letter-spaced labels; don't centre titles or heads
- Don't draw progress rings, gauges, donut charts, heatmap grids of coloured squares, or stat-tile grids
- Don't put dividers between plain list rows or disclosure chevrons at their ends
- Don't run a feed hairline under the mark — it starts at the text edge
- Don't use a rounded, serif or monospaced face; don't use weight 800/900 or 300
- Don't use system `List`/`Form`/`TabView`/large-title `NavigationStack` chrome — it brings grouped backgrounds, separators and bars that break the page

## 8. Responsive Behavior

### Device Sizes
| Device | Width | Key Changes |
|--------|-------|-------------|
| iPhone SE / mini | 375pt | Reading title 30pt; group gaps 22pt → 10pt; drop the last row of a group rather than shrinking rows; chart max bar 76pt |
| iPhone 17 / 17 Pro | 393–402pt | Reference layout; under 900pt tall, use the compact gaps from "Vertical Rhythm of a Summary Screen"; chart max bar 88pt; lead picture 230pt |
| iPhone Pro Max / Plus | 430–440pt | Full gaps (22/28pt), chart max bar 112pt, lead picture 286pt |
| iPad | 768pt+ | Keep a single reading column, max 560pt wide, centred on the paper; index may sit as a 320pt left column |

### Dynamic Type
- Body prose, excerpts, row labels, titles: scale
- Hero figure, chart labels, trailing counts, ages: fixed (layout-sensitive)

### Touch Targets
- Glyphs: 20–21pt drawn, 44pt hit
- Rows: 46pt tall, full-row tap
- Well row: 62pt, full-row tap
- Feed item: whole item taps through; no inline action icons

### Safe Area Handling
- Top: paper runs under the status bar; the glyph bar starts 2pt below the safe-area inset
- Bottom: paper runs under the home indicator; the footer status sits ≥20pt above the bottom edge
- Sides: use the per-archetype page margin (12 / 18 / 22 / 26pt)
- Status bar: dark content in light mode

## 9. Agent Prompt Guide

### Quick Color Reference
- Paper: `#F4F1EB` (dark `#1C1A17`)
- Well (selected row, button, field): `#E5E1DC` (dark `#2A2723`)
- Hairline: `#DEDAD2` (dark `#34302B`)
- Ink (bold titles, values): `#2E2B27` (dark `#EDE8DF`)
- Text (labels, prose): `#3F3B35` (dark `#D6D0C6`)
- Secondary (subtitles, excerpts, index glyphs): `#7A7671` (dark `#9C968D`)
- Tertiary (counts, ages, captions): `#A39F99` (dark `#6F6A63`)
- Coral (one mark per screen): `#D8523F`
- Bar rest: `#CDC8BF`
- Mark fills: `#2E2B27` · `#E6D4AE` · `#6B2D5C` · `#8FA68A` · `#C9A08A` · `#6F7F8C`

### Example Component Prompts
- "Build an Oat Margin index screen in SwiftUI with a plain `VStack(alignment: .leading, spacing: 0)` on `#F4F1EB` that ignores safe areas (no `List`, no `NavigationStack` title). Top: a 44pt row with one 21pt regular outline glyph at each end in `#7A7671`, 26pt from the screen edges. 22pt below: the well row — 62pt tall, `#E5E1DC`, 12pt continuous radius, 12pt from the screen edges, 14pt inner padding — holding a filled `#D8523F` symbol at 25pt, then a 20pt bold `#2E2B27` title over a 14.5pt regular `#7A7671` subtitle, and a trailing `chevron.down` 15pt medium `#7A7671`. Then plain rows: 46pt tall, 20pt regular outline glyph in a 30pt slot in `#7A7671`, 14pt gap, 18pt regular `#3F3B35` label, trailing 15pt regular `#A39F99` count with `.monospacedDigit()`. No dividers, no chevrons. Section heads: 20pt bold `#2E2B27`, 40pt tall, 22pt of space above."

- "Create an Oat Margin feed item: `HStack(alignment: .top, spacing: 12)` with 18pt side padding. Left: a 38pt circle filled `#6B2D5C` with a semibold 16pt symbol in `#F3DCE8` and a 1pt `#DEDAD2` ring. Right column: name 17.5pt semibold `#3F3B35` with a 14pt `#A39F99` age at the trailing edge on the same baseline; byline 15pt `#A39F99`; 9pt gap; title 17.5pt semibold `#2E2B27`; 6pt gap; excerpt 16.5pt regular `#7A7671`, lineSpacing 2.5, 3 lines, with a 78×78pt picture clipped to a 9pt continuous radius at its right (14pt gap). Close with 20pt of space and a 1pt `#DEDAD2` rule that starts 68pt from the left edge and ends 18pt from the right."

- "Build an Oat Margin summary screen: 22pt side margins on `#F4F1EB`. A 46pt row with `chevron.left` (21pt regular `#3F3B35`) left and one outline glyph right. Page title 33pt bold `#2E2B27`, tracking −0.6; subtitle 15.5pt `#7A7671` 3pt below. Then, baseline-aligned, the hero figure — 84pt bold `#2E2B27`, tracking −2.5, proportional digits, in an 84pt-tall frame — and 10pt to its right a unit in 18pt regular `#7A7671`. Then a bar chart: bars 20pt wide, 3pt radius, `#CDC8BF`, bottoms aligned, max 112pt tall, each with its value above and a one-letter label below in 12.5pt `#A39F99`; the current bar is `#D8523F` with its two labels in bold `#2E2B27`; an empty slot is a 3pt `#DEDAD2` stub. No axes or gridlines. Then a 1pt `#DEDAD2` rule and three 46pt fact rows (17pt regular `#3F3B35` label left, 17pt semibold `#2E2B27` value right, a rule under each). Then a 20pt bold head and ranked rows: 30pt round mark, 18pt regular label, 17pt semibold value right."

- "Create an Oat Margin reading page: a 46pt toolbar of six evenly spread 20pt outline glyphs in `#3F3B35` (24pt side padding), one of them filled `#D8523F`. 26pt text margins. A 27pt rounded-square mark (6pt radius, `#2E2B27` fill) + source name 16.5pt medium `#3F3B35`. Title 34pt bold `#2E2B27`, tracking −0.7, tight leading, left-aligned, two lines. Date 15pt `#7A7671`; author 15pt semibold `#7A7671`. A full-bleed, square-cornered picture 286pt tall. Then a 15pt `#A39F99` summary line and body in 18.5pt regular `#3F3B35` with lineSpacing 5.5; sub-head 20pt bold `#2E2B27`."

- "Add a done/not-done row in Oat Margin: 46pt plain row, 30pt round mark (muted fill, 1pt `#DEDAD2` ring), 18pt regular `#3F3B35` label, trailing glyph at font size 19 (≈22pt drawn) — outline `circle` in `#A39F99` when open, `checkmark.circle.fill` in `#2E2B27` when done. No green, no strike-through, no card."

### Iteration Guide
1. The page is one flat `#F4F1EB` paper — if you see a card, a box, a shadow or a bar background, remove it
2. Count the coral: exactly one `#D8523F` element per screen; everything else is grey
3. Text is warm grey — `#2E2B27` bold for titles and values, `#3F3B35` regular for labels, `#7A7671` / `#A39F99` for support; never black
4. One grotesk, sentence case, left-aligned; hierarchy by size and by 700/600 vs 400 only
5. Glyphs are bare 20–21pt regular outlines in grey — no shapes behind them
6. Marks hang in the margin; names, titles, excerpts and hairlines share the 68pt edge
7. The well (`#E5E1DC`, 12pt radius, 62pt) appears once, behind the current row — it is the only filled chrome
8. Rows are 46pt with 18pt labels and pale trailing counts; no dividers, no chevrons
9. Numbers are type: 84pt bold figure + grey unit; charts are `#CDC8BF` bars with one coral bar and no axes
10. No floating button, no filled CTA, no rings or gauges; tabs (if needed) are bare glyphs on the paper — when unsure, set it as a line of type on the paper
11. The well holds current *content*, never the app name; a home screen may use hero figure + 7-slot bars + entry rows together
