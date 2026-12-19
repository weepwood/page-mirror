---
version: alpha
name: Cranberry Seal
description: "A light iOS style built like a book in its jacket: a cranberry band across the top, a white sheet with 32pt shoulders rising out of it, and a round white-ringed seal sitting on the seam. A slab serif speaks in lowercase on r6 rectangular chips and tiles; a plain grotesk does the reading. Teal is the one action colour. Pictures are flat cards with a hard offset edge, never a blurred shadow."
colors:
  jacket: "#A31C47"
  jacket-low: "#8C173E"
  seal-disc: "#621934"
  action: "#2FC4B8"
  on-action: "#083F3A"
  action-ink: "#0B5750"
  action-tint: "#CFF5EF"
  section: "#5B7E9F"
  ornament: "#F5B82E"
  light:
    sheet: "#FFFFFF"
    chip: "#EEF1F2"
    hairline: "#DCE2E6"
    ink: "#1B1B1D"
    body: "#3A3A3E"
    meta: "#8C8C90"
    glyph: "#3B3B40"
    hard-edge: "#1A1012"
    panel: "#EFE9DF"
  dark:
    jacket: "#621934"
    sheet: "#1C1416"
    chip: "#2A2024"
    hairline: "#3A2D32"
    ink: "#F4EEF0"
    body: "#C9BFC3"
    meta: "#8F8489"
    panel: "#241C1A"
rounded:
  picture: 3px
  bar: 3px
  chip: 6px
  button: 8px
  shoulder: 32px
  full: 9999px
spacing:
  page: 26px
  jacket-band: 112px
  sheet-top-pad: 28px
  chip-gap: 10px
  section-gap: 28px
  shelf-gap: 18px
---

# Design System: Cranberry Seal (iOS)

All dimensions are iOS points (the front matter writes `px`; 1px = 1pt), measured on a 393–440pt-wide iPhone. Type sizes, weights and colours are in the Hierarchy table of section 3. This file describes a *style*. The reference screens happened to show a catalogue, a seasonal summary and one item's page; their subject, words and numbers are examples only. Carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Cranberry Seal is a book in its dust jacket. Every ordinary screen is built from the same three pieces. First the **jacket**: a flat cranberry (`#A31C47`) ground that shows only as a 112pt band across the top, behind the status bar. Second the **sheet**: a pure white panel with 32pt top corners that rises out of the jacket and runs to the bottom of the screen; all content lives on it. Third the **seal**: a round, white-ringed badge that sits right on the seam where sheet meets jacket, casting the only soft shadow on the screen. Jacket, sheet, seal — if a screen has these three it already belongs to this style.

On the sheet the mood is a friendly public shelf rather than a dashboard, and the warmth comes from the type. A **slab serif** (Rockwell) speaks for the shelf — slate-blue section heads, lowercase words on chips and tiles, bold figures — while a plain system grotesk does the reading: titles, body, metadata. Controls are small **r6 rectangles** in pale grey (`#EEF1F2`), never capsules; sections are just a slab head sitting on a hairline, never a card.

Colour is rationed by role. **Cranberry** is the jacket and "the one that matters" (active tab, peak bar). **Teal** (`#2FC4B8`) is everything you can act on and the default colour of data. **Slate blue** (`#5B7E9F`) is section heads and nothing else. Everything else on the sheet is white, grey and near-black ink — except **pictures**, which bring all the colour they like. Pictures are flat poster-like cards with a **hard offset edge**: a near-black copy of the card shifted 3pt down-right, like the thickness of a printed thing. No blur under pictures, ever. Because the chrome is so quiet, a screen without a few of these coloured cards looks unfinished — anything with an identity (an item, a routine, a course, an account) gets one, even at thumbnail size.

