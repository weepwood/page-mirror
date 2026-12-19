---
version: alpha
name: Graphite Ingot
description: "A dark, gallery-like mobile style. Warm graphite ground (#161616), warm-white type in one geometric round-bowled sans, and square pictures that carry all the colour. Chrome is greyscale. Three small accents each have one job: blush (#F0BFB6) is the editor's voice in type, a tiny two-storey gold tile marks a grade, and solid white marks the one primary or current thing. Flat everywhere; the only shadow sits under a featured picture."
colors:
  ground: "#161616"
  panel: "#1E1E1E"
  raised: "#282828"
  bar-idle: "#3A3A3A"
  line: "#2F2F2F"
  ink: "#F6F3F1"
  ink-soft: "#C9C5C6"
  body: "#B5B0B2"
  grey: "#9C9799"
  dim: "#686365"
  white: "#FFFFFF"
  on-white: "#141414"
  blush: "#F0BFB6"
  ribbon: "#E8742A"
  gold-hi: "#F6DC8C"
  gold: "#DDAE3E"
  gold-lo: "#B07E24"
  gold-ink: "#2A1E06"
  gold-base: "#1C160A"
rounded:
  label: 2px
  thumb: 4px
  plate: 6px
  button-sm: 8px
  featured: 10px
  tile: 12px
  panel: 14px
  pill: 999px
spacing:
  margin-browse: 20px
  margin-focus: 24px
  grid-gap: 10px
  grid-row-gap: 20px
  section-gap: 28px
---

# Design System: Graphite Ingot (mobile)

## 1. Visual Theme & Atmosphere

Graphite Ingot is a quiet, dark gallery wall. The page is warm graphite (`#161616`, never pure black); type is a warm white (`#F6F3F1`) in a single geometric sans with round bowls, mostly at Medium weight, so even the 34pt screen title feels calm. Nothing in the chrome has a hue: surfaces step up in three greys, icons and controls are white or grey, and there are almost no borders.

Colour comes from **plates**: square pictures with small corners (6pt, 10pt when featured) — covers, artwork, product shots, or flat poster-like illustrations drawn in code. A screen of four plates looks like a shelf of printed sleeves on a dark wall. The caption sits *under* the plate, never over it.

Three small accents each do one job, and none of them is a "brand colour" for buttons:

- **Blush** (`#F0BFB6`) is the editor's voice. It is only ever *type*: the opening headline, the title on a feature card, one insight line under a big number, a small caps kicker above a passage. About one blush line per screen.
- **The ingot** is a tiny two-storey gold tile that vouches for an item's grade (a quality tier, an edition, a verified source) — the only metal in the system.
- **Solid white** marks the single primary or current thing: the main button, the play/pause disc, the selected chip, the current bar in a chart.

Browsing screens are flat graphite. Focus screens — an opener, or one item's own screen — let colour flood the *ground*: a soft haze on the opener, a vertical dye taken from the item's plate on the item screen, both back to graphite by the lower third.

**Key Characteristics:**
- Warm graphite ground `#161616`, greys `#1E1E1E` / `#282828`, warm-white ink `#F6F3F1`; no hue in chrome
- One round geometric sans, mostly Medium (500) and DemiBold (600)
- Square plates r6 / r10 carry all the colour; captions underneath; two-column wall, 10pt gutter
- Blush = editorial type, about one line per screen; gold ingot = grade mark; solid white = the one primary or current thing; orange = a tiny label strip
- Flat, with one deep shadow under a featured plate; focus screens dye the ground from the content, browsing screens stay graphite
- Flat glyph tab bar: active glyph on an r12 `#282828` tile, page fading out above it

## 2. Color Palette & Roles

### Ground & Surfaces (dark — the primary appearance)
- **Graphite** (`#161616`): every browsing screen, and the bottom of every dyed screen.
- **Panel** (`#1E1E1E`): summary panels, sheets. Carries a 1pt edge of white at 5%.
- **Raised** (`#282828`): chips, small utility buttons, the active tab tile, action tiles, progress tracks, input fields.
- **Idle Bar** (`#3A3A3A`): non-current bars in a chart.
- **Line** (`#2F2F2F`): hairlines on graphite. On a dyed ground use white at 8% instead.

