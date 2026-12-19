---
version: alpha
name: Coral Sleeve
description: "A dark-led iOS style: a flat graphite page, small-radius colour squares as the unit of content, bold white grotesk titles each sitting under a tiny coral capitals eyebrow, bare white glyphs for controls, wells that are darker than the page — and exactly one saturated surface per screen, a coral-to-rose wash that marks what comes next."
colors:
  coral: "#F7604F"
  wash-start: "#FA5F62"
  wash-end: "#F12E5C"
  wash-flat: "#F6475F"
  on-wash: "#FFFFFF"
  dark:
    ground: "#22252C"
    well: "#1B1C21"
    lift: "#2E313A"
    hairline: "#32353E"
    ink: "#FFFFFF"
    ink-2: "#9C9EA7"
    ink-3: "#6B6E78"
  light:
    ground: "#F2F2F4"
    well: "#FFFFFF"
    lift: "#E6E6EA"
    hairline: "#DCDCE1"
    ink: "#16171B"
    ink-2: "#6B6D75"
    ink-3: "#9B9DA6"
rounded:
  thumb: 6px
  tile: 7px
  mosaic: 8px
  hero-square: 10px
  wash-tile: 12px
  well: 22px
  sheet-top: 28px
  full: 9999px
spacing:
  side: 20px
  side-focus: 24px
  shelf-gap: 14px
  grid-gap: 8px
  well-padding: 16px
  well-gap: 14px
---

# Design System: Coral Sleeve (iOS)

All dimensions are iOS points (front-matter `px` = pt), set on a 440pt-wide iPhone and unchanged at 393pt unless noted. This file describes a *style*; the example screens it was drawn from are only examples — carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Coral Sleeve is a record shelf at night. The page is one flat graphite tone (`#22252C`) — a cool blue-charcoal, never black, never a gradient — and on it sit **squares**: small-radius square pictures or colour tiles, 56pt in a list row, 108pt on a side-scrolling shelf, 300pt when one of them takes the stage. The squares bring all the variety of colour the screen has. The interface around them is strictly white, two greys and one warm accent.

Type is a single system grotesk used loud and plain. Every screen opens with a 30pt bold white title; every section opens with a **12pt coral capitals eyebrow sitting directly on top of a 24pt bold white title**. That pair is the most repeated mark in the system. Supporting text is 13–16pt regular grey.

Controls are **bare white glyphs** — a chevron, a plus, a gear — placed straight on the graphite with no boxes, outlines or filled buttons behind them. When a control needs a seat it gets a 40pt circle one step lighter than the page (`#2E313A`) with a coral glyph inside. Grouping is done by **wells**: 22pt-radius panels that are *darker* than the page (`#1B1C21`), so cards read as recesses cut into the surface instead of sheets floating over it. Nothing has a shadow except one hero square.

Against this restraint there is one loud move: the **wash**, a diagonal gradient from coral `#FA5F62` to rose `#F12E5C`, carrying white type. It appears in one region per screen — a panel, a bottom sheet, or a tight grid of tiles — and it means "this is what comes next". A screen without a wash still reads as the style; a screen with two has lost it.

**Key Characteristics:**
- Flat graphite ground `#22252C`; wells `#1B1C21` are darker than the ground, radius 22, no border, no shadow
- The square is the unit of content: radius 6–10 squares at 56 / 108 / 128 / 300pt; never circles for content, never large radii on pictures
- Coral capitals eyebrow (12pt semibold, +0.9 tracking, `#F7604F`) directly above a bold white title — on every section
- One warm accent used two ways: coral as *ink* (eyebrows, small glyphs, the live number, thin progress lines, chart bars) and the coral→rose wash as *surface* (one region per screen, white type)
- Floating capsule tab bar; selected tab is coral inside a lighter pill

## 2. Color Palette & Roles

