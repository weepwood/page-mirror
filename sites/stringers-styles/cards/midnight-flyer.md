---
version: alpha
name: Midnight Flyer
description: "A black room hung with loud covers: true-black ground, thin off-white type, no interface colour; all colour comes from the content's poster-like covers, and one cover at a time lends its hue to an edge-lit glass slip or floods its own page. Dark only. Units are pt."

colors:
  ground: "#030303"
  ink: "#F2F0EB"
  ink-grey: "#8E8E8E"
  ink-dim: "#6C6C6C"
  chip: "#262626"
  hairline: "#1E1E1E"
  slip-base: "#0E0E0E"
  bar-base: "#111111"
  glass-fill: "rgba(255,255,255,0.055)"
  glass-edge: "rgba(255,255,255,0.10)"

rounded:
  thumb: 3
  cover: 4
  slip: 16
  slip-large: 20
  pill: 999

spacing:
  side: 20
  chip-gap: 8
  label-to-content: 14
  cover-gap: 14
  section-gap: 28
---

# Design System: Midnight Flyer

## 1. Visual Theme & Atmosphere

Midnight Flyer is a black room with posters on the wall. The ground is true black (`#030303`) from edge to edge and nothing sits on it as a panel: no grey cards, no white sheets, no boxed sections. The interface speaks in one quiet voice, a neo-grotesk set thin (Light, Regular, Medium), in warm off-white (`#F2F0EB`) and two greys. It has no accent colour of its own. Not one button, icon, link or chart is tinted by the interface.

All the colour belongs to the **covers**: the picture each item brings with it. A cover is a flat, saturated, two- or three-ink poster (amber sinking into vermilion, cobalt and cream on black, hot red line-work, pink with crimson script, emerald with cream) carrying huge heavy lettering and one piece of plain geometry. Covers are near-square-cornered (4pt), unshadowed, 4:5 portrait, and large: a row shows one and a half of them so the next is cut by the screen edge. Against the black they glow like lit windows. The contrast between whisper-thin interface type and shouting poster type is the whole personality.

The second idea is that **a cover lights its own surroundings**. When one item matters most on a view, its hue is lent out in exactly three ways: a 1pt hairline of light with a soft haze around a dark glass slip; a small tinted capsule and status dot; or, on that item's own page, a flood, where the cover fills the top of the screen and its colour runs down through a deep tint of itself into near-black. One cover lights a view at a time. Everything else stays black, off-white and grey.

**Key Characteristics:**
- True black ground `#030303`, dark only; content sits directly on it, never in cards
- The interface owns no colour: off-white `#F2F0EB`, grey `#8E8E8E`, dim `#6C6C6C`, chip `#262626`, hairline `#1E1E1E`
- All colour comes from covers: flat two- or three-ink posters, 4:5, 4pt corners, no shadow, no border
- Thin interface type (Light / Regular / Medium), large statement titles at Regular 38–41 with −3.5% tracking; heavy type exists only inside covers
- One cover at a time lends its hue: edge-lit glass slip, tinted capsule, status dot, or a full-page flood
- Dark glass with a 1pt edge is the only container material: slips, the main button, the floating tab capsule
- Flat `#262626` capsule chips; section labels with a dim count; Light 40pt figures divided by hairlines
- No shadows anywhere; the only lighting is the coloured hairline and its haze
- Rows of covers run off the trailing edge; a mosaic of small covers is the collection view and the chart

## 2. Color Palette & Roles

### Interface (fixed, never tinted)
- **Ground** (`#030303`): every screen background. Not `#000000`, not charcoal.
- **Ink** (`#F2F0EB`): titles, item names, figures, active icons, button labels.
- **Grey** (`#8E8E8E`): blurbs, meta lines, captions under figures.
- **Dim** (`#6C6C6C`): counts beside section labels, idle tab icons, placeholder text.
- **Chip** (`#262626`): filter and action capsules; also the resting colour of chart bars and tracks.
- **Hairline** (`#1E1E1E`): 1pt dividers between figures and between plain rows.
- **Slip base** (`#0E0E0E`) and **bar base** (`#111111` at 92%): the dark under glass.
- **Glass**: white at 5.5% fill, a white 7%→0% sheen from the top edge to the middle, and a 1pt white 10% edge.