### Text
- **Ink** (`#F6F3F1`): titles, names, figures, icons.
- **Ink Soft** (`#C9C5C6`): labels on unselected chips.
- **Body** (`#B5B0B2`): long-form paragraphs. The trailing sentence of a lead is `#8E898B`.
- **Grey** (`#9C9799`): second lines, units, inactive tab glyphs, trailing values.
- **Dim** (`#686365`): axis labels, pager dots, placeholders, disabled.
- On a dyed ground, secondary text is white at 60% (so it picks up the dye); kickers white at 70%.

### Accents (each has exactly one role)
- **Blush** (`#F0BFB6`): editorial type — display headline, feature title, insight line, kicker. Never a fill, never an icon, never a control.
- **White** (`#FFFFFF`) with **On-White** (`#141414`): primary button, play disc, selected chip, floating action, current chart bar (`#F6F3F1`), progress fill.
- **Ingot Gold** (`#F6DC8C` → `#DDAE3E` → `#B07E24`, top-left to bottom-right) with **Gold Ink** (`#2A1E06`) and **Gold Base** (`#1C160A`): the grade badge only.
- **Ribbon Orange** (`#E8742A`): the "hot" label strip on a plate. At most one or two per screen.

### Plates (content colour, not UI colour)
Plates may use any hue. Good plate palettes are 3–5 colours in one key: peach sky + sage-to-bottle-green bands; navy-to-plum night + cream disc; sunflower yellow + amber + black; ember red-to-orange rings on near-black; pale paper + black line + one orange dot; cream + two greens + one gold. Neighbouring plates should differ in key (one pale, one dark, one hot).

### Dyed Grounds (focus screens only)
- **Item dye**: vertical gradient — the plate's deepest saturated colour at the top (the sample uses `#1C4074`), a darker step at 40% (`#132C4E`), near-graphite at 74% (`#15171B`), `#161616` at 100%. Pick the dye from the picture: a red plate gives `#6A2418` → `#3D1710`, a green one `#1D4A3A` → `#12302A`.
- **Opening haze**: on `#101010`, two or three very large blurred ellipses (burnt orange `#B5501B` / `#C65A1E` top-left, bottle green `#0D4A3A` right-centre, a thin peach streak `#E9B78D` between), then a fade to `#101010` from 46% to 80% of the height. Keep it to two hues plus black.

### Semantic
No green/red status system: "done" is white, destructive is text in `#E58A7A`, warnings reuse the orange label strip.

### Light appearance (derived, not in the sample)
Default to dark. Light, if required: ground `#F6F4F2`, panel `#FFFFFF`, raised `#ECE8E5`, line `#E4DFDC`, ink `#161616`, grey `#6F6A6C`, dim `#A8A3A5`, editorial voice `#B5645A`, primary fill `#161616` with white content.

## 3. Typography Rules

### Font Family
- **Latin and digits**: `Avenir Next` — a geometric sans with round bowls. Stack: `"Avenir Next", "Nunito Sans", "PingFang SC", system-ui, sans-serif`. Where it is unavailable pick another round geometric sans; do not fall back to a condensed or grotesque face.
- **Chinese**: `PingFang SC` (the Latin face has no CJK glyphs). Medium → PingFang SC Medium, DemiBold → Semibold, Regular → Regular. Tracking is 0 on Chinese text, except kickers: wherever this card says "11pt caps kicker", Chinese is 12pt Semibold with 1.5pt tracking.
- **No serif, no mono, no second family.** Digits are proportional, never tabular-mono.

### Hierarchy