### Accent (one warm family, two uses)
- **Coral ink** (`#F7604F`): eyebrows, the glyph inside a disc, the one in-progress number in a list, progress-line fill, chart bars, the selected tab, text buttons. Always small or thin. Never a large flat fill, never a button background.
- **Wash** (`#FA5F62 → #F12E5C`, top-left to bottom-right): the only saturated surface. Panels, the bottom sheet, wash tiles, the primary button, the floating action button. If the platform cannot draw a gradient, use flat `#F6475F`.
- **On-wash text**: `#FFFFFF` for titles; white at 88–92% for second lines and eyebrows. Coral ink is never placed on the wash.

### Canvas & Surfaces (Dark — the lead appearance)
- **Ground** (`#22252C`): every screen, edge to edge, behind the status bar and the home indicator.
- **Well** (`#1B1C21`): grouped cards. Darker than the ground on purpose.
- **Lift** (`#2E313A`): discs, progress and chart tracks, zero-value chart stubs, the selected tab pill, input fields, secondary buttons. The only surface lighter than the ground.
- **Hairline** (`#32353E`): 1pt dividers.

### Canvas & Surfaces (Light)
Ground `#F2F2F4`, well `#FFFFFF`, lift `#E6E6EA`, hairline `#DCDCE1`; coral and the wash unchanged. Design dark first.

### Text
- **Ink** (`#FFFFFF` dark / `#16171B` light): titles, names, figures, control glyphs, the peak bar of a chart.
- **Ink 2** (`#9C9EA7` / `#6B6D75`): by-lines, supporting lines, trailing values, finished items.
- **Ink 3** (`#6B6E78` / `#9B9DA6`): chart axis labels, row index numbers, placeholders.

### Content Colour (belongs to the squares, not the UI)
Every hue other than coral lives inside a square. When the product has pictures (covers, photos, artwork), the squares are those pictures. When it has none (categories, accounts, habits, files), each square is a **colour tile**: a flat deep fill with a cream `#F1E6D2` glyph or one or two letters. Use this tile set, assigned per item and kept stable: navy `#1F3B63`, moss `#2E5E4E`, plum `#4C2A59`, teal `#1E6F8C`, cocoa `#7A4A3C`, indigo `#3A3F73`, ochre `#B8893A` (dark `#2A2C33` glyph), oat `#E9E2CC` (dark glyph). They are a step duller than the wash on purpose. Tile colours never leave the square — no tinted text, bars or backgrounds in a category's colour.

### Semantic
- **Positive / done**: no green. Done is a grey `#9C9EA7` checkmark and a grey label; in progress is coral.
- **Negative / over limit**: rose `#F12E5C` as text or as a progress-line fill. Use only for true errors and overruns.
- **Scrim on pictures**: black at 48% for overlay discs; a clear→black 55% gradient on the lower half of a picture that carries white glyphs.

## 3. Typography Rules

### Font Family
- **Latin and digits**: the system grotesk — SF Pro (`-apple-system`, `system-ui`); Inter as the substitute elsewhere. One family, no serif, no rounded, no mono.
- **Chinese**: PingFang SC. SF Pro has no Chinese glyphs; set the weights the table gives and let PingFang SC resolve them (700 lands on Semibold, its heaviest — correct); lines that mix digits and Chinese share one weight. Eyebrows in Chinese are 12pt Medium, +1 tracking, coral, not uppercased (there is no case) and still sit directly above a bold title.
- **Digits**: tabular (`tabular-nums`) for any number that updates or sits in a column.

### Hierarchy

| Role | Size | Weight | Colour | Notes |
|------|------|--------|--------|-------|
| Hero figure | 54pt | 700 | ink | One per screen at most; tabular; a 16pt regular grey unit rides its baseline |
| Large title | 30pt | 700 | ink | Top of every tab-level screen |
| Stage title | 28pt | 700 | ink | Title of a full-screen focus page |
| Section title | 24pt | 700 | ink | Always under an eyebrow |
| Well title | 20pt | 700 | ink | First line inside a well; no eyebrow |
| Row title | 16pt | 500 | ink | List rows; 600 for the active row; 400 for plain index rows |
| Lead support | 16pt | 400 | ink 2 | The line under a stage title; the unit beside a hero figure |
| Tile name | 14–15pt | 500 | ink | Under a shelf square |
| Quiet control | 14–15pt | 500 | ink 2 | Compact nav title, period picker |
| Trailing value | 14pt | 400 (500 active) | ink 2 (coral active) | Right edge of a row; tabular |
| By-line | 13pt | 400 | ink 2 | Second line of rows and tiles |
| Measure caption | 13pt | 500 | ink / ink 2 | The two labels under a progress line |
| Eyebrow | 12pt | 600 | coral | CAPITALS, +0.9pt tracking |
| Chart label | 11pt | 500 | ink 3 | Axis ends; the peak caption is ink |