### Lend hues (borrowed from the cover in focus, one per view)
Each cover has a bright "lend hue" used for the edge light, the status dot and line, and the tinted capsule. Use the hue of the cover the lit element is about; never pick one because it looks nice.

| Cover family | Cover inks (ground → lettering / motif) | Lend hue | Deep tint (flood) | Floor |
|---|---|---|---|---|
| Amber | `#F8B828 → #F07A1E → #D9301A` vertical, cream `#FFF6DC`, pale yellow `#FFE98A` | `#FFA63A` | `#2A1404` | `#120902` |
| Cobalt | black `#10100F`, cream `#F1E9CF`, cobalt `#2B63F0` | `#5B8CFF` | `#06122E` | `#030814` |
| Red | black `#0B0706`, red `#F0281E` only | `#FF4438` | `#2A0806` | `#120403` |
| Pink | `#F6C3CF → #EFA9BC`, crimson `#D4143C`, green `#1E8A4A` | `#FF9DB6` | `#2B0B16` | `#12050A` |
| Emerald | `#19AE78 → #0F9466`, cream `#F1E9CF` | `#4FE0A6` | `#03241A` | `#020E0A` |
| Yellow | `#F2D22E`, black `#111111` | `#F2D22E` | `#262003` | `#100D02` |
| Violet | `#B9A7F5`, navy `#1A1440`, orange `#FF5A1F` | `#B9A7F5` | `#15102E` | `#090714` |
| Cream | `#EFE6C8`, blue `#1F4FD8` | `#7FB2FF` | `#0A1730` | `#040A16` |
| Orange | `#FF6A1A`, black `#111111` | `#FF7A2E` | `#2A1004` | `#120702` |
| Black | `#0D0D0D`, cream `#F1E9CF` | `#F1E9CF` | `#1C1A14` | `#0C0B08` |