| Role | Size | Weight | Tracking | Colour | Notes |
|------|------|--------|----------|--------|-------|
| Display | 44pt | 600 | -0.8 | Blush | Opening headline, two lines |
| Hero Figure | 92pt | 500 | -3.5 | Ink | One per summary screen; 64pt / -2 when it shares a home screen |
| Page Title | 34pt | 500 | -0.4 | Ink | Top-left of every browsing screen |
| Figure (panel) | 30pt | 500 | -0.8 | Ink | Trailing value in a summary panel |
| Feature Title | 27pt | 600 | -0.4 | Blush | On a feature card, two lines |
| Item Title | 25pt | 600 | 0 | Ink | The item's name on a focus screen |
| Lead | 22pt | 600 | -0.2 | Ink + `#8E898B` | First sentence ink, the rest grey |
| Section Head / Insight | 20pt | 600 | 0 | Ink / Blush | Insight line is the same style in Blush |
| Unit | 20pt | 500 | 0 | Grey | After a hero figure, on its baseline |
| Button / Panel Title / Tagline | 17pt | 600 / 600 / 500 | 0 | — | Tagline is white at 74% |
| Name / Value | 16pt | 500 | 0 | Ink / Grey | Caption under a plate, row label |
| Body | 16pt | 400 | 0 | Body | Long reading only |
| Chip / Item Sub | 15pt | 500 | 0 | Ink Soft / Grey | |
| Sub | 14pt | 500 | 0 | Grey | Second line everywhere |
| Small Button / Pill / Bar Value | 13pt | 500 (bar value 600) | 0 | Ink | |
| Time / Meta | 12pt | 500 | 0 | Grey or white 60% | |
| Kicker / Axis | 11pt | 600 / 500 | 1.6 / 0 | varies | Kicker is ALL CAPS; in Chinese 12pt, tracking 1.5 |
| Label Strip | 8.5pt | 700 | 0.7 | — | ALL CAPS, on plates only |

### Principles
- **Medium is the voice.** Page titles and the hero figure are 500, not bold. Size carries hierarchy; weight stays calm. Never 800/900.
- **Two-line pairs everywhere**: a name in Ink over a 14–15pt line in Grey, 1–2pt apart; line height about 1.25 for UI text, 1.1 for display, 1.7 for body.
- **Caps only when tiny** (11pt kickers, 8.5pt label strips); headlines are sentence case.
- **Blush is a sentence, not a label**: something an editor said ("A new high in November"), not a status.

## 4. Component Stylings

Components marked *derived* are not in the sample; they are built from its parts.

### Buttons

**Primary Capsule** — the one main action of a focus screen.
- Full content width, 56pt tall, capsule; fill `#FFFFFF`; label 17pt 600 `#141414`, optional 15pt arrow glyph 10pt after it. No shadow, no border.
- Holds: start / open / continue / buy. One per screen, pinned near the bottom.

**White Disc** — the transport or confirm control.
- 50pt circle, `#FFFFFF`, 18pt solid `#141414` glyph (play, pause, check, plus). A 40pt version sits at the trailing end of a row or panel.
- Holds: the single live control. With only play/pause it sits at the left of the Progress Bar (16pt gap), as in the sample.
- **Transport Row** (derived — when there are skip or extra controls): Progress Bar full width with its times beneath; 20pt below, one centred row — a 56pt White Disc in the middle, bare 26pt Ink skip glyphs 28pt either side (a tiny 8pt number inside is fine), and at the two ends a Small Utility Button each (at most 76pt wide: a short value such as "1.25×", or a 12pt glyph plus "30") for settings such as speed or a sleep timer.

**Small Utility Button** — "See all", a period picker, "Edit".
- 32–34pt tall, r8–r9 rectangle (not a capsule), fill `#282828`, 12–13pt horizontal padding; 13–14pt 500 Ink; optional 10pt bold chevron-down 6pt after the text.
- Holds: one or two words, or a small setting ("1.25×", "30 min"). Sits at the trailing end of a title or section head, or at the ends of a Transport Row.

**Secondary Capsule** (derived) — 48pt, `#282828`, 1pt white 6% edge, 16pt 500 Ink.

**Icon Button** — bare 20pt medium-weight glyph in Ink, 44pt hit area, 22pt between neighbours. No circle or tile behind it. A "liked/saved" state fills the glyph in Ink — not blush, not red.

**Floating Action** (derived — the sample has none) — 56pt `#FFFFFF` disc, 22pt `#141414` glyph, 20pt from the trailing edge, 12pt above the tab bar; shadow black 50%, blur 24, y 10. It is the screen's white element: do not pair it with a Primary Capsule.

### Core Atoms

