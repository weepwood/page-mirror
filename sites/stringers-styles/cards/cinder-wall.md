---
version: alpha
name: Cinder Wall
description: "A dark-led iOS style: near-black cinder page, grey chrome, square flat-colour posters that carry every other hue, a heavy compressed all-caps shout with exactly one line in ember orange, at most one filled ember control per screen. Flat throughout."
colors:
  ember: "#F55B23"
  ember-hi: "#FB8D2E"
  on-ember: "#1A0B03"
  bar-rest: "#3A3B41"
  dark:
    page: "#0B0C0E"
    panel: "#17181B"
    raised: "#232428"
    hairline: "rgba(255,255,255,0.08)"
    text: "#F5F3EF"
    text-2: "#A6A6A2"
    text-3: "#767672"
  light:
    page: "#FFFFFF"
    panel: "#F2F2F4"
    raised: "#E6E6EA"
    hairline: "#E6E6EA"
    text: "#111214"
    text-2: "#5E5F63"
    text-3: "#8E8F94"
rounded:
  bar: 5px
  poster-sm: 8px
  poster: 10px
  field: 12px
  dock: 14px
  panel: 16px
  full: 9999px
spacing:
  side: 20px
  side-stage: 34px
  section-gap: 24px
  tile-gap: 10px
  row-gap: 14px
---

# Design System: Cinder Wall (iOS)

All dimensions are iOS points (1px = 1pt), measured on a 440pt-wide phone; section 8 has notes for 393pt. This file describes a *style*, not a subject: carry the treatment to whatever the product is — tasks, money, workouts, recipes, courses.

## 1. Visual Theme & Atmosphere

Cinder Wall is a wall of loud square posters seen at night. The page is a near-black cinder (`#0B0C0E`) and the interface chrome on it is entirely grey: two lifted greys for panels and round buttons (`#17181B`, `#232428`), three greys of text (`#F5F3EF`, `#A6A6A2`, `#767672`), a white-8% hairline. Colour arrives from exactly two sources, and keeping them apart is the whole style.

The first source is **content**: every item — a collection, a project, a category, a room — is represented by a **square poster**, a flat block of saturated colour with a simple hard-edged geometric motif and its name in heavy compressed capitals. Posters are bright, varied and many; they are the picture, so the frame around them stays grey.

The second source is **one ember orange** (`#F55B23`, lighter top `#FB8D2E`), spent on very few things per screen: one line of the big headline, one filled control, and thin "this is live" signals — a progress line, the active tab, the tallest bar of a chart. Text on ember is near-black (`#1A0B03`), never white.

The voice is the **shout**: two or three lines of heavy, compressed, all-caps grotesk at 88–112pt, stacked so tightly the lines nearly touch, white except for exactly one line in ember ("38.6 KM / ON FOOT", "12 DONE / 3 TO GO"). Everything else is the plain system grotesk at ordinary sizes. Surfaces are flat — no card shadows, borders, glass or glow — and screens are filled down to the dock, dense rather than airy.

**Key Characteristics:**
- Near-black cinder page `#0B0C0E`; chrome is a grey ladder (`#17181B` panels, `#232428` raised) with no hue
- Square posters (r8–r12): flat colour field + geometric motif + compressed caps lettering — the only multi-colour objects on screen
- One ember orange `#F55B23` (gradient `#FB8D2E` → `#F55B23`, top to bottom) — the only accent and the only gradient in the chrome
- The shout: heavy compressed caps, 2–3 tight lines, exactly one line ember, at most once per screen
- Flat: the single shadow in the system sits under the big poster of a detail "stage"
- Detail screens swap the cinder for a deep tint lifted from the item's poster

## 2. Color Palette & Roles

### Accent (one, rationed)
- **Ember** (`#F55B23`): active tab icon and label, progress fills, and the flat fallback wherever a gradient is unavailable.
- **Ember gradient** (`#FB8D2E` top → `#F55B23` bottom): primary capsule, round action disc, a chart's peak bar, the shout's ember line. The only gradient in chrome. `#FB8D2E` alone: the peak bar's value label and the slider knob.
- **On-Ember Ink** (`#1A0B03`): every label and icon on ember.

Ember budget per screen, a ceiling not a quota: **one shout line + at most one filled ember control + thin signals** (progress lines, active tab, one peak bar). A screen with no filled ember control is fine. Section heads, row icons, tags, links and list text are never ember.