### Principles
- **Bold or quiet, nothing between.** Titles and figures are 700; everything they introduce is 400–500. For emphasis in supporting text use white instead of grey, not more weight.
- **The eyebrow is a label for what sits right under it.** Coral capitals go directly above a bold title (7–8pt gap), above a hero figure, above a small legend group, or as the first line of a wash panel (there in white). Never as badges, button labels or table headers.
- **Left-aligned by default.** Centre only two things: text under a shelf square, and text inside a wash tile.

## 4. Component Stylings

### Navigation

**Large-title header** (tab-level screens)
- 30pt bold title on the left, 6pt under the safe area, 20pt side inset. On the right, one or two bare white 20pt glyphs (medium stroke) 20pt apart, *or* a quiet picker: 15pt medium grey label + 12pt bold grey chevron-down.
- No bar background, no hairline under it; it scrolls with the content.

**Compact header** (pushed or presented screens)
- 44pt row, 24pt side inset. Leading bare white 19pt chevron (down for presented, left for pushed); optional centred 14pt medium grey context label; trailing one or two bare white 19pt glyphs 22pt apart.

**Tab bar**
- A floating capsule, not an edge-to-edge bar: 62pt tall, 22pt from each side, 8pt above the home-indicator area, fully rounded. Opaque fill `#262A33` (a hair lighter than the ground) with a 1pt `#3A3D47` edge. No shadow.
- 3–5 equal tabs. Each: a 22pt glyph over a 10pt medium label, 3pt apart. Unselected: white. Selected: coral `#F7604F` glyph and label inside a clearly lighter `#454953` capsule pill that fills that tab's slot (inset 4pt from the bar's edge). Use filled glyphs where the icon set has them; with a stroke-only set keep 2pt strokes unfilled.
- Content scrolls behind it; give scroll views ~110pt of bottom padding, and fade the last 120pt of the screen into the ground colour behind the bar so half-rows do not show around it.
- The example set shows it on tab-level screens and omits it on full-screen focus and detail pages. Follow that by default. If the product needs tabs on a detail page, draw exactly this bar — do not invent a second kind.

### Section Head
- Left: eyebrow, 7pt gap, 24pt bold title. Right, bottom-aligned with the title: either a **disc** (40pt circle `#2E313A`, 15pt bold coral glyph) or a 13pt medium grey count ("12 of 40"). 20pt side inset, 16–18pt above, 16pt below before a shelf or grid, 6–8pt before list rows.
- Use for every section on bare ground; the disc is that section's single action. Inside a well, use a 20pt bold well title with no eyebrow and no disc.
- Between two sections on bare ground: a 1pt hairline, inset 20pt from the left and running off the right edge, 18pt below the previous section.

### The Square (content unit)
- Picture or colour tile, always 1:1, continuous corners. Radius by size: 48–58pt → 6; 108pt → 7; 128pt mosaic → 8; 236–302pt staged → 10. No border, no shadow (the staged hero is the exception).
- Colour tiles: flat fill from the tile set, centred glyph at ~42% of the side, cream `#F1E6D2`, stroke 2. May carry a simple two-tone geometric (bands, a quarter block) behind the glyph; never a gradient.
- **Overlay disc**: a 34pt circle of black 48% centred on a 108pt square with a 14pt bold white glyph — the square's one action (add, play, open).
- Good for: anything with an identity — an item, a category, a collection. Not for: status icons or decoration; people's avatars, if needed, are squares too.

### Shelves