**Plate** — the picture.
- Always square. Radius 6pt in grids and rows, 10pt when featured (≥ 200pt) or on a feature card, 4pt at thumbnail size (38–44pt). A 0.5pt inner edge of white at 7%.
- Real artwork or photos: crop square, no tint. No artwork: draw a flat poster — a 2–3 stop wash or flat fill, one disc (sun, moon, lamp), and 3–6 overlapping bands, rings or a repeated tile, in a 3–5 colour palette (§2 Plates).
- Holds: anything with an identity — an album, show, product, course, place, category, project.
- Not: a grey placeholder, an icon centred on a tinted square, initials, a circle, a portrait rectangle.
- People are the exception: avatars are circles, 32–40pt.

**Ingot (grade badge)**
- A square tile, radius 11% of its size, split in two storeys: the top 56% is the gold gradient with a dark `#2A1E06` word in Bold (size ≈ 24% of the tile); the bottom 44% is `#1C160A` with a gold `#DDAE3E` caps word (≈ 18% of the tile, slight tracking). 1pt gold edge.
- Sizes: 30pt beside a name in a grid; 46pt at the trailing end of an item title or leading a summary panel; 18pt inside a spec pill — below 26pt it has no words, just a dark dash above and a gold dash below.
- Holds: one two-word grade the product really has ("Hi-Res / AUDIO", "First / EDITION", "Pro / MEMBER", 精选 / PICK). It marks a *subset*: some items, never all.
- Not: a button, a price, a count, a notification dot. Never gold text or gold icons elsewhere. If the product has no notion of grade, leave the ingot out rather than invent one per row.