### Canvas & Surfaces (Dark — the default)
- **Cinder Page** (`#0B0C0E`): every screen background, the tab bar, behind the status bar.
- **Panel** (`#17181B`): stat tiles, chart panel, search/input fields, round header buttons, grouped lists.
- **Raised** (`#232428`): the docked bar, round buttons inside rows, selected/pressed states.
- **Bar Rest** (`#3A3B41`): non-peak chart bars, unchecked rings, toggle tracks.
- **Hairline** (white 8%): the tab bar's top edge, dividers between ranked rows. Chart gridlines are white 6%, the baseline white 14%.
- **Stage wash** (white 6% / 8%): panels and round buttons that sit on a tinted detail stage instead of on cinder.

### Text
- **Text** (`#F5F3EF`): titles, figures, primary icons — a warm off-white, not pure white.
- **Text 2** (`#A6A6A2`): secondary lines, kickers, quiet actions.
- **Text 3** (`#767672`): metadata, units, placeholders, inactive tabs, "More".
- On a tinted stage use Text at 62% for secondary lines and 74% for quiet icons instead of the greys.

### Poster Palette (content colour, not UI colour)
Each poster takes one row. Give neighbouring posters different rows; alternate dark fields with light ones.

| Field | Motif colours | Lettering |
|---|---|---|
| Harbour navy `#10406A` → `#071D34` | `#F6EEDD`, `#E2483D`, `#1E6AA3` | `#FFFFFF` + `#FFD23F` |
| Terracotta `#C8532F` | `#F5E6CC`, `#7E2D19`, `#F6C453` | `#F6C453` + `#F5E6CC` |
| Night plum `#1C1238` | `#FF4F9A`, `#FFC93C`, `#3CD6C4`, `#FF7A59` | `#FF4F9A` + `#FFC93C` |
| Sky `#A9D4EE` | `#1C2A52`, `#D8483A`, `#F7ECDD`, `#FFD86B` | `#1C2A52` |
| Teal `#0F7067` | `#F3E9D2`, `#094841`, `#8FE0CF` | `#F3E9D2` |
| Mustard `#EBB02E` | `#16130D` | `#16130D` |
| Forest `#1F4C37` | `#BFDD5C`, `#E3EDB6`, `#5FB05C` | `#BFDD5C` + `#EAF0C8` |
| Cream `#F0E5CF` | `#D5372B`, `#1B1714`, `#FFD25E` | `#1B1714` + `#D5372B` |
| Rose `#F4BCC7` | `#6E1423`, `#FFE08A` | `#6E1423` |
| Cobalt `#2549D6` | `#F6ECD9`, `#FFD25E`, `#13277F` | `#F6ECD9` + `#FFD25E` |
| Midnight `#121215` | `#F4F1EA`, `#E5383B` | `#F4F1EA` |

No poster uses the ember orange as its field. Real photographs or artwork, when the product has them, simply replace the drawn poster — cropped square, same radius.

### Semantic
- **Error** (`#F0453A`): validation text, destructive labels and an overdue meta line; text only, never a filled surface.
- No green: success and "done" are stated in Text `#F5F3EF` or shown by a grey check.

### Light appearance
Dark-led; a light variant exists as values only (page `#FFFFFF`, panel `#F2F2F4`, hairline `#E6E6EA`, text `#111214` / `#5E5F63` / `#8E8F94`; ember, posters and on-ember ink unchanged). Build dark unless asked.

## 3. Typography Rules

### Font Family
- **Display (the shout, screen titles, figures)**: a heavy compressed grotesk — SF Pro at compressed width, weight Black (shout, titles) or Heavy (figures). Caps only for words; digits and units ("9:12", "240 m", "KM") in the same face.
- **Condensed figures**: SF Pro at condensed width, Bold, for small in-chart numbers (15–19pt).
- **Everything else**: SF Pro, standard width — Regular, Medium, Semibold, Bold.
- **Chinese**: the compressed face has no CJK glyphs. Set Chinese shouts and titles in **PingFang SC Semibold** at 0.7× the Latin size, squeezed to 80% width (a "long-body" poster cut), line height 1.08; keep digits and Latin in the compressed face. All other Chinese text is PingFang SC at the weights in the table.