**Shelf tile** (side-scrolling row)
- 108pt square; name 14pt medium white, 9pt below, one line; by-line 13pt grey, 2pt below; both centred on the square's width. 14pt between tiles, 20pt leading inset; the last visible tile is cut by the screen edge to show the row scrolls.
- Good for: browsable sets of 5–20 peers (top items, recents, suggestions). Not for: actions, settings, or anything where the text is longer than the picture is wide.

**Mosaic tile** (a set of things)
- 128pt square made of four squares in a 2×2 grid with 2pt gaps, the whole clipped to radius 8. Name 15pt medium and a 13pt grey note, *left*-aligned under it.
- Good for: collections, folders, bundles.

### Lists

**Thumb row**
- 56pt square (r6); 14pt gap; title 16pt medium white, by-line 13pt grey 4pt below; trailing bare white 17pt bold glyph in a 36pt hit area, or a 14pt grey value. 11pt vertical padding (row ≈ 78pt). Divider: 1pt hairline starting under the text (inset 70pt), not under the square; on bare ground it runs off the right screen edge, inside a well it stops at the padding. Rows sit on bare ground at 20pt inset, or inside a well.
- **With progress**: a 3pt capsule line under the by-line (4pt gap) — `#2E313A` track, coral fill, minimum fill 4pt — spanning the text column; trailing amounts sit outside it in a fixed-width column so lines compare. For shares, fill = share of the total.
- Good for: recent items, things in progress, transactions, search results. Trailing amounts: 16pt medium white, tabular, right-aligned, replace the glyph.

**Index row** (plain, no picture)
- 15pt medium index number in ink 3, fixed 16pt column; 14pt gap; name 16pt regular white; trailing 14pt grey value. 14pt vertical padding (row ≈ 48pt). Hairline inset 30pt.
- States: **active** — index coral, name 600, trailing value coral 500 ("34 / 120"); **done** — name grey, trailing 13pt bold grey checkmark; **upcoming** — as default. One active row per list.
- Good for: steps, chapters, ranked lists, settings-like rows. Without numbers, drop the index column and inset the hairline 0.

**Legend dots**
- 22pt circle of the content colour with a 1pt white-14% inner stroke; 9pt gap; 14pt medium name over 12pt grey amount. Laid out in a row, 18pt apart, under a lone eyebrow.
- The only circles that carry content colour. Good for: a 2–4 item breakdown key, colour options.

### Data

**Hero figure**
- Eyebrow; 2pt below, a 54pt bold tabular number; on the same baseline 10pt to the right, a 16pt regular grey phrase ("in 18 sessions"). Sits on bare ground at 20pt inset, 24pt under the header. Currency symbols are part of the 54pt figure.
- Good for: the single number the screen is about. Do not box it in a well, do not colour it coral, do not centre it.
- **Secondary figures** (today, this week, an average): 20pt bold white, tabular, right-aligned on a well's title row, or as a pair of 20pt figures each over a 13pt grey label. Never a second 54pt number.

**Bar chart**
- 96pt tall plot directly under the hero figure (16pt gap), on bare ground. Bars are capsules, 3pt apart, bottom-aligned, coral. **The peak bar is white** and is the only one captioned. Zero values are 3pt-tall `#2E313A` stubs; periods that have not happened yet are the same stubs at 45% opacity. Minimum bar height 6pt.
- Axis: a 22pt left column with the max value at the top and `0` at the bottom, 11pt medium ink 3, right-aligned. Below the plot (8pt): first and last period labels in ink 3 at the two ends, and the peak's caption ("Sun 15 · 410") in white, centred on the plot. No gridlines, no axis strokes, no legend.
- With 30 bars each is ~8pt wide. With 7–12 bars, cap the width at 12pt and let the gaps grow; never draw fat pills.
- Good for: one series over time. For a second series use white 35% bars, not a new hue.

**Progress line**
- A capsule track `#2E313A` with a coral fill: 3pt tall inside rows, 4pt tall when it is the screen's main measure (there the fill may be the wash gradient; a line this thin does not count as the screen's wash region). Under a 4pt line, 9pt below, two 13pt medium captions: left in white ("Day 12"), right in grey ("18 to go").
- Good for: progress, budgets, quotas, shares of a whole. Draw shares and breakdowns as thumb rows with progress lines, not as pies. If a ring is unavoidable: 10pt stroke, `#2E313A` track, coral arc, bold white numeral inside, one per screen.