**Label Strip**
- 8.5pt 700 caps, tracking 0.7; padding 7×4pt; radius 2pt; pinned to the plate's bottom-left, inset 8pt (12pt on a featured plate).
- Two versions: white fill with `#111111` text (neutral: NEW, LIVE, 12 MIN); orange `#E8742A` fill with white text and a 7pt sparkle glyph (hot: editor's pick, of the week).
- One strip per plate; most plates have none. Chinese: 10pt Semibold, tracking 0.5.

**Spec Pill**
- 34pt capsule, fill white at 10% (on any ground), padding 9pt leading / 14pt trailing; a lead mark (18pt ingot or 12pt Ink glyph), 8pt gap, 13pt 500 Ink at 92%.
- Holds: two or three facts about the item joined by " · " (year · size, duration · format). Read-only, one or two per item, left-aligned at the margin. Not a filter, not a button.

**Chip (filter / scope)**
- 40pt capsule, 17pt horizontal padding, 8pt apart, one row scrolling off the trailing edge.
- Selected: `#FFFFFF` with `#141414` content. The sample's first chip is a 58pt-wide white capsule holding only a home glyph; a selected text chip is equally correct.
- Unselected: `#282828`, 1pt white 6% edge, 15pt 500 `#C9C5C6`.

**Progress Bar**
- Capsule track with a capsule fill. 4pt tall for playback/timers (track white 18%, fill white); 3pt for ratios inside rows (track `#282828`, fill `#E9E4E1`).
- Times or counts sit 8pt below in 12pt 500 at white 60%: elapsed at the left, "Part 2 of 5 · 1:30" at the right. No thumb knob at rest.

**Pager Dots** — an 18×5pt Ink capsule for the current page, 5pt Dim dots for the others, 6pt apart.

**Hairline** — 1pt, white 8% on dye or `#2F2F2F` on graphite, full content width; separates controls from reading matter, never list rows.

### Navigation

**Title Row (browsing screens)**
- Page Title 34pt 500 at the leading margin, 6pt below the safe area; at the trailing edge either two bare 20pt glyphs or one Small Utility Button. No bar fill, no centred title, no back-title.

**Focus Top Bar (item / modal screens)**
- 44pt tall: leading chevron (down for a sheet, left for a push) 18pt semibold; centred kicker 11pt 600 caps tracking 1.6 at 70% opacity naming the context; trailing ellipsis 18pt. All Ink, transparent over the dye.

**Tab Bar**
- Flat on `#161616`, no top border, no blur. Above it a 34pt gradient from transparent to `#161616`, so content dissolves into the bar and the last row is visibly cut — the cue to scroll.
- Four glyphs (3–5 is fine), 20pt medium — filled variants where the icon set has them, otherwise line icons at stroke 2; the tile, not the icon, shows the active tab. Each sits in a 64×40pt slot, slots spread evenly across the width; the active slot is an r12 `#282828` tile with an Ink glyph, the others Grey with no tile. 6pt above, 2pt below plus the safe area.
- The sample has no labels — prefer that. If the product needs labels: shrink the tile to 56×32pt behind the glyph and set a 10.5pt 500 label 3pt under it (Ink active, Grey inactive). Never tint the active tab blush, gold or white-filled.
- Focus screens in the sample drop the tab bar; the reading block simply runs off the bottom (a 40pt fade to `#161616` at the edge is fine). Keep the bar if the product's navigation needs it there.

### Lists & Grids

**Plate Wall (two-column grid)** — the signature list.
- Two columns, 10pt gutter, 20pt between rows. Cell: plate (square, full column width), 9pt, then Name 16pt 500 Ink over Sub 14pt 500 Grey, one line each (a long title may take two lines); an optional 30pt ingot at the trailing end, 3pt lower than the name.
- Holds: any catalogue where the picture identifies the item — new arrivals, library, results. Not transactions, settings or messages (use List Rows).

**Shelf (horizontal row)** (derived) — plates 148pt wide, 10pt apart, same caption, the last one cut by the trailing edge. For "continue", "recent", "because you…". A section may be a shelf or a wall, not both.

**List Row** (derived from the ranked row)
- 56pt plate r6 (or 38pt r4 in dense lists), 14pt gap, Name 16pt 500 Ink over Sub 14pt 500 Grey, trailing: a 16pt 500 value (Ink when it is the point of the row, such as an amount; Grey when incidental, such as a duration), a 12pt time, or a bare glyph; a graded item puts a 30pt ingot 12pt before it. Rows are 14pt apart with **no dividers and no row background**.
- Holds: episodes, entries, orders, tracks, tasks. Items with no picture of their own (transactions, tasks) take the plate of their *category* — one poster per category, reused, so the column of plates reads as a colour code. A row can carry a 3pt Progress Bar under its text (text and bar 8pt apart).
- Done/undone tasks: a 22pt white disc with a `#141414` check vs a 1.5pt Dim ring.

**Section Head**
- 20pt 600 Ink over an optional 14pt 500 Grey line, 1pt apart; an optional Small Utility Button at the trailing end. 28pt above, 12–14pt below.

### Data

**Hero Figure**
- 92pt 500 Ink, tracking -3.5, with the unit in 20pt 500 Grey 10pt after it on the same baseline; 10pt under the title row. Currency or sign prefixes are 30pt 500 Grey before the figure; a short label ("spent this month") may take the unit's place.
- Directly beneath, close but never touching the digits (2–6pt of air): the **Insight Line**, 20pt 600 Blush — one human sentence about the number.
- Holds: the one total the screen exists for. One per screen. On a home that also has lists, set it at 64pt.

**Bar Chart**
- Bars 20pt wide with 4pt corners (all four), evenly spread over the content width, bottom-aligned, tallest about 118pt; chart block about 166pt including labels, 20pt below the insight line.
- Idle bars `#3A3A3A`; the current bar Ink with its value above in 13pt 600 Ink (8pt gap); an empty period is a 4pt `#282828` stub. Labels 11pt 500 Dim (current one Ink), 8pt under the bars.
- No axes, gridlines, legend or second colour. For 7 bars use 28pt width; for a mini chart in a panel, 10pt bars up to 44pt tall.
- Not: line charts with gradient fills, donuts, coloured series. A ratio is a Progress Bar; a share is a Ranked Row.

**Summary Panel**
- `#1E1E1E`, r14, 1pt white 5% edge, 76pt tall, 16pt horizontal padding: a 46pt lead (ingot, or a 46pt plate r6), 14pt gap, Title 17pt 600 Ink over Sub 14pt 500 Grey, and a trailing Figure 30pt 500 Ink (tracking -0.8).
- **Resume variant**: lead is the item's 46pt plate, trailing is a 40pt White Disc, and a 3pt Progress Bar sits 8pt under the sub line (panel grows to 88pt; any Summary Panel may carry this bar for a ratio). Use it for "continue where you left off"; say so in the sub line ("Source · 23 min left") or in a Section Head above — the panel has no label of its own.
- Holds: one fact with one number, or one thing to resume. With no natural lead, omit it and start at the title. One or two per screen, stacked 10pt apart. Do not build a dashboard of many panels or put panels in a 2×2 grid.

**Ranked Row**
- 38pt plate r4, 14pt gap; first line Name 16pt 500 Ink with Value 16pt 500 Grey at the trailing edge; 8pt below, a 3pt bar (track `#282828`, fill `#E9E4E1`) sized against the largest value. Rows 11pt apart.
- Holds: breakdowns by category, top-N lists, budgets.

**Action Tiles** (derived — quick actions)
- A row of 3–4 equal tiles, 10pt apart: each an r12 `#282828` tile 56pt tall with a centred 20pt Ink glyph, and a 12pt 500 Grey label 6pt under the tile. Same material as the active tab tile.
- Holds: shortcuts ("Scan", "Add", "Transfer"); a 14pt 500 Grey line may name the group above them. The most important shortcut may instead be the screen's White Disc or Floating Action — not a coloured tile.

### Editorial

**Feature Card**
- Full content width, 204pt tall, r10. A wide plate fills it; over it a left-to-right scrim (black 55% → 28% at 55% → 0 at 90%). Bottom-left, 18pt in: kicker 11pt 600 caps tracking 1.5 at white 72% ("THE LONG READ · 9 MIN"), 8pt, Feature Title 27pt 600 Blush on two lines.
- Holds: one promoted story, collection or event per screen; no label strip or ingot on it. Never stacked or in a carousel of equals. May drop to 168pt on short screens.

**Reading Block**
- Kicker 11pt 600 caps tracking 1.6 in Blush; 10pt; Lead 22pt 600 — first sentence Ink, the rest `#8E898B`; 14pt; Body 16pt 400 `#B5B0B2` at 1.7 line height. No drop caps, quote bars or boxes.
- Holds: a description, a note from the maker, show notes, a review. It follows a Hairline, 22pt below it.

**Item Header** — Item Title 25pt 600 Ink over Sub 15pt 500 (Grey, or white 60% on dye), 2pt apart; trailing a 46pt ingot or a bare 21pt glyph (heart, bookmark).

### Inputs (derived)
- **Field / Search**: 48pt tall, r12, `#282828`, 14pt padding, 16pt 400 Ink, placeholder Dim, optional leading 18pt Grey glyph. Focus: 1pt white 30% edge — no coloured ring.

## 5. Layout Principles

### Spacing System
- Base unit 2pt; common steps: 6, 8, 10, 14, 18, 20, 22, 24, 28.
- Page margin: 20pt on browsing screens, 24pt on focus screens.
- Vertical rhythm of a browsing screen: title row → 14 → chips → 22 → feature card or hero block → 28 → section head → 14 → wall or rows.
- Focus screen: top bar → 12 → featured plate (content width minus about 40pt, centred, at most 312pt) → 24 → spec pills → 20 → item header → 22 → white disc + progress → 26 → hairline → 22 → reading block.

### Density
Screens are full. Content runs to the bottom and under the tab-bar fade; there is never an empty lower third. If a screen comes up short, add the next real section (a wall, a shelf, ranked rows) — not padding or decorative filler.

### Assembling a Typical Home
For a utility or tracking product (summary + small chart + shortcuts + recent items + tabs), top to bottom inside 20pt margins:
1. **Title Row** — Page Title, plus two glyphs or a period Small Utility Button.
2. **Hero Figure** at 64pt with its unit, then a Blush **Insight Line**.
3. **Bar Chart** — 7 bars, tallest about 64pt (the block is about 96pt with labels), current bar white.
4. **Summary Panel** — the second number (budget left, streak, goal), ingot or plate leading.
5. **Action Tiles** — 3–4 shortcuts, 22pt below the panel.
6. **Section Head** ("Recent" + grey line + "See all").
7. **List Rows** — on a home this full use the dense row (38pt plate, rows 12pt apart) so three or four show — or a **Plate Wall** when items are pictorial; the last one cut by the fade.
8. **Tab Bar**.

For a content product (media, shop, learning): Title Row → Chips → **Feature Card** → optional Resume **Summary Panel** (14pt below) → Section Head → **Shelf** or **Plate Wall** → Tab Bar. Pictures should own roughly half of the first screen: items with long titles (episodes, articles) may use List Rows, but then put a Shelf of their sources above them or keep the Feature Card large — never a first screen of thumbnails only.

Every home should show at least three plates and exactly one blush line.

### Border Radius Scale
Values are in the front matter (`rounded`). Rule of thumb: pictures stay nearly square-cornered; things you press are capsules or discs; things that hold facts are r12–14.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | none | Ground, plates in walls and rows, chips, tiles, tab bar |
| Edge | 1pt white 5–7% | Panels, unselected chips, plate rims |
| Featured | black 45–55%, blur 28–30, y 18–22 | The one large plate on a focus screen |
| Floating | black 50%, blur 24, y 10 | Floating action (derived) |
| Fade | 34pt transparent → `#161616` | Above the tab bar |

Depth is a spotlight: one object per focus screen is lifted — the featured plate — and everything else lies flat. On an opening screen, neighbouring plates may peek from both sides: rotated ±8°, dimmed with black at 30%, no shadow. No glass, blur panels, glows or gradients on controls; the only gradients are the ingot, the dyed ground, the feature-card scrim and the tab-bar fade.

**Motion** is quiet: 200–300ms ease-out; plates press to 0.97.

## 7. Do's and Don'ts

### Do
- Use `#161616` ground and `#F6F3F1` ink — warm, never `#000000` or pure-white text
- Keep chrome greyscale; let square plates bring every hue, captions underneath
- Give each screen about one blush line of type and one or two solid-white elements
- Set page titles and big figures in Medium; use the ingot sparingly, on a real grade
- Dye only focus screens, from the content, back to graphite by three-quarters of the height
- Fill the screen; let the last row dissolve under the tab-bar fade

### Don't
- Don't use blush for buttons, icons, fills, chips, tabs or chart bars
- Don't use gold on text, icons, buttons, borders or charts, or add a second metal
- Don't fill buttons with orange, blush or any hue — primary is white, secondary is `#282828`
- Don't make plates round, portrait, large-radius (≥ 12pt) or placeholder-grey, and don't overlay titles on them (the feature card is the only picture with text)
- Don't shadow or outline cards, wrap lists in panels, or draw dividers between rows
- Don't colour chart bars, add axes or use donuts; no bold caps headlines, serif or mono type

### Sample habits, not laws
The sample made these choices. Follow them by default; when the product needs otherwise, draw the alternative in this style's language:
- **Tab bar without labels, four tabs** → labels and 3–5 tabs are fine as specified under Tab Bar.
- **No tab bar on the item screen** → keep it if the item screen is a tab root.
- **No floating button, no list rows, no inputs** → use the derived components above.
- **One progress bar, one hero figure, one feature card per screen** → a calm default; a second is fine when the content really has two.
- **Ingot on roughly half the items** → could be none on a screen; never all.

## 8. Responsive Behavior

- Values come from a 440pt-wide canvas. On 390–402pt widths keep type sizes and margins; plates shrink with the column (wall cell about 171pt, featured plate about 300pt); the hero figure may drop to 84pt.
- Safe areas: the title row starts 6pt under the top inset; the tab bar's ground runs under the home indicator; a Primary Capsule sits 10pt above the bottom inset.
- Use real gradients for the dye, scrim and fade (never visible steps); without blur, build the haze from two large radial gradients.

## 9. Agent Prompt Guide

### Iteration Guide
1. Ground is `#161616`; surfaces step only to `#1E1E1E` and `#282828`. No hue in chrome.
2. Pictures are square, r6 (r10 featured), captioned underneath, and the only source of colour.
3. Blush `#F0BFB6` is type an editor wrote — about one line per screen. Never a control.
4. White solid = the one primary or current thing. Buttons are never coloured.
5. The gold two-storey ingot marks a grade on some items.
6. Titles are 34pt Medium; pairs are Ink over Grey; caps only at 11pt and below.
7. Flat, with one deep shadow under a featured plate; only focus screens dye the ground.
8. Screens are full; the tab bar is flat with a tile behind the active glyph and a fade above. Anything the sample doesn't show is built from the same parts: `#282828` tiles and capsules, white discs, 3–4pt bars, square plates.