### Note on Font Substitutes
If the compressed system width is not reachable, load a free compressed grotesk (Anton, Bebas Neue, League Gothic, Barlow Condensed ExtraBold). If no font can be loaded at all (plain React Native / web), **squeeze the heaviest system weight horizontally to 60%** — a wide bold headline is the fastest way to lose this style:

```tsx
// k = 0.60 for shout and titles, 0.66 for figures; the box height is the line pitch (0.8 here, so caps nearly touch)
const Shout = ({ children, size, color, k = 0.6, right = false }) => (
  <View style={{ height: size * 0.8, alignSelf: 'stretch' }}>
    <Text style={[{ position: 'absolute', width: 1200, fontSize: size, lineHeight: size, fontWeight: '900',
      color, transform: [{ scaleX: k }] },
      right ? { right: 0, textAlign: 'right', transformOrigin: 'right center' }
            : { left: 0, textAlign: 'left', transformOrigin: 'left center' }]}>{children}</Text>
  </View>
);
```

Give a squeezed figure's wrapper an explicit width (≈ characters × size × 0.42) and clip the screen root (`overflow: 'hidden'`). Leave 20pt under the last squeezed line before the next block. Where gradient text is unavailable, the ember line is flat `#F55B23`.

### Hierarchy

| Role | Face | Size · weight | Notes |
|---|---|---|---|
| Shout | Compressed | 100–112 · Black | Caps; 2–3 lines; pitch 0.9; one line ember; ≤ 10 characters a line |
| Screen title | Compressed | 44 · Black | Caps; one or two words |
| Tile figure | Compressed | 40 · Heavy | Stat tiles |
| Row figure | Compressed | 26–30 · Heavy | Trailing value; unit 13pt grey after it |
| Poster lettering | Compressed | 0.20 × side · Black | Caps, pitch 0.8, poster colours |
| Detail title | SF Pro | 23 · Bold | Centred, up to two lines |
| Section head | SF Pro | 22 · Bold | Sentence case |
| Button label | SF Pro | 19 · Bold | `#1A0B03` on ember |
| Item / panel title | SF Pro | 15.5–17 · Semibold | Rows, tiles, docked bar, chart header |
| Body / field | SF Pro | 16 · Regular | Inputs, paragraphs (line height 1.4) |
| Meta | SF Pro | 13–13.5 · Regular | Second line of a row, tile labels, units |
| Kicker | SF Pro | 12–12.5 · Bold | Caps, +2.2pt tracking; 10.5pt +1.6pt inside strips |
| Tag | SF Pro | 12 · Bold | Caps, +1.2pt, in a 28pt capsule |
| Axis / tab label | SF Pro | 10.5–12 · Medium | Chart axes, tab bar |

### Principles
- **Two voices, never mixed**: compressed heavy caps for the shout, screen titles, figures and poster lettering; plain grotesk for everything read as a sentence or label. No rounded, serif, italic or mono display type.
- **Compressed is always caps, always heavy, always tight**: never lowercase, never below Heavy, never body copy; the ember line touches the white one above it.
- **Figures shout, units whisper**: "12.4" at 30pt compressed Heavy, "km" at 13pt Regular grey on the same baseline.
- **Sentence case for chrome**: section heads, buttons and row titles; caps belong to the compressed face, kickers and tags.

## 4. Component Stylings

### Buttons

**Primary Capsule**
- 58pt tall, full content width, capsule; ember gradient; label 19pt Bold `#1A0B03`; no icon needed, no shadow
- For: the one committing action of a screen (start, save, continue, add). Not for: two per screen, or a screen that already has the ember disc

**Ember Disc**
- 78pt circle, ember gradient, 30pt solid icon in `#1A0B03`
- For: the single live action on a detail stage (play/pause, start/stop a timer, mark done, record). Flanked by one or two plain 25pt Text-coloured icons per side in 44pt hit areas (3pt strokes when the icon set has no solid glyphs). One per screen

**Floating Action Disc (not in the reference screens)**
- The ember disc at 60pt, 26pt icon `#1A0B03`, bottom-trailing, 20pt from the edge and 16pt above the tab bar (or above the docked bar). Flat, no shadow — ember on cinder needs none
- It counts as the screen's filled ember control: do not also place a primary capsule

**Round Grey Button**
- Header size: 42pt circle `#17181B`, 16–17pt icon `#F5F3EF` (medium line weight). In-row size: 36pt circle `#232428`, 13pt solid icon
- For: every secondary action — notifications, share, play-this-row, add, more. Never ember, never outlined