### Wells and the Wash

**Well**
- `#1B1C21`, radius 22, 16pt padding, 20pt side margin; 26pt above the first well, 14pt between wells. First line: a 20pt bold title; 14pt below, the content — a wash-tile grid, a **four-square row** (four equal squares filling the width, 10pt gaps, radius 6, each with a centred 12pt medium name 7pt below), index rows, or a compact chart.
- Good for: secondary groups on a screen whose top is open ground. Do not put the hero figure, the large title, or a whole screen inside wells; do not nest wells; do not give wells borders or shadows.

**Split card** (item summary)
- A 172pt-tall well clipped to radius 22. Left: a 172pt square flush to the card's top, left and bottom edges (its own corners are cut by the card). The square's lower half carries a clear→black 55% gradient and a row of white glyphs, 30pt apart, 16pt from the bottom. Right, 16pt padding: eyebrow, 13pt grey context line, 19pt bold title, 14pt grey by-line; pinned to the bottom, a hairline and a pair of 13pt medium captions (white left, grey right).
- Good for: the header of a detail page.

**Wash panel**
- Radius 22, 18pt padding, 20pt side margin, wash fill. First line: an eyebrow in white 92%. Then, 14pt below and 14pt apart, one to three rows: 58pt square (r6; a picture, or the oat tile with a dark glyph — deep tiles sink into the wash); 13pt gap; 17pt semibold white title, then one or two 13.5pt lines in white 92%.
- Good for: what comes next — the upcoming item, the suggested action, the bill due, the next lesson. Not for: long lists, forms, or neutral information.

**Wash sheet** (bottom-docked variant)
- Full-width, top corners radius 28, flush with the bottom edge and extending under the home indicator; 24pt side padding. A 36×4pt white-55% grabber 9pt from the top; eyebrow in white 90%; one row (48pt square, 17pt semibold title, 14pt white-88% line, trailing 18pt white glyph). About 116pt tall above the home indicator.
- Used on full-screen focus pages in place of a tab bar; never together with one.

**Wash tiles**
- A two-column grid, 8pt gaps, inside a well. Each tile 76pt tall, radius 12, its own wash gradient; centred white 14pt semibold title and an 11.5pt white-90% note of up to two lines, 4pt apart, 10pt side padding.
- Counts as one wash region however many tiles it has (4 or 6 is right; 2 looks lost, 8 is a wall).
- Good for: highlights, records, short facts. As **action tiles** (quick add, shortcuts): one row of 3–4 equal tiles, 8pt gaps, 76pt tall, a 20pt white glyph, 7pt above a 13pt semibold white label. Not for: navigation that already lives in the tab bar.

### Buttons

- **Bare glyph** (default control): white, 19–20pt in headers, 26pt for secondary and 40pt bold for the primary control of a focus page; 44pt hit area; no background. Filled glyph variants for transport-like controls.
- **Disc**: 40pt `#2E313A` circle, 15pt bold coral glyph. Section actions, small stand-alone actions.
- **Primary button** (when a labelled button is truly needed — confirm, save, pay): 50pt tall, radius 12, wash fill, 16pt semibold white label, full width minus side margins. It is that screen's wash region; do not add a wash panel beside it.
- **Secondary button**: same shape, `#2E313A` fill, white label.
- **Text button**: 15pt medium coral, no background.
- **Floating action button** (not in the example screens; draw it this way when asked): 56pt circle, wash fill, 24pt bold white plus, 20pt from the trailing edge and 14pt above the tab bar; it may take the hero shadow at half strength. With a FAB present, keep any other wash region in the upper two-thirds of the screen so the two never sit side by side.