Two special screens extend the system: the **opener** (the jacket alone, full-bleed, with a big seal, one slab line and one button) and the **dyed item page** (the sheet takes a colour from the item's picture; round keys straddle the seam onto a cream panel).

**Key Characteristics:**
- Cranberry jacket band (112pt) + white sheet with 32pt shoulders + a round seal on the seam — on every ordinary screen
- The seal: a white ring around a deep-wine disc (`#621934`) with a flat teal figure; it reappears as the centre of the tab bar and as earned badges
- Sections = slate slab head on a 1pt hairline (`#DCE2E6`); the white sheet has no cards, no borders, no gradients; soft shadows only under round things
- Pictures are flat r3 cards with a hard 3pt near-black offset edge; the primary button uses the same hard edge

## 2. Color Palette & Roles

### Brand roles
- **Cranberry** (`#A31C47`): the jacket; the active tab glyph; the single bar, segment or day that matters. On an opener it deepens to `#8C173E` at the foot. Never a button, never a chip, never heading text.
- **Wine** (`#621934`): the seal's disc and the hard edge under anything that sits *on the jacket*. Dark-mode jacket.
- **Teal** (`#2FC4B8`): every action and the default data colour — primary button, filled check, bars, flags, the seal's figure. Text on teal is deep teal `#083F3A` (or dark wine `#3E0E20` on the opener button), never white.
- **Mint** (`#CFF5EF`) with **Teal Ink** (`#0B5750`): the quiet teal — the selected chip, the one highlighted stat tile, tinted icon squares.
- **Slate Blue** (`#5B7E9F`): section heads; a third data series; the close-button glyph (on `#DEE8F2`). Not for body text, links or buttons.
- **Amber** (`#F5B82E`): a tiny ornament only (a dot beside one section head, a badge figure).

### Sheet & surfaces (light)
- **Sheet** (`#FFFFFF`): the content surface. Flat.
- **Chip Grey** (`#EEF1F2`): chips, stat tiles, inputs, unchecked boxes.
- **Hairline** (`#DCE2E6`): 1pt rules under section heads, between rows, top of the tab bar, chart baseline.
- **Hard Edge** (`#1A1012`): the offset edge behind pictures on white.
- **Cream Panel** (`#EFE9DF`): lower half of a dyed item page; its hairline is `#DDD4C4`, secondary text `#857C6C`, faint labels `#A89F8F`.

### Text
- **Ink** (`#1B1B1D`): titles, figures, row titles, link lines.
- **Body** (`#3A3A3E`): sentences; chip labels use `#2C2C30`; tab glyphs `#3B3B40`.
- **Meta** (`#8C8C90`): eyebrows, counts, axis labels, captions. Tile labels sit a step darker, `#5A5F66`.
- **White**: all text and glyphs on the jacket or on a dyed sheet (sub-lines at 82%).

### Badge discs and picture grounds (content colour)
Seals re-coloured as badges use deep, flat discs: wine `#621934` (teal figure), navy `#34506F` (amber figure, `#7FA3C4` second tone), forest `#27503F` (aqua `#8FE3D6` figure); locked = disc `#E4E8EB`, figure `#BAC3CA`.

Pictures are the only place free colour lives. When you draw them in code, use a flat ground, a contrasting top band and one title ink, and give neighbouring cards different grounds:

| Ground | Band | Title ink |
|--------|------|-----------|
| Parchment `#F4E7CF` | `#D9412E` | `#B5281B` |
| Deep teal `#1F4E5A` | `#F08A24` | `#F8DDAE` |
| Royal `#2B4C8C` | `#F9CE2E` | `#FBD23C` |
| Blush `#F6C6CF` | `#3F8F45` | `#2B6436` |
| Forest `#27503F` | `#EE7F2C` | `#F7E6C4` |
| Coral `#F58E6B` | `#2F8548` | `#1C4426` |

## 3. Typography Rules

### Font Family
- **Slab (shelf voice)**: `Rockwell` Regular and Bold. Fallbacks: `Roboto Slab`, `Rokkitt`, then `serif`. In React Native: `fontFamily: 'Rockwell'` on iOS, a bundled slab or `serif` elsewhere.
- **Grotesk (reading voice)**: `SF Pro` (the system font), weights 400 / 500 / 600 / 700.
- **Chinese**: Rockwell and SF Pro have no Chinese glyphs — set Chinese in `PingFang SC`. Slab-Bold roles become PingFang SC Semibold, slab-Regular roles PingFang SC Regular, keeping the same size and colour; drop the −0.4 tracking on Chinese titles. Latin words and digits inside Chinese text keep the slab or SF Pro.

### Hierarchy

| Role | Font | Size | Weight | Colour | Notes |
|------|------|------|--------|--------|-------|
| Opener line | Slab | 64pt | 400 | White | Two or three words ending in a full stop; opener only |
| Seal figure | Slab | 35pt | 700 | Ink | The number inside a 96pt seam seal |
| Stat figure | Slab | 31pt | 700 | Ink / Teal Ink | In stat tiles |
| Screen title | Grotesk | 28pt | 700, −0.4 | Ink | One or two lines, line height 1.18 |
| Section head | Slab | 21pt | 400 | Slate Blue | Sentence case, sits on a hairline |
| Button label | Slab | 19pt | 700 | `#083F3A` | Lowercase |
| Spec value | Slab | 19pt | 700 | Ink | Three-up facts, row trailing values |
| Eyebrow | Grotesk | 17pt | 400 | Meta | One line above the title |
| Body | Grotesk | 16pt | 400 | Body | One or two sentences, not paragraphs |
| Link line | Grotesk | 16pt | 600 | Ink | Followed by a 13pt chevron |
| Row title | Grotesk | 16pt | 600 | Ink | List rows |
| Chip label | Slab | 16pt | 400 | `#2C2C30` | Lowercase |
| Tile / band label | Slab | 15pt | 400 | `#5A5F66` | Lowercase |
| Axis label | Slab | 13pt | 400 | Meta | Chart ticks; 700 inside a pennant |
| Meta | Grotesk | 13pt | 400 | Meta | Counts, captions; 500 Ink for badge names |
| Seal caption | Grotesk | 12pt | 500, +3 | Body | Caps, at most four letters, inside the seam seal |
| Spaced caps | Grotesk | 11pt | 500, +1.6 | `#A89F8F` | One per screen at most |

### Principles
- **Slab for the shelf, grotesk for reading.** Anything that names a thing on the shelf — a section, a filter, a unit, a figure, a button — is slab. Anything you read as a sentence or a title is grotesk. Never set the 28pt title or body copy in slab; never set a chip in grotesk.
- **Lowercase slab labels.** Chips, tile labels, band labels and buttons are all lowercase ("this week", "start", "done"). Section heads and titles are sentence case. Capitals appear only in the two tiny spaced-caps labels.
- **Figures are slab Bold; units are slab Regular.** A number and its lowercase word stack (31 over 15) or pair on a baseline (19 Bold + 13 Regular).
- **Colour never makes text important.** Titles are Ink. The only coloured text is the slate section head and Teal Ink inside a mint surface.

## 4. Component Stylings

Each entry says what it looks like, what it is good for, and what not to put in it.

### The frame

**Jacket + Sheet**
- Jacket: `#A31C47` fills the screen; only the top 112pt shows (status bar + a 50pt strip). Status-bar content is white.
- Sheet: white, top corners 32pt, from y = 112 to the bottom edge, full width. No border, no shadow.
- Content: 26pt side padding; the first line starts 28pt below the sheet's top edge.
- The 50pt strip of jacket may carry white navigation at the left, on the 26pt margin, vertically centred in the strip (back chevron 17pt semibold + 17pt label, or one or two 20pt glyphs); on a top-level tab leave it empty. The right belongs to the seal.

**Seam Seal**
- A 96pt white circle centred 6pt below the seam, its right edge on the 26pt page margin; shadow `rgba(0,0,0,0.20)` blur 10, y 5.
- It is the seal turned inside out: plain white, no disc. Inside: a 12pt tracked-caps caption (`#3A3A3E`, at most four letters) above a 35pt slab Bold figure, both shifted 5pt left of centre; a small teal pennant (11 × 23pt, notched at the bottom) hangs just right of the caption, its top level with the caption's top, like a bookmark.
- Holds: the one identifier or count of this context — a streak, a level, a day number, a locker or seat number, initials. Caption = one short word; figure = up to three characters.
- Not for: sentences, buttons, photos. If a screen has no meaningful figure, put the app's seal figure (see Seal) inside instead of leaving it empty.
- Title block: eyebrow (17 grey) → 4pt → title (28 Bold) → 20pt → first component. The eyebrow runs beside the seal — keep it under two thirds of the width.

**Tab Bar**
- White, 1pt hairline on top, 56pt slot row + bottom safe area (90pt total on a notched phone); 12pt side padding; five equal slots.
- Glyphs 23pt, light stroke (1.5), `#3B3B40`, no labels. Active tab: cranberry, the glyph filled (or stroke 2.2 if filling destroys it).
- Centre slot: a 54pt Seal (4pt ring) raised 13pt above the row, shadow `rgba(0,0,0,0.18)` blur 6, y 3. It is the app's home mark or its primary action (add, scan, log).
- Products with 3 or 4 destinations: keep the seal in the middle with one or two glyphs each side. If the product insists on labels, add 10pt grotesk 500 under each glyph in the glyph's colour and nothing else.

### Seals

**Seal**
- White circle; inside it, inset by the ring width, a flat disc (`#621934` by default) holding one flat figure in teal, optionally with a second tone (cranberry).
- Sizes: 156pt / 9pt ring (opener), 74pt / 5pt ring (badges), 54pt / 4pt ring (tab bar, launchers), 40pt / 3pt ring (list rows).
- Figure: simple, filled, geometric, about half the disc's width. With stroke-only icon sets use one icon, stroke 2.5, in teal.
- The ring is not optional. On white the ring is defined by a soft shadow `rgba(0,0,0,0.16)` blur 6, y 3.
- Seals are for the app's own mark, achievements and people. Items and categories are Picture Cards, not seals.

**Badge Row**
- Up to four 74pt seals in equal columns, each with a 13pt grotesk 500 Ink name 10pt below. Each badge has its own disc colour (see palette). Locked: pale disc, pale figure, grey name, shadow at 8%.
- Holds: achievements, collections, people or categories that deserve a face, shortcut launchers (use 54pt). Not for more than five in a row — wrap to a second row.

### Chips and tiles

**Chip**
- 38pt tall, r6, fill `#EEF1F2`, 13pt horizontal padding; lowercase slab 16 label, then 8pt, then either a tiny sort/disclosure glyph (9pt, `#9AA3AA`) or a 12pt grey count.
- **Lead chip**: 44 × 38pt, r6, mint fill, one 17pt Teal Ink glyph (filter, calendar, sort). It starts the chip row.
- **Selected chip**: mint fill, Teal Ink label. One selection per row. An action chip may carry a 15pt leading glyph and no trailing element.
- Chips wrap onto a second row with 10pt gaps; they are left-aligned and keep their natural width.
- Holds: filters, sort keys, periods ("week", "month"), tags. Not for primary actions and never capsule-shaped.

**Stat Tile**
- 82pt tall, r6, fill `#EEF1F2`, 14pt horizontal padding, content left-aligned and vertically centred: slab Bold 31 figure in Ink, 3pt, lowercase slab 15 label in `#5A5F66`.
- Three across with 10pt gaps. **One** tile per row may be mint with figure and label in Teal Ink — the rate, the result, the good news.
- Holds: two to four headline numbers with a one-word unit. Not for sentences, icons or sparklines. Two tiles or a 2 × 2 grid are fine.

### Sections and text

**Section Head**
- Slab 21 in Slate Blue, 9pt, then a 1pt hairline across the content width. Optional trailing 13pt grey note on the head's baseline at the right ("3 of 4", "8 weeks").
- 28–30pt above the head; 13–16pt from hairline to the section's content (0 when the content is List Rows).
- Options: a small amber ornament 9pt after the title — an 11pt dot inside a 20pt dashed ring, a little sun; one per screen, usually none; a 28pt round close button (`#DEE8F2`, slate ×, 11pt bold) at the right, vertically centred on the hairline, with the hairline stopping 12pt short of it — only when the section can be dismissed.
- This is the *only* grouping device on the sheet. Do not wrap sections in cards.

**Link Line**
- Grotesk 16 Semibold Ink + 13pt chevron-right, 6pt gap. Sits 11pt under a body sentence. "See all 48".

### Pictures

**Picture Card**
- Portrait, 1 : 1.46. A flat-colour face over an identical rectangle in Hard Edge colour offset down-right. A faint diagonal sheen (white 10% top-left → black 8% bottom-right) is allowed on the face; no other gradient.
- Drawn in code, a face has: a top band 7% of the height in a contrasting colour with a small punched dot at its centre; a title (each card may use its own display face — slab Bold, heavy caps grotesk, an italic serif; on small cards this is the only text); and one flat illustration or oversized glyph filling the middle.
- Sizes: **thumb** — 34 × 50pt in list rows, r3, 2pt edge `#1A1012`, a 4pt band (no dot) + one 18pt glyph in the title ink, no text; **shelf** — three across, 18pt column gap, 20pt row gap, r3, 3pt edge `#1A1012`; **stream** — 104pt wide on the jacket, r8, 4pt edge `#621934`; **hero** — about 55–60% of the screen width, r4, 8pt near-black edge.
- Holds: anything with an identity — items, lessons, plans, recipes, routines, habits, accounts, categories. If the product has no imagery, give each item its own ground from the picture palette, a title and one glyph. Every content screen should show at least a few: a shelf, a short horizontal row, or thumbs leading the list rows.
- Not for: stats, forms, text paragraphs. Never give it a blurred shadow or a white card behind it.

### Buttons and actions

**Hard-Edge Button (primary)**
- 50pt tall, r8, teal fill, lowercase slab Bold 19 label in `#083F3A`; behind it the same rectangle offset 4pt right and 4pt down — `#621934` on the jacket, `#1A1012` on the sheet.
- 196pt wide when centred alone, or full content width at the bottom of a form. One per screen.

**Quiet Button**: 50pt, r8, Chip Grey fill, slab Bold 17 Ink label, no edge. **Text action**: the Link Line.

**Round Key** (on dyed pages and other coloured grounds)
- A circle filled with a lighter step of the ground it sits on, a 2pt still-lighter inner ring, a white semibold glyph at 36% of the diameter, shadow `rgba(0,0,0,0.20)` blur 8, y 4. 64pt, or 98pt for the main one.

**Floating action**: the raised seal in the tab bar is this style's floating button. Without a tab bar, float a 56pt Seal (wine disc, teal plus) 26pt from the right edge and 26pt above the safe area.

**Check Key** (done / not done)
- A 32pt r6 square at the trailing edge of a row. Not done: Chip Grey, empty. Done: teal fill with a `#083F3A` check (stroke 2.5, 16pt). The row's title stays Ink — no strike-through, no dimming.

### Data

**Label Band**
- A 36pt strip, r6 on the outer ends, cut into segments with 3pt gaps. Segment widths follow each part's share of the total. Inside each segment the solid colour fills to that part's own progress and the remainder is the same colour at 28%; a lowercase slab 15 word sits 12pt from the segment's left (white on cranberry or slate, `#083F3A` on teal).
- Series order: cranberry, teal, slate (a fourth: amber with Ink word). Inner corners are square; no segment narrower than 64pt. If a segment's solid part is shorter than its word, set the word in Ink. 8pt under each segment, a 13pt grey note ("12 of 14") aligned with the word.
- A single-segment band is this style's **progress bar** ("day 12 of 30" → one teal segment, word inside, note below).
- Holds: a split of a whole, progress toward a target, budget vs spent. Not for more than four segments.

**Bar Chart**
- 5–9 bars, each 30pt wide, r3, teal, centred in equal columns across the content width, bottom-aligned in a 136pt area (tallest bar 106pt) on a 1pt hairline; slab 13 grey tick labels 8pt below. With 10–31 bars, bars fill their columns minus a 3–4pt gap and every fifth or seventh is labelled. Compact variant: 96pt area, tallest bar 68pt.
- The peak (or today) is cranberry and flies a **pennant**: a 30 × 19pt teal flag with a notch cut into its right end, slab Bold 13 value in `#083F3A`, 7pt above the bar.
- No grid lines, no y-axis, no gradient fills. One cranberry bar per chart.

**Day Grid** (calendars, streaks)
- Seven columns, 6pt gaps, cells r3 and 30–36pt tall with a slab 13 day number. Done: teal with `#083F3A` number. Not done: Chip Grey with grey number. Today or the one day that matters: cranberry with white Bold number. A row of slab 13 grey weekday initials above.

**Spec Row**: three equal columns split by 1 × 34pt hairlines; slab Bold 19 value over a 13pt grey label, centred. Three short facts about one item.

**Ruler**: a 52pt-high row of 1.5pt ticks, one per unit, every seventh twice as tall (30 vs 15pt); passed ticks tinted, future ticks pale; a 3pt dark marker with a 10pt round head marks now; 12pt labels beneath. A timeline with a "you are here" — a schedule, a course, a countdown.

### Lists and forms

**List Row**
- 68pt tall on the white sheet, no background (a thumb must keep 8pt of white above and below — neighbouring thumbs never touch); 1pt hairline between rows starting at the text edge.
- Leading: a thumb Picture Card (the default — each row its own ground), or a 40pt Seal for a person or achievement; none for settings. 14pt gap.
- Row title grotesk 16 Semibold Ink; one 13pt grey line under it.
- Trailing: a slab Bold 19 value (with an optional lowercase slab 13 unit), a Check Key, or a 13pt grey chevron — one of these.
- The first row starts right under the Section Head's hairline. Holds: recents, tasks, transactions, settings. Three to six rows under a Section Head; link to the rest with a Link Line.

**Input**: 46pt, r6, Chip Grey, grotesk 16; slab 15 label above; focus = 2pt teal border. **Segmented choice**: a row of Chips with one Selected. **Overlay sheet**: another white sheet with 32pt shoulders over a `rgba(26,16,18,0.45)` dim. **Empty state**: a 96pt locked Seal, a slab 21 slate line, one grey sentence.

### Special screens

**Opener** (launch, onboarding, sign-in, paywall headline)
- Full-bleed jacket, `#A31C47` → `#8C173E` top to bottom; no sheet. Behind the centre, two **streams** of 104pt picture cards, tilted 15° clockwise, run off the top and bottom edges (16pt gaps, alternate rows shifted half a card). A 120pt wine scrim at the top keeps the clock legible.
- Centre stack: 156pt Seal → 18pt → opener line → 6pt → 17pt white sub-line → 28pt → Hard-Edge Button.
- Without pictures, leave the jacket plain. Not for screens that show data.

**Dyed Item Page** (one item, opened)
- Top ~64% of the screen is filled with a colour taken from the item's picture, muted (e.g. a forest-green cover → `#4E7A5E`), with two large soft blooms — the picture's accent at 30%, a darker tone at 55%. The lower part is Cream Panel. No jacket.
- On the dye, all in white: a 44pt nav row (back chevron + label left; up to four 20pt regular glyphs right, 26pt apart); then a 2pt progress line (white over white 30%) with three 14pt Semibold figures beneath it — left, centre, right; then the hero Picture Card, centred.
- Three Round Keys sit centred on the seam, 112pt apart: 64 / 98 / 64pt, the main action in the middle, filled from the dye (`#5A8A6B` with a `#79A789` ring on that green).
- On the cream: a stepper line (previous ◂ on the left and next ▸ on the right in 15pt `#857C6C`, current in the middle 19pt Medium Ink), a spaced-caps label, the Ruler, then a Spec Row above a `#DDD4C4` hairline.

## 5. Layout Principles

### Spacing System
- Page margin 26pt. Title block → first component 20pt. Section to section 28–30pt. Between two components inside one section 16–18pt. Chips and tiles 10pt apart. Shelf cards 18 / 20pt.
- Everything on the sheet is left-aligned to the 26pt margin. Centred layouts belong to the opener, badge names, spec rows and round keys.

### Border Radius Scale
3pt picture cards, chart bars, day cells · 4pt hero picture · 6pt chips, tiles, bands, inputs, check keys · 8pt buttons, stream cards · 32pt sheet shoulders only · circles for seals, round keys and the close button — nothing else is round, and nothing is a capsule.

### Assembling a typical home screen
For a product home with summary numbers, a small chart, quick actions, a recent list and tabs, top to bottom:
1. **Jacket band**, 112pt; nothing in it but the status bar.
2. **Sheet + Seam Seal**; the seal holds the headline count (streak, level, day).
3. **Title block**: grey greeting or date, then the 28pt title.
4. **Stat Tiles**: three across, the best one mint.
5. **Section Head** with a trailing note, then one small data piece: a Label Band, or a Bar Chart shortened to a 96pt area.
6. **Quick actions**: a Chip row starting with the mint Lead chip — or, for one dominant action, a single Hard-Edge Button. For three or four equal shortcuts use 54pt seals with names.
7. **Section Head** ("Recent", "Today") then three to five List Rows, each led by its own thumb Picture Card, and a Link Line. When the items are few and have strong identities, a shelf of Picture Cards can replace the rows.
8. **Tab Bar** with the raised seal; content scrolls beneath it, so end with 100pt of bottom padding.

A catalogue home swaps steps 4–7 for: Chip rows → Section Head → one sentence + Link Line → a shelf of Picture Cards. A summary page stacks Stat Tiles → Label Band → Bar Chart → Badge Row, each under its own Section Head; it runs longer than one screen, so put the two that matter most first. If the content is taller than the screen, let it scroll; never shrink type or squeeze the 28pt section gaps to fit. Above the fold, keep in this order of priority: title block, tiles, the pictures or list, one data piece.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow, no border | The sheet, chips, tiles, bands, rows |
| Hard edge | Same shape in `#1A1012` (on white) or `#621934` (on jacket), offset 3–8pt down-right, zero blur | Picture cards, the primary button |
| Round float | `rgba(0,0,0,0.16–0.20)` blur 6–10, y 3–5 | Seals, round keys |
| Overlay | `rgba(26,16,18,0.45)` dim | Behind overlay sheets |

Rectangles get hard edges, circles get soft shadows; the two never trade. The sheet itself casts nothing on the jacket.

## 7. Do's and Don'ts

These define the style. Hold them on every screen.

### Do
- Build every ordinary screen as jacket band + white sheet with 32pt shoulders, and put one round seal on the seam
- Keep the three roles apart: cranberry = jacket + the one emphasis; teal = action and data; slate blue = section heads
- Set chips, tile labels, band words and buttons in lowercase slab; set titles and sentences in the grotesk
- Use r6 rectangles for controls and tiles, r8 for buttons, circles only for seals and keys
- Give pictures and the primary button a hard, unblurred offset edge
- Group with a slab head on a hairline; leave the sheet flat and white
- Draw the seal with its white ring every time; put dark teal text on teal, white on cranberry
- Let pictures carry the colour: every content screen shows some hard-edge cards, each on its own ground

### Don't
- Don't fill buttons, chips or tiles with cranberry, and don't colour headings teal or cranberry
- Don't use capsule/pill shapes for chips, tabs, buttons or progress
- Don't put blurred drop shadows under pictures, tiles or cards, or wrap sections in bordered or shadowed cards
- Don't put gradients on the white sheet (the jacket of an opener and the blooms of a dyed page are the only gradients)
- Don't write chip, tile or button labels in capitals or title case
- Don't mint more than one stat tile, or colour more than one bar cranberry
- Don't add a second accent family for UI — free colour belongs to pictures and badge discs only
- Don't tint the page background: the sheet is `#FFFFFF`, not cream (cream is the lower panel of an item page only)

### Reference habits — follow by default, adapt when the product needs to
The reference screens made some choices that are theirs, not laws. Prefer them, but when the product needs otherwise, draw the missing piece in this style's language rather than leaving it out:
- *The tab bar has no labels.* If labels are required, add 10pt ones under the glyphs.
- *The item page has no tab bar and one thin progress line.* A top-level dyed page may keep the tab bar; further progress goes in a Label Band on the cream panel.
- *Stat tiles come in threes; pictures three across.* Two tiles, a 2 × 2 grid, or two larger pictures across (with a 13pt caption under each) are all fine.
- *No list rows, checkboxes, inputs or floating button appear in the reference.* Use List Row, Check Key, Input and the tab-bar seal as specified above.
- *The sheet shows no filled button.* A Hard-Edge Button may sit on the sheet when the screen has one clear action.
- *The seam seal shows a word and a number.* It may show the app's figure or initials instead.
- *Screens there are sparse.* A denser product may add sections; keep the 28pt rhythm and let it scroll.

## 8. Responsive Behavior

- All values in this file work unchanged from 393 to 440pt wide; only shelf cards (≈ 100–112pt) and the hero picture (≈ 215–236pt) follow the width. At 375pt: page margin 22pt, stat figure 28pt, opener line 54pt.

## 9. Agent Prompt Guide

### Iteration Guide
1. Jacket band, white sheet with 32pt shoulders, seal on the seam — check these three first
2. Cranberry is never a control; teal is every control; slate is only section heads
3. Chips and tiles are r6 pale-grey rectangles with lowercase slab words; one mint at a time
4. Sections are a slab head on a hairline — if you see a card with a shadow or border, remove it
5. Rectangles get a hard offset edge (pictures, primary button); circles get a soft shadow (seals, keys)
6. Titles and sentences in the grotesk; shelf labels and figures in the slab; Chinese in PingFang SC
7. Is there colour on the sheet besides teal? If not, the picture cards are missing
8. Missing a component? Compose it from chips, tiles, bands, rows and seals as specified — don't import a generic one