**Text Link & Plain Icon**
- Link: 16pt Medium `#A6A6A2`, centred 16pt under the primary capsule; or "More" 15pt `#767672` at the right of a section head
- Plain icon: 19–20pt, 44pt hit area, no background — used on a tinted stage (top bar; bottom action row at Text 74%)

### Core Atoms

**Square Poster** — the identity of an item
- Square, radius 10pt (8pt at ≤ 58pt, 12pt for the big stage poster, 6pt at 42pt, 3pt in a wall), inner 1pt stroke white 6%
- Three flat layers: (1) a field from the Poster Palette; (2) one to three hard-edged shapes — a disc, a band across the bottom 25–40%, arches, steps, stripes, a ring — in the row's motif colours, no outlines, no gradients, no shading; (3) the item's name in one or two lines of compressed Black caps at 0.20 × the side, pinned top-left or bottom-left with a 7% inset, in the row's lettering colours. Shapes occupy the half the lettering does not. Below 40pt drop the lettering and keep the field plus one shape
- For: anything a user picks or returns to — collections, projects, lists, rooms, categories. Not for: nameless decoration, people (see Avatar), settings

**Avatar (not in the reference screens)**
- People are discs, things are squares. 36–44pt circle filled with a poster field colour, one or two initials in compressed Black caps (0.42 × the diameter) in that row's lettering colour. No photo ring, no ember ring. An avatar may sit in a row's leading slot or an info strip's disc slot. A stack overlaps by 10pt with a 2pt cinder gap

**Kicker**
- 12–12.5pt Bold caps, +2.2pt tracking, `#A6A6A2`. Sits above a shout or a detail title to say where you are (a month, "STEP 4 OF 9")

**Capsule Tag**
- 28pt tall, 12pt horizontal padding, 12pt Bold caps +1.2pt. On a banner or poster: that poster's dark ink as fill, its field colour as text. On cinder: `#232428` fill, `#A6A6A2` text. Tags are never ember

**Filter Chip (not in the reference screens)**
- 34pt capsule, 14pt Semibold. Rest: `#17181B`, `#A6A6A2`. Selected: `#F5F3EF` fill, `#0B0C0E` text. Horizontal row, 8pt gaps, bleeding off the right edge

**Completion Mark (not in the reference screens)**
- 26pt circle. Open: 2pt ring `#3A3B41`, empty. Done: `#232428` fill, 13pt bold check `#A6A6A2`, and the row title drops to `#767672`. Done is quiet on purpose — ember means "live", not "finished". On a stage: ring white 22%, done fill white 10%, done title Text 45%