### Chips, Fields and Small Controls
- **Filter chips / segmented choice**: 32pt capsules in a row, 8pt apart. Unselected: no fill, 13pt medium grey label. Selected: `#2E313A` fill, coral 13pt semibold label — the same logic as the tab bar.
- **Tag** (status on a row): 12pt medium grey text after a middle dot; avoid boxed badges. A count badge is a 18pt coral circle with an 11pt bold white numeral.
- **Search / text field**: 44pt tall, `#2E313A` fill, radius 12, 16pt grey leading glyph, 15pt text, placeholder in ink 3. Focus: 1pt coral edge.
- **Switch**: track `#2E313A`, on-state coral, white knob. **Checkbox**: 22pt circle, 1.5pt `#6B6E78` edge; checked = `#2E313A` fill, white check.

### The Stage (signature focus page)
- One square, about 69% of the screen width (302pt at 440, 268pt at 393), radius 10, centred in open graphite, carrying the system's only shadow (black 42%, blur 26, y 18). Its neighbours — 78% of its size, 32% opacity — peek past both screen edges, implying a swipe without drawing arrows.
- Below, at 50pt side inset: eyebrow, 28pt bold title (8pt gap), 16pt grey line (4pt gap); 22pt lower a 4pt progress line with its two captions; 22pt lower the controls: three bare white glyphs, evenly spaced, 26 / 40 bold / 26.
- Good for: now-playing, current task, active session, a single product. The empty graphite around the square is part of the design; do not fill it.

## 5. Layout Principles

### Spacing System
- Side inset: 20pt on scrolling screens, 24pt for compact headers and sheets, 50pt for the text block of a stage.
- Shelf gap 14pt; grid gap 8pt; well padding 16pt; well-to-well 14pt.

### Screen Types (pick the nearest; blocks may be reordered, and a wash-tile grid and a wash panel are interchangeable)
- **Shelf home**: large-title header → two or three sections (section head + side-scrolling shelf), hairlines between → a section of thumb rows. Dense, colourful, no wash needed.
- **Summary**: large-title header with a period picker → hero figure + bar chart on bare ground → wells (a wash-tile grid of highlights; a row of four squares for the top items; index or thumb rows).
- **Focus (stage)**: compact header → staged square → title block, progress, bare controls → wash sheet.
- **Detail**: compact header → split card → wash panel → section head + index rows → eyebrow + legend dots.