For a cover outside this table (a photograph, a user's artwork), take its dominant saturated colour, brighten it for the lend hue, and mix it about 15% into black for the deep tint.

### Text on a flooded page
On a flood the greys become transparencies of Ink so they pick up the tint: body is Ink at 72%, anything specified as Grey is Ink at 55%, anything specified as Dim is Ink at 40%, hairlines are white at 8%, and identity-mark rings take the page's deep tint.

### Semantic
There are no separate success / warning / error colours in normal content. A state is said in words in the lend hue ("● Ready to collect"), or in Grey.

## 3. Typography Rules

### Font Family
- **Interface**: the system neo-grotesk (SF Pro; Inter or Helvetica Neue elsewhere). Weights 300, 400, 500 only; 600 is allowed for the 14pt label inside a tinted capsule and a 20pt wordmark.
- **Cover lettering**: the same family at its heaviest (900 / Black), in capitals, in the compressed or expanded width if the platform has one. A fat italic serif or a bold monospace may appear on a single cover for variety.
- **Chinese**: SF width variants, rounded and mono cuts have no Chinese glyphs. Set Chinese in **PingFang SC**: Light for statement titles (34–36pt, tracking 0), Regular for body, Medium for item names and labels. On covers use PingFang SC Semibold, large and tightly led, or pair a short Latin word or numeral in Black with a small Chinese line.

### Hierarchy

| Role | Size | Weight | Line height | Tracking | Notes |
|---|---|---|---|---|---|
| Statement title | 38–41pt | 400 | 1.1 | −1.4 to −1.5pt | Opens a view; a sentence on 2–3 lines, ends with a full stop |
| Page title (item page) | 31pt | 400 | 1.2 | −1.0pt | Centred, 2 lines |
| Figure | 40pt | 300 | 1.0 | −1.5pt | Tabular digits; caption below |
| Slip number | 28pt | 300 | 1.0 | −0.8pt | Tabular; inside a slip's tear-off |
| Wordmark | 20pt | 600 | — | −0.4pt | Lower-case, first view only |
| Item title | 16pt | 500 | 1.3 | 0 | Under covers, in rows and slips; max 2 lines |
| Button label | 16pt | 500 | — | 0 | Main pill |
| Section label | 15pt | 500 | — | 0 | Followed by a 15pt 400 Dim count or qualifier |
| Body | 14.5–15pt | 400 | 1.45 | 0 | Descriptions, steps |
| Chip label | 14pt | 500 | — | 0 | |
| Capsule action | 14pt | 600 | — | 0 | In the lend hue |
| Meta / blurb | 13pt | 400 | 1.4 | 0 | Grey; max 2 lines under a cover |
| Status line | 12pt | 500 | — | 0 | Lend hue, with a 6pt dot |
| Caption | 11pt | 400–500 | — | 0 | "Nº", "of 120", chart labels |

### Principles
- **Thin outside, loud inside.** Interface type never goes above Medium (the two 600 exceptions are tiny). Size and a tight negative tracking make the titles, not weight. All heavy type lives inside covers.
- **Statements, not headings.** A view opens with a plain sentence at 38pt ("Ten prints on your wall."), not a bold noun in a navigation bar.
- **No capitals, no letter-spaced eyebrows** in the interface. Capitals belong to covers.

## 4. Component Stylings

Each component says what it is for. The sample screens are one product; reuse the component for whatever plays the same role in yours.

### Cover tile (the core atom)
- 4:5 portrait, 4pt radius (3pt at thumbnail size, 2pt in a dense mosaic, 0 when full-bleed), no shadow, no border, no overlay, no badge on top.
- Content: the item's own picture. If the product has real images (photos of dishes, places, album art, book jackets), the image fills the tile edge to edge and nothing is printed over it by the interface.
- **Drawn cover** (when there is no image asset, draw a poster in code — this is the normal case in a prototype):
  - One flat ground or a single vertical gradient inside one hue family, taken from the table in section 2. Two or three inks in total.
  - One or two words from the item's name in capitals at weight 900, tracking −3 to −5%, line height 0.86–0.92, sized so the word spans 85–110% of the tile width. It may be cropped by the tile edge. Anchor it top-left or dead centre; clip the tile.
  - One geometric motif occupying 40–60% of the tile, built from primitives: a striped disc, concentric rings, a wire sphere, a checkerboard corner, a dot grid shrinking with distance, stacked wave lines, one enormous numeral, or a line drawing (an oversized 1.5pt-stroke glyph in the second ink is acceptable for at most one cover in three).
  - One or two lines of tiny capitals (7–9pt at a 224pt tile, weight 700, tracking +0.5pt) in a corner: a date, a place, a quantity.
  - On a full-bleed cover keep lettering clear of the status bar and the back button (start it 100pt down) and put the small print under the big word, not beside the button.
  - Every cover in view uses a different family and a different motif. Alternate light grounds and black grounds so a row never reads as one colour.
- Fits: anything the user chooses by looking: events, editions, recipes, records, books, courses, places, playlists.
- Does not fit: settings, transactions, messages, form fields. Things without a picture are plain rows, not grey placeholder tiles.

### Cover row (browse)
- Horizontal scroller starting at the 20pt side margin and running off the trailing edge. Tile width = 60% of (screen width − 20), so exactly one and a half covers show (224 × 280pt at 393pt). Gap 14pt.
- Under each cover: item title 16pt Medium Ink, 12pt below the tile, max 2 lines; then a 13pt Grey blurb, 6pt below, max 2 lines. Text is as wide as the tile, left-aligned. No price tags, hearts or badges over the tile; put such facts in the blurb line.
- Fits: recommendations, "tonight", new arrivals, continue-with. Does not fit: more than ~10 items you must scan by name (use thumbnail rows).

### Cover mosaic (collection, and the style's native chart)
- A grid of small covers: 5 columns, 7pt gaps, 4:5 tiles at 2pt radius, edge to edge between the 20pt margins. Two rows on a summary view; more on a library view (3 columns with 10pt gaps and 4pt radius when the covers need to be read).
- Legend below, 14pt gap: a row of equal cells, each an 8 × 10pt swatch (1.5pt radius) in a lend hue, a 13pt Ink name and a 13pt Dim tabular count ("Warm 3").
- Fits: what I have saved / made / visited, a breakdown by category where each item has a cover. This replaces a pie or donut chart.

### Section label
- "Name" 15pt Medium Ink + qualifier 15pt Regular Dim, 6pt apart, left-aligned at the side margin. 26–30pt above it (up to 44pt on an airy summary view), 14pt below it. No divider line, no "See all" button in a colour; a "See all" is a Dim chevron or the Dim count itself.

### Chips
- Capsule, 34pt high, 14pt horizontal padding, flat `#262626`, 14pt Medium Ink label, 8pt apart. An optional 9pt bold chevron in Grey after the label for a picker. No border.
- Selected chip: fill Ink `#F2F0EB`, label `#030303`. (The sample shows only resting chips; this is how selection is drawn.)
- A chip row is the top bar: chips on the left, one or two 19pt line icons in Ink on the right, 8pt below the status bar. A picker chip, a selected chip and resting chips can share the row; at most one chip is selected. There is no title bar and no centred navigation title.
- Fits: filters, scopes (city, date, year), categories, quick actions ("Scan", "Add", "Timer") with an optional 14pt line icon before the label. Does not fit: the main call to action.

### Figure trio (big numbers)
- Two to four equal columns. Each: a 40pt Light tabular figure in Ink, tracking −1.5pt, and 2pt below it a 13pt Grey caption. Between columns a 1pt × 52pt `#1E1E1E` vertical hairline, with 16pt of space after it. Left-aligned, 20pt under the statement title.
- A single hero number uses the same recipe at 56–64pt Light, with its caption in 13pt Grey beneath.
- Fits: counts and totals that summarise the view (kept, done, streak, minutes, balance). Does not fit: more than four numbers (use plain rows), or numbers needing a colour to be understood. Deltas are written in words in Grey ("3 more than last week").

### Dark glass slip (the one highlighted block)
- A horizontal slip between the side margins, 78–104pt high, radius 16pt (20pt for the larger one that carries a button). Fill: `#0E0E0E` under white 5.5%, with a white 7%→0% sheen from top to middle.
- **Edge-lit** (the item in focus): a 1pt border in the lend hue (95% at top-left falling to 35% at bottom-right; a flat 70% is fine) plus a haze: the same hue blurred 7–10pt at about 50% around the outside (a zero-offset glow). This is the only glow in the system.
- **Unlit**: 1pt white 10% edge, no haze.
- Inside, left to right: a 60 × 75pt cover thumbnail (3pt radius) 14pt from the edge; then, 13pt further, a text stack: item title 16pt Medium, a 13pt Grey line 5pt below, and 10pt below that a status line (6pt dot + 12pt Medium, both in the lend hue). On the right, a tear-off.
- **Tear-off**: a 1pt dashed vertical line (dash 2.5, gap 4) in the lend hue at 55%, inset 12pt from top and bottom, 78–92pt from the right edge; where it meets the slip's top and bottom edges, a half-round bite 16pt across. Draw each bite as a disc centred on the edge, filled with exactly the colour behind the slip (Ground on a normal page; `#171717` where a stacked slip peeks behind; the page's tint at that height on a flood) and clipped so nothing shows outside the slip's edge. A bite must read as a missing piece, never as a black dot; if the colour behind is uncertain, leave the bites out and keep the dashed line. The tear-off holds either a number block (11pt Grey "Nº", 28pt Light figure, 11pt Grey "of 120", centred) or a tinted capsule button.
- **Stack**: up to two unlit slips peek out above the lit one, each 11pt higher and narrowed to 94% and 88% of the width, centred (the furthest at 70% opacity), with a 1pt edge in another cover's hue at 45%.
- Fits: the single thing to act on or carry (a ticket, a pass, the next step, today's pick, an order in progress, a summary with one button). The tear-off suits anything with a serial number, a count or one action. Without either, drop the notches and the dashed line and use the slip plain.
- Does not fit: every item in a list (one lit slip per view), long text, forms.

### Buttons
- **Main pill**: full width between 22pt margins, 56pt high, capsule. Fill `#0A0A0A` at 86% under dark glass, edge-lit in the lend hue of the nearest cover. Label 16pt Medium Ink, centred, with an optional 12pt semibold arrow 10pt after it. A 13pt Grey line of reassurance may sit centred 12pt below. One per view.
- **Tinted capsule** (small action inside a slip): 34pt high, 16pt horizontal padding, fill lend hue at 16%, 1pt border lend hue at 55%, label 14pt Semibold in the lend hue.
- **Quiet action**: a chip (above).
- **Round glass button** (back, close): 38pt circle, the page's deep tint or `#111111` at 72%, 1pt Ink 22% edge, 15pt semibold chevron in Ink.
- **Floating action button** (not in the sample; draw it this way when the product needs one): 56pt circle of dark glass over `#0A0A0A`, edge-lit in the lend hue of the view's lit cover (white 10% edge if no cover is lit), 22pt line icon in Ink. Bottom-right, 20pt from the side, 12pt above the tab capsule. Never a filled colour disc.

### Thumbnail row (lists of things that have covers)
- A row on the bare ground: 60 × 75pt cover thumbnail (3pt radius), 13pt gap, item title 16pt Medium over a 13pt Grey line (5pt apart), and at the trailing edge either a 15pt Regular Grey tabular value or nothing. 12pt above and below; rows divided by a 1pt `#1E1E1E` hairline starting at the text's left edge. No chevrons unless the row truly drills in (then 14pt Dim).
- Fits: recents, history, queue, search results; the right way to list more than three items. (Not in the sample: it is the slip's inner layout laid on the ground.)

### Plain row (things without covers)
- 52pt high, 16pt Regular Ink label on the left, 15pt Regular Grey tabular value on the right, 1pt `#1E1E1E` hairline below, full width between margins. A leading 19pt line icon in Grey is allowed when every row has one.
- **Numbered step**: a 28pt Light tabular numeral in Dim in a 40pt left column, top-aligned with 15pt Regular Ink body (line height 22pt); 18pt between steps, no hairline.
- **Check state**: an 18pt circle, 1pt `#6C6C6C` ring when open; filled Ink with a `#030303` tick when done, and the label drops to Grey. Never green.
- Fits: ingredients, specifications, settings, line items, instructions.

### Identity marks
- A flat disc in a lend hue with one initial (bold, 46% of the diameter, black at 78%), ringed 2pt in the colour behind it. 22pt beside a text line, 28pt inside a slip; overlapped by 7–8pt in groups of two or three. Beside them, a 13.5pt Medium line with names in Ink and connecting words at 55%.

### Page dots
- 5pt dots, 6pt apart, Ink for the current one and Ink at 28% for the rest; centred, under a full-bleed cover that can be swiped.

### Charts (beyond the mosaic)
The sample's only "charts" are the figure trio and the mosaic with its legend; prefer those. When the product needs a numeric chart, draw it colourless:
- **Bars**: 6–10pt wide, 2pt top radius, `#262626`; the current or selected bar in Ink `#F2F0EB`. 11pt Dim labels under every second bar. No axes, no gridlines, no value labels except above the selected bar (13pt Ink). Height 72–96pt.
- **Line**: 1.5pt Ink stroke, no fill, no dots except a 6pt Ink dot at the last point.
- **Progress**: a 3pt track in `#262626` with an Ink fill, square ends; inside an edge-lit slip the fill takes the lend hue. Say the amount in words beside it ("243 of 300").
- A lend hue may colour one mark in a chart only when that mark stands for the cover in focus.

### Floating tab capsule
- A capsule floating at the bottom centre, 56pt high: icons in 62pt-wide cells with 6pt of padding at each end (260pt wide for four tabs; 54pt cells for five). Fill `#111111` at 92% under dark glass with the 1pt white 10% edge. Sits 6pt above the home indicator area.
- Icons: 19pt line icons, no labels. Active: Ink, slightly heavier stroke. Idle: Dim `#6C6C6C`. No coloured icon, no dot, no pill behind the active icon.
- Content scrolls underneath; behind the capsule a 120pt gradient from Ground 0% to Ground 85% lets covers dim as they pass.
- If the product insists on labels: 10pt Medium under each icon, cells 68pt, capsule 62pt high, same colours.
- First views, item pages and flows have no tab capsule.

### Inputs
- Search and text fields are 44pt capsules in `#262626`, 16pt Regular Ink text, Dim placeholder, a 17pt Grey line icon leading. Focus: 1pt Ink 35% edge. No coloured focus ring.

## 5. Layout Principles

### Spacing System
- Base unit 2pt; common values 6, 8, 12, 14, 20, 22, 26, 30.
- Side margin 20pt (22pt on a first view). Cover rows ignore the trailing margin.
- Chip row 8pt under the status bar → statement title 22pt → figures 20pt → section label 26–30pt → content 14pt.
- Under a cover: 12pt to the title, 6pt to the blurb.

### Whitespace Philosophy
- **Black is the wall, not empty space.** Do not fill it with panels. Group by distance and by section labels only.
- **Covers are big or tiny, never medium.** Either 60% of the screen wide, or a full-bleed flood, or a 60pt thumbnail / mosaic cell. Avoid 2-up grids of 170pt cards with rounded corners; that is the generic look this style replaces.
- **Let things be cut**: the second cover in a row, the last row above the tab capsule, lettering inside a cover.
- **Left-aligned by default**; only the item page centres its text block.

### Border Radius Scale
- 0pt: full-bleed cover on an item page
- 2–4pt: covers (2 mosaic, 3 thumbnail, 4 browse)
- 16–20pt: dark glass slips
- Capsule: chips, pills, inputs, tab capsule
- Circle: round glass button, identity marks, floating action button
- Nothing uses 8–12pt. There are no medium-rounded cards.

### Screen Archetypes
Map each screen of your product to the nearest one.

1. **First view / empty state / paywall.** Wordmark (18pt mark + 20pt Semibold), statement title 41pt under it, and the lower two thirds a **cover wall**: a 4-column grid of covers (each 34.5% of screen width, 12pt gaps) sheared so rows climb to the right (about −24° on the row axis, columns leaning 20°), bleeding off every edge. Black falls over it from the top (opaque to 27% of the height, clear by 50%) and pools again at the foot (from 76%, 84% opaque at 89%). The main pill and its Grey line sit in the pooled black.
2. **Browse / home.** Chip row, then two or three sections of section label + cover row. Tab capsule over a fade.
3. **Summary / profile / stats.** Chip row with a trailing icon, statement title, figure trio, a section with the lit slip (stacked if several), a section with a mosaic and legend. Tab capsule.
4. **Item page (flood).** The cover, full width and 0 radius, starts at the very top of the screen behind the status bar, 4:5. Over its lower half a gradient of the deep tint (0% at 46% of the cover's height, 82% at 78%, solid at the bottom). The page background below continues from deep tint to floor. A round glass back button top-left. The cover is a backdrop, not a block above the text: the centred text block overlaps its tinted lower part and is bottom-aligned, ending 24pt above the slip (the page dots land at about 60% of the screen height). Keep the cover's own lettering and motif in its upper half so the text never crosses them. Centred: page dots; 22pt below, identity marks + line; 16pt below, page title 31pt; 14pt below, body 14.5pt at 72% with 26pt extra side padding; 14pt below, a 13pt Medium meta line at 90% ("Fri at 9pm · Place ↗"). An edge-lit slip (radius 20, 78pt, base = the floor colour at 75%) holds a label + 13pt line on the left, optional marks, and a tinted capsule in the tear-off; it rests at the bottom of the screen, 8pt above the home indicator area.

### A typical home screen, top to bottom
Two recipes. If people come to the app to pick something by looking (recipes, events, music, shops), build archetype 2: chip row, an optional statement title, then cover rows; a lit slip for "continue / recently" may sit between the title and the first cover row. If the app is a tracker or dashboard ("totals + small chart + quick actions + recent list + tab bar"), build the list below. Either way the first screenful (about 850pt) holds four or five blocks and the last one is cut by the tab capsule; do not shrink things to fit more.

1. **Chip row**: scope chips left ("This week ▾", "All"), one 19pt Ink icon right.
2. **Statement title**, 38pt Regular, two lines, saying the headline fact in words.
3. **Figure trio**, three Light 40pt numbers with Grey captions and hairline dividers.
4. **Quick actions**: a row of 34pt chips with 14pt line icons, 20pt below the figures. Not a grid of coloured icon tiles.
5. **Section label + the lit slip**: the one thing to continue or act on, edge-lit in its cover's hue, with a number block or tinted capsule in the tear-off.
6. **Section label + small chart**: a mosaic with legend if items have covers; otherwise colourless bars, 72pt high.
7. **Section label + recents**: a cover row when choosing by looks matters; thumbnail rows when scanning by name matters (three to five rows).
8. **Floating tab capsule** over the 120pt fade; a floating action button above its right end if the product needs one.

Drop what the product lacks, but keep the order: words, numbers, the lit thing, covers.

### An item page with long content
When the item page must carry lists (ingredients, tracklist, itinerary, steps), keep the flood for the first screenful, shorten the centred block (title, one body paragraph, meta line; the title starts at about 37% of the screen height) and continue below it on the deep-tint-to-floor ground, left-aligned, with section labels, plain rows and numbered steps. The edge-lit slip with the page's main action floats at the bottom, 8pt above the home indicator area. Because content scrolls under it, a floating slip is opaque (the floor colour at 96% under the glass) and a 140pt fade from clear to the floor colour sits behind it, so no row reads through or beside it. A figure trio ("35 min", "4 serves", "12 items") may sit right under the meta line, left-aligned, with white 8% dividers.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Wall | none | Ground, covers, text, rows, chips |
| Glass | `#0E0E0E`/`#111111` + white 5.5% + top sheen + 1pt white 10% edge | Unlit slips, tab capsule, round buttons |
| Edge-lit glass | glass + 1pt lend-hue edge + 7–10pt haze of the same hue at ~50% | The one slip or main pill in focus |
| Flood | full-bleed cover + deep tint gradient to floor | Item page |
| Fade | Ground 0→85% gradient, 120pt | Under the tab capsule; the top and foot of a cover wall |

**No drop shadows.** On black a shadow is invisible and a grey lift looks cheap. Things float by being glass with a hairline edge. The haze is light, not shadow: zero offset, coloured, tight.

**Gradients** exist in exactly three places: inside a cover's own artwork, the flood, and fades to black. Never a gradient button, gradient text or coloured background wash.

### Motion
Quiet. Opening an item grows its cover to the full-bleed position while the tint floods down (350ms ease-out); the edge light fades in over 200ms and never pulses; covers do not tilt or scale while scrolling.

## 7. Do's and Don'ts

### Do
Everything under Key Characteristics in section 1 is a hard rule: black ground with nothing boxed, colour only from loud flat covers, thin interface type, one lent hue per view, dark glass, the 2–4 / 16–20 / capsule radius scale, one and a half covers per row.

### Don't (these break it)
- Don't give the interface an accent colour: no coloured icons, links, tab indicators, chart palettes or category tints
- Don't put content in grey or white cards, or give covers 8–16pt corners, shadows or borders
- Don't set interface titles in Semibold or Bold, or in capitals
- Don't light two things in two hues on one view (legend swatches and the thin edges of stacked slips are the only extras)
- Don't lay text, scrims or badges over a cover in a row; the interface's words go under it
- Don't add drop shadows, gradient buttons or background glows
- Don't ship a light appearance

### Sample habits, not laws
The four sample screens do the following; follow them when they fit, and extend in the same language when the product needs more.
- Tabs are icon-only. Labels may be added as described in section 4.
- There is no navigation title bar. A pushed sub-screen that needs a name gets a round glass back button and a 16pt Medium Ink title centred on the same line.
- The notched tear-off appears on every slip in the sample. A plain slip is fine.
- Statuses are words with a dot. Add a count chip or a 3pt progress line when a number explains it better.
- There is no floating action button, list, form or numeric chart in the sample; sections 4 and 5 define them.
- The item page is centred and short. Long content continues below, left-aligned.
- Identity marks are initials. Photos are fine.

## 8. Responsive Behavior

- **Widths 375–440pt**: side margin stays 20pt; cover-row tile stays 60% of (width − 20); mosaic stays 5 columns; statement title 36pt at 375pt, 38pt at 393pt, 41pt at 430pt and up.
- **Short screens**: section gaps compress from 30pt toward 22pt before any type shrinks.
- **Dynamic Type**: item titles, body and meta scale; figures, chips, the tab capsule and cover lettering stay fixed. Chips and round buttons get 44pt hit areas.
- **Safe areas**: floods and cover walls run under the status bar; foreground content respects the safe areas.

## 9. Agent Prompt Guide

### Quick Color Reference
- Ground `#030303` · Ink `#F2F0EB` · Grey `#8E8E8E` · Dim `#6C6C6C`
- Chip `#262626` · Hairline `#1E1E1E` · Slip base `#0E0E0E` · Tab base `#111111` @92%
- Glass: white 5.5% fill, 1pt white 10% edge
- Cover inks, lend hues, deep tints and floors: the table in section 2

### Example Component Prompts
- "Build a browse screen on `#030303`. Top: three 34pt `#262626` capsule chips (14pt Medium `#F2F0EB`) and a 19pt search icon at the right. Then a section label 'For you' 15pt Medium with a `#6C6C6C` '14' beside it, and 14pt below a horizontal row of 4:5 covers, each 224 × 280pt, 4pt radius, 14pt apart, starting 20pt from the left and running off the right edge. Each cover is a drawn poster: a flat ground, a giant weight-900 capital word spanning the tile, one geometric motif, tiny small print; each a different colour family. Under each: 16pt Medium title, 13pt `#8E8E8E` two-line blurb. A second section follows and is cut by a floating 260 × 56pt dark glass tab capsule with four 19pt line icons (active `#F2F0EB`, idle `#6C6C6C`) over a fade to black."

### Iteration Guide
1. Is the ground `#030303` with nothing boxed? Remove every card, panel and divider block.
2. Does the interface own a colour? Remove it. Colour must trace back to a cover.
3. Are the covers loud enough? Each needs a saturated flat ground, giant 900-weight capitals and one bold shape, and neighbours must differ in family.
4. Are the covers big enough? One and a half per row, or full-bleed, or thumbnails. No medium 2-up cards.
5. Is interface type thin? Statement 38pt Regular, figures Light, nothing above Medium.
6. Is exactly one thing lit? One hue, one hairline, one haze.
7. Is there a real screenful? Chips, a statement or numbers, one lit thing, and big covers running off the edges; an empty black screen with small grey text is not this style.
8. Chinese text is PingFang SC; Light for statements, Medium for names.