**Progress Line**
- Capsule, 2.5pt (docked bar) or 3.5pt (stage); track white 10–16%; fill ember; on a stage the fill ends in a 13pt `#FB8D2E` knob. Time or count labels 12.5pt Medium, tabular digits, under each end
- For: one ongoing quantity per screen (playback, today's completion, a goal)

### Navigation

**Screen Header**
- Reference: no navigation bar. A row at the top of the scroll content: compressed 44pt caps screen title on the left, one 42pt round grey button on the right; or, on a summary screen, a kicker on the left and the round button on the right with the shout directly below
- When a pushed screen needs a way back: a plain 20pt chevron in a 44pt hit area at the top-left, no label, no bar background

**Tab Bar**
- Reference: four tabs. Cinder page colour, 1pt white-8% top edge, no blur, no pill, no floating island. Icon 21pt solid, 24pt box; label 10.5pt Medium, 5pt below; 11pt top padding. Active tab: icon and label `#F55B23`. Inactive: `#767672`
- Three to five tabs all work; total height ≈ 56pt plus the bottom safe area. With a stroke-only icon set use 2.25pt strokes and fill only simple closed glyphs (play, square, heart) — never fill a glyph whose detail would vanish

**Docked Bar** — the one ongoing thing
- `#232428`, radius 14pt, 12pt side margins, sits 8pt above the tab bar. Inside: 42pt poster (r6), 12pt gap, title 15pt Semibold `#F5F3EF` over 12.5pt `#A6A6A2`; trailing one or two plain icons (20pt Text, 17pt Text 2). A 2.5pt progress line runs along its bottom edge, inset 14pt each side
- For: something already in progress (now playing, a running timer, an active session, a draft). Not for: promotion; when nothing is ongoing, leave it out

### Search & Input Fields
- 46pt tall, radius 12pt, `#17181B`, 14pt horizontal padding; leading 16pt icon `#767672`; text 16pt, placeholder `#767672`; no border. Focus: 1pt `#F55B23` stroke
- Multi-line notes: same panel, 14pt padding, radius 12pt
- Toggle (not in the reference): track `#3A3B41`, on-track `#F55B23`, knob `#F5F3EF`

### Lists

**Section Head**
- 22pt Bold `#F5F3EF` left; optional "More" 15pt `#767672` right, same baseline. 24pt above; 14pt below before tiles, 6pt before rows

**Compact Row**
- 58pt poster (r8) · 14pt gap · title 16.5pt Semibold `#F5F3EF` over meta 13.5pt `#767672` (3pt apart) · trailing 36pt round grey button. 8pt vertical padding, no divider, no chevron, no card around the row
- For: recent or new items, tasks, transactions, results — anything scannable with one action. Meta is "fact · fact" ("38 min · 2.4 km", "Due 6 pm · Kitchen"). Not for: more than two lines of text
- **The leading slot stays colourful.** A to-do, log or transaction row leads with the 58pt poster of what it belongs to (its room, project, category, account) — or an avatar when the row is a person — and puts its completion mark or status in the trailing slot where the round button was. A list that leads with grey circles and pushes colour into 30pt thumbnails loses the style

**Ranked Row**
- 52pt poster · title + meta as above · trailing row figure (30pt compressed Heavy) with a 13pt grey unit. 10pt vertical padding; 1pt white-8% divider between rows, starting at the text edge (66pt inset)
- For: top-N, totals per item, balances, leaderboards — rows whose point is the number

**Grouped Panel (not in the reference screens)**
- For settings and forms: one `#17181B` panel, radius 16pt, rows 52pt, label 16pt left, value 16pt `#A6A6A2` right, white-8% dividers inset 16pt

### Tiles & Carousels

**Poster Tile**
- 142pt poster (r10), title 15.5pt Semibold 10pt below, source line 13pt `#767672` 2pt below that, both one line. Horizontal scroll, 14pt gaps, first tile on the 20pt margin, the last visible tile cut by the screen edge
- For: featured or recommended items under a section head. Two and a half tiles visible

**Feature Banner**
- 154pt tall, radius 14pt, full content width; a **light** poster field (reference: cream `#F4E3C0`) with compressed 52pt caps in that poster's dark ink (`#16305C`) on the left over a capsule tag, and an inset picture window on the right (168pt wide, r8, 10pt from the banner's edges) holding a flat motif
- The one light surface on a dark screen. For: one promoted collection, today's focus, a seasonal set. One per screen; no ember on it

### Data

**Stat Tile**
- `#17181B`, radius 12pt, padding 16pt × 12pt; figure 40pt compressed Heavy `#F5F3EF`; label 13pt `#767672` directly under it (lowercase, one word). Three across, 10pt gaps, equal widths
- For: two to four supporting counts under a shout. Not for: icons, sparklines or ember figures

**Chart Panel**
- `#17181B`, radius 16pt, 18pt padding. Header: title 17pt Semibold left, total 19pt condensed Bold `#A6A6A2` right. Plot 160pt tall, 18pt below the header
- Bars: radius 5pt, width 52% of the slot; rest bars `#3A3B41`; **exactly one** bar — the peak or today — in ember gradient, with its value 15pt condensed Bold `#FB8D2E` centred above it. Zero values keep a 3pt stub
- Gridlines at 0 / mid / max; scale labels 11.5pt Medium `#767672` in a 36pt column on the **right**; category labels 12pt Medium `#767672` under the bars, the ember bar's label `#F5F3EF`
- For: one series over 5–12 slots. Lines and rings follow the same rule: grey track, one ember stroke, compressed digits

**Info Strip**
- Radius 16pt, fill `#17181B` on cinder or white 6% on a stage; 10pt vertical padding. 36pt round icon disc (white 8% or `#232428`, 17pt icon) · kicker 10.5pt over title 16pt Semibold · trailing row figure 26pt compressed Heavy
- For: one next-step or key fact on a detail screen ("NEXT · Salt Stairs · 240 m", "DUE · Tonight · 6 PM"). Stack two or three with 10pt gaps when a detail has several facts