### Composing a Typical Home (summary number + small chart + quick actions + recent list + tabs)
Top to bottom, on bare ground unless noted:
1. **Large-title header** — title left, one or two bare glyphs or the period picker right.
2. **Hero figure**, 24pt below — eyebrow, the 54pt number, its grey unit phrase.
3. **The small measure**, 16–22pt below — *either* a 4pt progress line with two captions (budgets, goals) *or* a 64–96pt bar chart (activity over days). Not both at full size; if both matter, the progress line goes here and the chart moves into a well lower down.
4. **Quick actions**, 26pt below — a well titled in 20pt bold (a secondary figure such as today's total rides the right end of that title row), holding one row of 3–4 **action tiles** in the wash. This is the screen's wash region. (If the product has a single "next" item instead — a bill due, a session to resume — use a wash panel here and make the quick actions a row of four 48pt discs with 12pt grey labels.)
5. **Recent list**, 22pt below — a section head (eyebrow + 24pt title + disc or count), then 3–5 thumb rows whose squares are pictures or colour tiles, trailing amounts or glyphs, hairlines inset 70pt. Let the last row run under the tab bar.
6. **Floating capsule tab bar.**

The first screenful should show: one title, one eyebrow-over-figure, one wash region, at least three squares, and the tab bar. If the screen has no squares at all it will look like a generic dark dashboard — give list rows colour tiles, and where the product has peers worth browsing (categories, accounts, collections, people's work) show them once as a shelf or a four-square row, larger than row thumbs.

### Whitespace Philosophy
- **Open ground at the top, wells lower down.** The header and the main figure or shelf sit on bare graphite; containers start below them.
- **Edges are alive.** Shelves and section hairlines run off the right edge; not everything is boxed inside the margins.

### Border Radius Scale
- 6pt: row thumbnails; 7–8pt: shelf and mosaic squares; 10pt: staged square; 12pt: wash tiles, buttons, fields; 22pt: wells, wash panels, split cards; 28pt: top corners of the wash sheet; full: discs, progress lines, chart bars, chips, tab bar.
- The rule underneath: **content squares stay tight (≤10), containers go wide (22)**.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Recessed | `#1B1C21` fill, no shadow | Wells, split cards |
| Ground | `#22252C` | Everything by default |
| Lifted | `#2E313A` fill, no shadow | Discs, tracks, fields, selected pills |
| Staged | `rgba(0,0,0,0.42)` blur 26, y 18 | The one hero square of a focus page |
| Overlay | `#262A33` fill, 1pt `#3A3D47` edge | Tab bar, menus, toasts |

Depth is told by value, not by shadow: darker means recessed, lighter means touchable.

## 7. Do's and Don'ts

### Do
- Paint the whole screen flat graphite `#22252C` and make wells darker (`#1B1C21`), radius 22
- Put a coral capitals eyebrow directly above every bold section title
- Build content out of small-radius squares, and give picture-less items colour tiles
- Keep coral small and thin as ink; keep the wash to one region per screen with white type
- Use bare white glyphs for controls and 40pt `#2E313A` discs with coral glyphs for seated actions

### Don't
- Don't introduce a second accent hue (no green for success, no blue links); other colours stay inside squares
- Don't use the wash in two separate regions of one screen, or coral ink on the wash
- Don't fill buttons, cards or chart areas with flat coral
- Don't outline or box controls; don't add shadows or borders to tiles, wells or rows
- Don't put a gradient, texture or pure black on the ground
- Don't crop content into circles or give pictures large radii

### Example-set habits (follow by default, break when the product needs it)
- Focus and detail pages show no tab bar and use the wash sheet or panel instead. Needs tabs there? Use the capsule tab bar as specified and turn the wash sheet into a wash panel in the scroll.
- The shelf home has no wash at all. A home that needs a call to action gets a wash panel or action tiles.
- There are no labelled buttons in the example set; draw the primary/secondary buttons above when a form or confirmation requires one.
- Each section head has a disc. If a section has no action, use a grey count or leave the right side empty — do not add a decorative disc.
- Charts show one month as 30 bars. Other ranges and chart kinds follow "capsules and thin lines, coral plus one white peak".

## 8. Responsive Behavior

### Device Sizes
- 375pt: side inset 18pt; staged square 252pt; shelf square 100pt; hero figure 48pt.
- 393–402pt: staged square 268pt; split-card square 160pt; everything else as specified.

### Safe Area Handling
- Top: ground runs behind the status bar; header starts 6–10pt under the safe area.
- Bottom: tab bar floats 8pt above the home-indicator area; the wash sheet extends under it.

## 9. Agent Prompt Guide

### Quick Color Reference
- Ground `#22252C`; Well (darker) `#1B1C21`; Lift `#2E313A`; Hairline `#32353E`
- Ink `#FFFFFF`; Ink 2 `#9C9EA7`; Ink 3 `#6B6E78`
- Coral ink `#F7604F`; Wash `#FA5F62 → #F12E5C` (135°), flat fallback `#F6475F`
- Colour tiles: `#1F3B63` `#2E5E4E` `#4C2A59` `#1E6F8C` `#7A4A3C` `#3A3F73` `#B8893A` `#E9E2CC`, cream glyph `#F1E6D2`

### Example Component Prompts
- "Tab bar: floating capsule 62pt tall, 22pt from the sides, opaque `#262A33` with a 1pt `#3A3D47` edge; four tabs with 22pt glyphs over 10pt medium labels, white; the selected tab coral inside a lighter `#454953` capsule pill."

### Iteration Guide
1. Ground is flat `#22252C`; wells are darker `#1B1C21` at radius 22 — if cards look lighter than the page, it is wrong
2. Every section title has a coral capitals eyebrow directly above it
3. Count the wash regions: zero or one per screen, white type on it
4. Coral ink is small — eyebrows, glyphs, one live number, thin lines, bars — never a filled block
5. Content is squares with radius 6–10; no pictures means colour tiles, where all other hues live
6. Controls are bare white glyphs or 40pt lift discs; no outlines, no shadows, no card borders
7. Bars and lines are capsules; the peak is white; no gridlines
8. The top of the screen is open ground; containers start lower; the tab bar is a floating capsule with a lighter pill