### Distinctive Components

**The Shout**
- 2–3 lines of compressed Black caps at 100–112pt (88–100pt on 393pt-wide phones), line pitch 0.9, left-aligned on the page margin, white `#F5F3EF` except one whole line in ember gradient. Size it so the longest line spans 80–100% of the content width
- Content: a number with its unit plus a short claim, or a three-beat slogan. The ember line is the claim or the unit phrase, usually the last line
- For: the top of a summary/home screen and the opening screen. Not for: every screen (a browse screen uses the 44pt screen title instead), long sentences, or more than one per screen

**The Stage** — detail screen
- Background: vertical gradient from a deep tint of the item's poster field (reference `#0C3D66` → `#06233C` at 48% → `#03101C` at 80% → `#020810`; neutral default `#2A2B30` → `#15161A` → near-black). Recipe for any field: keep its hue, lightness ≈ 22% at the top and ≈ 12% at 48%, then near-black; cap saturation at 70% so warm fields go brown, not orange; for a field that is already dark, lift the top stop slightly above it so the poster still reads
- Top to bottom, all centred: plain-icon bar · the item's poster at full width minus 40pt margins, r12, shadow black 45% blur 30 y 20 (the system's only shadow) · kicker at Text 62% · detail title 23pt Bold, two lines · source line 14.5pt Text 62% with a 10.5pt chevron · progress line with labels (34pt margins) · control row with the ember disc in the middle · info strip · a row of five plain icons at Text 74%
- When the item is not something you play, keep the skeleton and change the parts: the poster may shrink to 55–60% width to make room; the progress line shows completion; the ember disc holds the main verb; info strips carry the facts; a short list of 44pt single-line rows (sub-steps, comments; mark 26pt + 16.5pt Semibold title) can replace the bottom icon row. On a short screen prefer one info strip plus up to four rows

**The Poster Wall** — opening screen
- Posters in a 4-column grid, 5pt gaps, r3, bleeding off every edge, at 30% opacity under a page-colour scrim that is heaviest behind the text. Over it: a small ember brand mark and product name, the shout at 112pt, one 19pt Medium line of Text 88%, and at the bottom the primary capsule and a text link

## 5. Layout Principles

### Spacing System
- Side margin 20pt on cinder screens; 28pt on the opening screen; 34pt for stage content, 40pt for the stage poster
- Between sections 24pt; between a header row and the next block 10–14pt; tiles 10pt apart; carousel 14pt apart; panels 12pt apart

### Screen Archetypes
Fit any new screen to the nearest of these.
- **Opening**: poster wall, shout, one line, primary capsule, text link.
- **Browse**: screen title + round button → search field → feature banner → section head + poster-tile carousel → section head + compact rows → dock.
- **Summary**: kicker + round button → shout → stat tiles → chart panel → section head + ranked rows → tab bar.
- **Stage**: the detail skeleton above; no tab bar.

### A Typical Home Screen
For the common brief "summary number + small chart + quick actions + recent list + bottom tabs", assemble top to bottom:
1. **Header row**: kicker with the date or scope on the left, one 42pt round grey button on the right.
2. **Shout**, two lines at 88–100pt: the headline number in white, its claim in ember ("7 TASKS / LEFT TODAY").
3. **Stat tiles**, three across, 10pt below the shout (20pt with the squeeze fallback).
4. **Chart panel**, 12pt below, plot shortened to 110pt when the list matters more. For a single day's goal, a progress line can stand in: 3.5pt, full content width, 14pt under the tiles, 12.5pt `#767672` labels under each end.
5. **Quick actions** (not in the reference): a row of three or four 52pt round `#17181B` buttons with 20pt Text icons and a 12.5pt `#767672` label under each, evenly spread, 20pt above and below. All grey; if one action dominates, make it the floating action disc instead of colouring a button.
6. **Section head + compact rows** for recent items, each led by a 58pt poster (or avatar), action or completion mark trailing; let the last row run under the dock.
7. **Docked bar** only if something is in progress, then the **tab bar** with the current tab in ember.

A member or category strip, when needed, is a horizontal row of 44pt avatars or 64–72pt posters in 68–84pt slots, first slot on the page margin, a 13pt `#A6A6A2` label under each, placed under a section head like a carousel.

On a 393 × 852pt screen all seven rarely fit above the dock. Priority: header, shout, tiles and at least three poster-led rows always; then the chart (or progress line); then a member/category strip; quick actions go first. Colour check before shipping: at least three full-size posters (≥ 52pt) or a poster carousel should be visible on any home or browse screen.

### Whitespace Philosophy
- **Full, not airy**: stacked blocks from the status bar to the dock, 10–24pt apart. If the lower third is empty, add the next section or enlarge posters rather than spreading things out.
- **Grey frame, loud picture**: panels never get coloured fills or tinted icon chips; either a shout or a 44pt screen title opens a screen, never both.

### Border Radius Scale
3pt wall posters · 5pt bars · 6–12pt posters by size · 12pt fields and stat tiles · 14pt docked bar and banner · 16pt panels and strips · capsules and circles for controls. Nothing square-cornered, no rectangle above 16pt.

## 6. Depth & Elevation

Elevation is a step up the grey ladder (`#17181B`, then `#232428`), never a shadow or a border. Two exceptions: the one large poster on a detail stage (shadow black 45%, blur 30, y 20) and true overlays (black 55% scrim; sheet `#17181B`, top radius 16pt). The dock separates from scrolling content with a short page-colour fade, not a blur. Motion is quiet and quick (150–300ms ease-out); nothing pulses or glows.

## 7. Do's and Don'ts

### Do
- Keep the page `#0B0C0E` and all chrome grey; let posters bring every other colour
- Give every user-facing item a square poster with compressed caps lettering — draw it from flat shapes when the product has no artwork
- Open summary screens with a shout; tint a detail stage from its item's poster

### Don't
- Don't add a second accent hue to the chrome (no blue links, green success, purple badges)
- Don't put white text on ember, or ember text in section heads, rows, tags or icons
- Don't set the shout in a regular-width, rounded, serif or lowercase face — if it is not tall, narrow and heavy it is not this style
- Don't put shadows, outlines or gradients on panels, rows or buttons (the ember gradient and the stage tint are the only gradients)
- Don't use more than one shout, one feature banner or one filled ember control on a screen

### What the reference screens happen to do (prefer it, don't enforce it)
Choices of four example screens, not laws. Follow them by default; when the product needs otherwise, use the stated alternative.
- Four tabs → three to five are fine.
- No navigation bar or back label → add the plain chevron when a screen is pushed.
- No floating button, checkboxes, chips, avatars, toggles or grouped settings → use the definitions marked "not in the reference screens".
- A docked bar on the browse screen only → show it wherever something is ongoing, or nowhere.
- Dividers only between ranked rows → add white-8% dividers to any long, dense list.
- Three stat tiles, seven bars, two rows per list → use the counts the data has.
- No shout on the browse screen → a home that summarises something should have one.
- The stage has no tab bar and no primary capsule → a non-media detail may end with a primary capsule instead of using the ember disc, never both.

## 8. Responsive Behavior

### Device Sizes
- 430–440pt: sizes as written. 393–402pt: shout 88–100pt, poster tile 128pt, ember disc 72pt. 375pt: shout 84–92pt, poster tile 120pt, stat figure 34pt.

### Touch Targets & Safe Areas
- Round grey buttons 36–42pt visual, 44pt hit; plain icons 44pt hit; rows full-width; ember disc 72–78pt, floating disc 60pt.
- Top: content starts 4pt under the status bar, no bar drawn behind it. Bottom: tab bar and docked bar sit on page colour above the home-indicator inset; on a stage the last row sits 4pt above the home indicator.

## 9. Agent Prompt Guide

### Iteration Guide
1. Page is `#0B0C0E`; chrome is grey only — `#17181B`, `#232428`, `#3A3B41`
2. Every colour other than ember comes from a square poster; if the screen looks grey and empty, it is missing posters
3. Display type is heavy, compressed, all caps — squeeze to 60% width if no compressed font exists
4. One shout per summary screen, 2–3 tight lines, exactly one line ember
5. Figures are compressed Heavy with a small grey unit; labels are plain grotesk
6. At most one filled ember control per screen (capsule, disc or floating disc); type on ember is `#1A0B03`
7. Thin ember signals only: progress line, active tab, one chart bar
8. Flat: no shadows or borders except the stage poster's shadow
9. Fill the screen down to the dock; sections 24pt apart, 20pt side margins
