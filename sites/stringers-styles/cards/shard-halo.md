---
version: alpha
name: Shard Halo
description: "A dark-stage mobile style: a flat matte-black stage, warm cream cards for anything you read, huge white compressed numerals, tiny monospaced caps labels, flat paper shards fanning in from the edges, and matte physical keys with a visible side wall. One signal yellow marks the main key and whatever is 'now'."
colors:
  primary: "#F8B830"
  primary-deep: "#D9961A"
  shard-coral: "#F88078"
  shard-blue: "#3070E8"
  stage: "#1F1F1F"
  pit: "#121212"
  on-stage: "#FFFFFF"
  on-stage-secondary: "#A9A49B"
  on-stage-tertiary: "#77726A"
  cream: "#F8F0D8"
  cream-low: "#EFE5C8"
  groove: "#E4D8B8"
  ink: "#1F1F1F"
  ink-secondary: "#8C7F68"
  ink-tertiary: "#B3A68B"
  tile: "#191919"
typography:
  numeral-hero: { fontFamily: SF Pro Compressed, fontSize: 128px, fontWeight: 900, lineHeight: 0.9 }
  numeral-row: { fontFamily: SF Pro Compressed, fontSize: 40px, fontWeight: 900, lineHeight: 0.9 }
  screen-title: { fontFamily: SF Pro, fontSize: 30px, fontWeight: 700, lineHeight: 1.1 }
  card-title: { fontFamily: SF Pro, fontSize: 14.5px, fontWeight: 800, lineHeight: 1.2, letterSpacing: 1.1px }
  label-mono: { fontFamily: SF Mono, fontSize: 11px, fontWeight: 600, lineHeight: 1.2, letterSpacing: 1.3px }
rounded:
  tile: 9px
  key: 17px
  card: 18px
  card-lifted: 22px
  panel: 28px
  full: 9999px
spacing:
  text-margin: 28px
  card-margin: 24px
  panel-margin: 16px
  card-gap: 14px
---

# Design System: Shard Halo (iOS)

Dimensions are iOS points on a 402pt-wide phone (front-matter `px` = pt). This file describes a *style*. The reference app happens to be a tally counter; its screens, labels and numbers are only examples. Carry the treatment to any product.

Rules come in two strengths. **Hard rules** define the style (colours, type voices, radii, the depth grammar) and are written as must / never. **Reference habits** are what the reference screens happened to do: prefer them, but when the product needs something else, draw it with the recipes given here. Never leave out something the product needs because the reference lacked it.

## 1. Visual Theme & Atmosphere

Shard Halo is a small theatre. The screen is a flat, matte, near-black **stage** (`#1F1F1F`), with no gradient, vignette or texture. Three kinds of things appear on it, and the contrast between them is the whole style:

1. **Flat paper.** Long tapering **shards** in white, yellow, coral and blue fan in from an edge or burst out from behind the main object, like cut paper thrown across the stage. They are flat decoration and never touch text.
2. **Cream cards.** Anything you read in rows (lists, charts, facts) sits on warm cream (`#F8F0D8`) cards with soft drop shadows, like index cards under a spotlight. Text on them is near-black ink.
3. **Matte solids.** The few things you press, plus the hero object and chart bars, are physical: extruded matte slabs with a visible side wall, lit from the top-left, with no gloss.

Over this sits loud, simple type: a **huge white compressed numeral** (120–150pt) that answers "how much / how many / what now", surrounded by tiny **monospaced caps labels** in warm grey. Card titles are heavy tracked caps. One signal yellow (`#F8B830`) marks the main key and whatever is "now": today, the delta, the progress.

The mood is tactile, punchy and playful: a well-made gadget on a black table.

**Key Characteristics:**
- Flat matte stage `#1F1F1F` edge to edge; reading surfaces are cream `#F8F0D8` cards with a soft black drop shadow
- A hero numeral on summary and detail screens: compressed, weight 900, white, 120–150pt, top-left
- One signal yellow for the single main key and for "now" marks; coral and blue exist only as one small shard each
- Flat paper shards: tapered, blunt-cut, uneven, 3–5 per burst, never behind text
- Pressable things are matte keys with a side wall, standing in a darker pit; cards have only their shadow

## 2. Color Palette & Roles

### Signal (hard rules)
- **Signal Yellow** (`#F8B830`; deep variant `#D9961A` on cream): at most one yellow key per screen, plus small "now" marks: the today underline, a `+N` delta line, a progress slab, the current chart block, the halo ring. Never a card fill, a background band or body text. A screen with no primary action has no yellow key; that is fine.
- **Shard Coral** (`#F88078`) and **Shard Blue** (`#3070E8`): only as shards, one small one each per burst. Never on text, icons, buttons, charts or states.

### Stage
- **Stage** (`#1F1F1F`): every screen's background, behind the status bar and home indicator, in light and dark appearance alike.
- **Pit** (`#121212`): the recess under keys, progress grooves and input fields on the stage.
- **White** (`#FFFFFF`): hero numerals, titles on the stage, white shards, small discs.
- **Fog** (`#A9A49B`): secondary sentences on the stage. **Smoke** (`#77726A`): mono labels, captions, inactive tabs, outline rings.

### Cream surfaces
- **Cream** (`#F8F0D8`): cards and panels; optional vertical gradient `#FBF5E3` → `#F5ECD1`.
- **Cream Low** (`#EFE5C8`): the floor band of a chart panel. **Groove** (`#E4D8B8`): progress tracks and 1pt dividers on cream.
- **Ink** (`#1F1F1F`): titles, numerals and values on cream. **Ink 2** (`#8C7F68`): sublines and mono labels. **Ink 3** (`#B3A68B`): timestamps.
- **Tile** (`#191919`): the black rounded square behind a white icon on cream.

### Matte materials (keys and solids)
| Material | Face (top-left → bottom-right) | Wall | Pressed | Used for |
|---|---|---|---|---|
| Gold | `#FBC548` → `#F5B32A` | `#B8820F` | `#E3A421` | The one main key; the current chart block |
| Bone | `#FCF6E3` → `#F3E9CD` | `#A89A72` | `#E4D9BB` | Secondary and icon keys |
| Charcoal | `#544F4A` → `#413D39` | `#0B0A0A` | n/a | The hero token; resting chart blocks |

A flat mid-tone face (`#F8BC3A`, `#F8F0D8`, `#4A4541`) is fine where gradients are awkward.

### Semantic
- No green or red. Positive change is yellow mono text (`+58 ON LAST WEEK`); neutral or negative change is white or Smoke. Errors are a white sentence plus a Smoke mono label; destructive actions are bone keys with a plain label.

## 3. Typography Rules

### Font Family
- **Compressed** (numerals and tall names): the system font at compressed width, weight 900 (`.system(size:, weight: .black).width(.compressed)`). In React Native or on the web, bundle a heavy condensed face: `Anton` (set no `fontWeight`; it is already black), else `Bebas Neue`, `Oswald` 700 or `Impact`; failing those, the system font at 900 with `scaleX: 0.72`. Never a regular-width bold. Sizes here assume a cap height of 0.72 × font size; with a substitute, match the cap height (a 128pt hero has 92pt-tall digits) and set line height to 1.0 × size.
- **Grotesk** (titles, sublines, values): the system font, default width.
- **Mono** (small labels): `SF Mono` / `Menlo` / `ui-monospace`, always uppercase, always tracked.
- **Chinese**: none of these voices has Chinese glyphs. Set Chinese in `PingFang SC`: Semibold for titles and key labels (keep +1pt tracking; there is no uppercase), Regular for sublines, Medium at 10.5–11.5pt with +1pt tracking where a Latin mono label would go, in the same colours. Keep digits, units, times and short codes (`27°`, `14:00`, `KM`, `+3`) in the Latin voices: compressed for big values, mono inside mono labels, grotesk inside sublines. They carry the style. A Chinese screen name in the tall-name role is PingFang SC Semibold at about 0.6× the Latin size.

### Hierarchy

| Role | Font | Size | Weight | Tracking | Colour | Notes |
|------|------|------|--------|----------|--------|-------|
| Hero Numeral | Compressed | 122–150pt (128 default) | 900 | 0 | White | Line height ≈ 1.0 × size; lay it out in flow under the eyebrow. A small gap above the digits is fine, overlapping the eyebrow is not |
| Mid Numeral | Compressed | 56pt | 900 | 0 | White | Stat trio on the stage |
| Tall Name | Compressed | 50pt caps | 900 | +0.5pt | White | Name of the thing on its detail screen, 1–2 lines, 44pt leading |
| Row Numeral | Compressed | 40pt (66pt in the lifted card) | 900 | 0 | Ink | Trailing value of a card |
| Screen Title | Grotesk | 30pt | 700 | 0 | White | Sentence case, on list screens |
| Card Title | Grotesk | 14.5pt caps (18pt lifted) | 800 | +1.1pt | Ink | |
| Key Label | Grotesk | 16pt caps | 800 | +1.6pt | Ink | Label on the wide yellow key |
| Value | Grotesk | 15pt | 600 | 0 | Ink | Right side of a fact row |
| Subline | Grotesk | 13pt (14.5pt lifted) | 400 | 0 | Ink 2 | Sentence case |
| Timestamp | Grotesk | 11pt | 400 | 0 | Ink 3 | Top-right corner of a card |
| Mono Caption | Mono | 11.5–12pt caps | 700 | +1.4pt | White; Yellow for the delta | 2–3 lines beside the hero numeral |
| Mono Label | Mono | 10.5–11pt caps | 600–700 | +1.3pt | Smoke on stage, Ink 2 on cream | Eyebrows, chart headers, fact labels |
| Mono Note | Mono | 10–10.5pt caps | 500 | +1.6pt | Smoke | Centred footnotes, captions under keys |
| Micro Label | Mono | 9.5pt caps | 500 (700 current) | +0.6pt | Smoke (current White); on cream Ink 2 (current Ink) | Day labels, tab labels |

### Principles
- **Numbers shout, labels whisper.** The jump from a 128pt numeral to an 11pt mono label is the hierarchy. Almost nothing sits between 18pt and 40pt except the 30pt screen title.
- **Caps for names, sentence case for sentences.** Card titles, key labels and mono labels are uppercase; sublines and the screen title are sentence case.
- **Colour never carries hierarchy.** Yellow text is only the delta or "now" line.

## 4. Component Stylings

Each entry says what it looks like, what content belongs in it and what does not.

### Keys (everything pressable)

A key is two stacked copies of one shape: the **wall** in the wall colour, offset down-right by (0.42 × wall height, wall height), and the **face** on top. Under both, the **pit**: the wall copy grown 3–7pt on every side in `#121212`. No border, no gloss, no highlight. Resting keys throw one soft shadow (offset ≈ 0.9 × wall, blur ≈ 0.9 × wall, black 50%). Pressed: the face slides down-right until 1.5pt of wall shows, takes the pressed colour and loses its shadow. In CSS or React Native, a second View or a hard `box-shadow: 3px 7px 0 <wall>` does the job.

**Wide Yellow Key (primary action)**
- 56pt tall, 24pt side margins, 17pt radius, Gold, wall 7pt, pit 4pt
- Label: Key Label in Ink, centred, with an optional 14pt plus or glyph (3pt strokes) 10pt before the text
- The reference pins it 54pt above the bottom edge, with a centred Mono Note 26pt above it
- Holds the screen's single most important action: "new", "start", "save", "add". A second action is a bone key.

**Big Round Key (the action is the screen)**
- 196pt circle, Gold, wall 15pt, pit 7pt; a 96pt compressed Ink legend (`+1`, `GO`) centred on the face
- For screens whose whole purpose is one repeated press (count, start/stop, check in, record), with a key burst behind it. Skip it for forms and navigation.

**Round Bone Key (secondary and icon actions)**
- Icon size: 38pt circle, Bone, wall 5pt, pit 3pt, an Ink glyph ≈14pt with 2.2pt round strokes. Sits in the top corners (centre 76pt from the top, 40–46pt from the side): back, menu, more.
- Action size: 72pt circle, wall 8pt, a 34pt compressed legend or 23pt heavy glyph, a Mono Note centred 24pt below. Used in pairs or a row of 3–4 for quick actions (undo, reset, skip, share).
- A rectangular bone key (52pt tall, 17pt radius, wall 6pt, Key Label) is the secondary button beside or below a yellow key.

**Floating Action (when the product needs one).** The reference has none; its wide yellow key plays that role. If a list scrolls under a persistent add action, draw a 64pt round gold key (wall 7pt, pit 4pt, a 26pt Ink plus with 3pt strokes), 24pt from the right edge and 20pt above the tab bar. It is then that screen's yellow key.

### Cream Cards

**Card Row (the list item)**
- 354 × 92pt, 18pt continuous radius, 24pt side margins, 14pt between cards; cream gradient; shadow black 40%, blur 7, y +4
- Leading: a 40pt Tile (`#191919`, 9pt radius) with a white 22pt line glyph, centred 36pt from the card's left edge
- Card Title and Subline start 70pt from the left edge, centred as a pair, 21pt between their centres
- Top-right, 14pt from top and 16pt from right: Timestamp
- Bottom-right: Row Numeral (40pt compressed, Ink), right-aligned 16pt from the edge, baseline ≈15pt above the card bottom
- **Compact rows** for lists of 6 or more on one screen: 74pt tall, 36pt tile, 10pt gaps, a 34pt numeral vertically centred, and the timestamp moved into the subline so nothing collides
- **Holds** any object with a name, one line of context and one number: an account, a habit, a day's forecast, a workout. No number? Leave the corner empty or use a short value (`ON`, `7/7`). A second or third value goes in the subline. **Avoid** long text (use the fact card), more than two text lines, inline controls and chevrons.

**Lifted Card (the current / selected item)**
- 382 × 150pt, 22pt radius, 10pt side margins, so it is wider than its neighbours and overlaps the cards above and below by 6–8pt; shadow black 50%, blur 13, y +9. It stays at its own position in the list order.
- 50pt Tile centred 44pt from the left and 46pt from the top; an 18pt Card Title at 84pt from the left; two 14.5pt sublines under it, 20pt apart; Timestamp top-right; a 66pt numeral right-aligned 18pt from the edge
- Optional, when the item has a real ratio: a progress groove (see Progress) 20pt from the sides and bottom. Without one, the card is 118pt tall.
- **Holds** the one item that is active now: the open counter, today, the running timer, the next appointment. At most one per list. Its extra width and overlap say "selected"; never add a border or a yellow fill.

**Fact Card (label–value table)**
- 16pt side margins, 22pt radius, card shadow; rows 44pt, 22pt inner side padding
- Each row: Mono Label (10.5pt 700, Ink 2) left, Value (15pt 600, Ink) right; a 1pt Groove divider between rows, inset 22pt
- **Holds** settings, specifications, a details block: 2–6 short pairs.

**Plinth Chart (bars as blocks)**
- A cream panel, 16pt side margins, 28pt radius, flat `#F8F0D8`, no shadow. The bottom ≈19% is a Cream Low floor band: a wall meeting a floor
- Header 24pt from the top: Mono Labels left ("WHAT PER WHAT") and right (the peak or total), Ink 2
- Bars are **blocks** standing on the floor line: a 30pt-wide front face (`#403C39` → `#34312E`), a top face `#6C665F` and a right wall `#060606`, receding 11pt right and 9pt up (top = a 30 × 9pt bar with `skewX(-50deg)`, wall = an 11pt strip with `skewY(-39deg)`; without skew, a 5pt lighter top lip and a 5pt near-black right edge). Pitch 46pt for 7 bars.
- **The current block is Gold** (front `#F9BC38` → `#F3AE24`, top `#FFD877`, wall `#8A5E06`)
- An 11pt mono 700 Ink value 13pt above each block; a Micro Label under each on the floor band; the current label is Ink 700 with a 28 × 2.5pt `#D9961A` underline
- No axes, gridlines or legend. The full panel is ≈384pt tall with blocks up to 215pt; a compact one is 190–220pt with blocks up to 90pt; any height between works, with the floor band kept at ≈19%
- **Holds** 5–8 discrete values (a week, hours, categories). For 12+ values use 14pt blocks at 24pt pitch and label every third.

### Stage Elements (no container)

**Hero Block**
- Eyebrow: Mono Label (Smoke), 28pt from the left, ≈71pt from the top, with at least 14pt clear between it and the top of the digits
- Hero Numeral: White, left edge at 24pt, cap top ≈104pt from the top
- Captions: 2–3 Mono Caption lines (white; the last one Yellow for the delta), stacked under the numeral (first line 26pt below its baseline, 19pt pitch). They may instead sit to its right, bottom-aligned with the baseline, when the numeral has three characters or fewer and no shard crosses that space. When the numeral is four or more characters wide, the corner burst fans upward only and stays above the digits
- **Holds** the one number the screen is about: a count, a balance, a temperature, minutes left. Units go in a mono caption, or as a compressed suffix at ≈45% size for `°` or `%`. A screen with no number uses a Tall Name; a list screen uses Count Disc + Title instead. Never invent a statistic.

**Tall Name + Value (detail header)**
- Tall Name (up to two lines) on the left at 27pt; the Hero Numeral (122pt) right-aligned at 26pt on the same band
- Below: one 15pt regular Fog sentence left, a Mono Label right, then a progress groove

**Stat Trio**
- Three columns on the stage, left edges at 28 / 158 / 278pt: a Mid Numeral with a Mono Note 8pt below
- Holds 2–3 supporting figures (average, best, streak). Never boxed into tiles.

**Day Disc Row (a short series at a glance)**
- 7 slots at 48pt pitch, centred. A slot with a value is a white 34pt disc holding it in 12.5pt mono 700 Ink; an empty slot is a 32pt ring (1.5pt, Smoke) with an 8 × 2pt dash
- A Micro Label under each disc, 8pt below its edge; the current slot's label is White 700 with a 28 × 2.5pt Yellow underline 5pt below the label
- If each step also has a state (weather, mood, type), put a 16pt line glyph 8pt above each disc: Smoke, the current one White
- **Holds** any 5–7 step sequence with a small value each: weekdays, hours, sets. It is the style's lightest chart; use it where a plinth would be too heavy.

**Count Disc + Title (list header)**
- A 32pt white disc with a 17pt heavy Ink number, then the Screen Title 10pt to its right; a Mono Note under both at 28pt from the left
- Holds a list screen's name and count. Without a count, set the title alone.

**Progress**
- On the stage: a Pit groove 12pt tall, 6pt radius; the fill is a gold slab 10pt tall sitting 2.5pt proud with a 3.5pt wall below it
- On cream: a 10pt Groove (5pt radius) filled with Ink, with a 4pt Yellow dot at the end of the fill
- Pair it with the ratio in type ("3 OF 5"). If the product needs a ring, draw a 14pt Pit ring with a flat Yellow arc and a compressed numeral inside.

### Shards (decoration; form is a hard rule, placement is free)

- A shard is a flat, solid-colour quadrilateral: narrow at the root (2–12pt), wider at the far end (7–50pt), both ends cut straight. Length 60–300pt. No gradient, shadow, outline, transparency or rounded ends.
- A burst is 3–5 shards sharing one origin at clearly different angles, lengths and widths: one long white, one yellow, one small coral, one small blue. An evenly spaced starburst is wrong.
- **Corner burst (default).** Origin ≈44pt outside the right edge, level with the title block (y ≈ 92–106pt). Shards point left, fanning from 25° above horizontal to 12–20° below, entering from the edge: white ≈145pt visible and 30pt wide at the tip, yellow ≈105pt / 22pt, coral ≈65pt / 15pt, blue ≈75pt / 9pt. It fills the top-right corner beside the title, may run up under the status bar, and must end before any text and above the first card.
- **Key burst.** 5 shards radiating from behind a big round key, from its rim to 120pt out, left and right only.
- **Full burst.** Reserved for the Halo Stage.
- Shards sit behind everything, are clipped by the screen, and never pass behind text or cards. One burst per screen. If a bone key occupies the top-right, move the burst below it or drop it.
- React Native: an absolutely positioned trapezoid (`width: tipW, height: 0, borderBottomWidth: length, borderLeftWidth` = `borderRightWidth: (tipW − rootW) / 2`, side borders transparent), rotated.

### Halo Stage (the signature hero)

- A yellow disc 300pt across with a white disc 252pt across centred on it (a 24pt yellow ring), centred horizontally, its centre ≈55% down the screen. The white disc shades to `#DEDEDE` toward the lower right.
- On the disc: **one token**, the product's own symbol (a plus, a check, a play triangle, a drop) ≈116pt across, tilted −13°, extruded in Charcoal 14pt right and 27pt down, with one soft cast shadow on the disc.
- Behind the ring, back to front: four white leaf shapes on the four diagonals (ellipses ≈204 × 68pt, long axis perpendicular to the diagonal, centred 172pt from the halo centre, so about 55pt of each shows beyond the ring); then a full burst of 6–7 shards drawn over the leaves, starting at the ring and running to the screen edges (these may exceed 300pt), including one very wide yellow shard to the lower left and one tall white shard rising to the right of the hero numeral. Optionally one or two of the shards are stage-coloured, which reads as a cut through a leaf. Leaves are otherwise plain white: no stripes or hatching. On a halo screen the captions stack under the numeral.
- The reference uses it once, on its opening screen, between the hero block and a Day Disc Row. Use it when a screen is about a single object or state and carries at most two other blocks. On shorter screens or with three other blocks (not counting the tab bar), scale the whole group to 0.8 (240 / 200pt). A screen that also needs a list, a chart panel or quick actions gets a corner burst instead of a halo. Never two halos in one app flow.

### Navigation

**Top bar.** There is no bar surface. Pushed screens have 38pt round bone keys in the corners and a centred Mono Label between them; index screens start directly with the eyebrow.

**Tab bar (when the product needs one).** The reference has a single flow and no tabs. Most products need them, so draw them in the Day Disc Row's language:
- On the stage: no fill, no blur, no hairline; 64pt tall plus the bottom safe area; 3–5 equal slots
- Each slot: a 22pt line glyph (2pt stroke) with a Micro Label (Chinese: PingFang SC 10pt, Medium, Semibold when current) 6pt below
- Current tab: glyph and label White, label 700, with the 28 × 2.5pt Yellow underline 5pt below the label. Others: Smoke
- Content ends at least 16pt above it; a wide yellow key, if present, sits 20pt above it

**Chips / segmented choice.** Selected: a white pill (34pt tall, 14pt side padding) with an Ink mono label (11pt 700). Unselected: a 1.5pt Smoke ring with a Smoke label. Never yellow.

### Inputs
- **Field on the stage**: Pit fill, 52pt tall, 14pt radius, 16pt padding; 16pt 500 White text; Smoke placeholder; a Mono Label 8pt above. Focus: a 1.5pt White ring. On cream: Groove fill, 12pt radius, Ink text.

## 5. Layout Principles

### Spacing System
- Margins by element: text on the stage 28pt; cards and wide keys 24pt; panels and fact cards 16pt; the lifted card 10pt
- 14pt between card rows; 28–40pt between unrelated blocks on the stage
- The top block begins ≈71pt from the top; the last element ends ≈54pt above the bottom, or above the tab bar

### Screen Archetypes
1. **Stage**: eyebrow + hero numeral + captions → Halo Stage → Mono Note → Day Disc Row. The opening / "now" screen.
2. **Card list**: Count Disc + Title + Mono Note, corner burst → card rows with one lifted card → Mono Note → wide yellow key. No hero numeral.
3. **Summary**: eyebrow + hero numeral with captions to its right, corner burst → Plinth Chart → Stat Trio.
4. **Detail / action**: bone icon keys + centred Mono Label → Tall Name + Value → progress groove → big round key with key burst → two round bone keys with a yellow mono delta between them → Fact Card.

### A Typical Home Screen
"Summary number + small chart + quick actions + recent list + bottom tabs", top to bottom on an 852pt-tall screen:
1. **Eyebrow** (date or context) at 28pt, and the **corner burst** top-right
2. **Hero Numeral** (the summary figure) with 2 Mono Caption lines, the delta in Yellow
3. **Small chart**: a Day Disc Row for the last 7 days or hours, ≈24pt below the captions; or a compact Plinth Chart (≈200pt) if the chart is the point of the screen
4. **Quick actions**: a row of 3–4 round bone keys (56–64pt, wall 6pt) with Mono Notes under them, evenly spaced between the 28pt margins. If one is primary, make that one Gold, or use a wide yellow key
5. **Recent list**: a Mono Label ("RECENT", Smoke, 28pt from the left), then 2–3 compact card rows; the current one may be a lifted card
6. **Tab bar**

If it does not fit, drop decorative Mono Notes first (never the labels under keys), then the third card. Keep the hero numeral at 104pt or more. A home screen with less to show (a number, a short series, two or three figures) can use the Stage archetype with the halo instead.

### Whitespace Philosophy
- **The stage stays empty.** Black between blocks is the design; do not fill it with tiles, dividers or extra cards.
- **Cream is for rows; the stage is for single statements.** A lone number, name or note sits on the stage. Never put the hero numeral in a card.

### Border Radius Scale
- 9pt: icon tiles · 12–14pt: fields · 17pt: rectangular keys · 18pt: card rows · 22pt: lifted and fact cards · 28pt: chart panel · Full: discs, round keys, pills, grooves
- All corners are continuous. Only shards are sharp.

## 6. Depth & Elevation

Depth has exactly three levels, each owned by one kind of thing (hard rule):

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | Solid fill, no shadow, no outline | The stage, shards, leaf shapes, discs, tiles, text |
| Card | Cream fill + one soft drop shadow (black 40%, blur 7, y +4; lifted: black 50%, blur 13, y +9) | Card rows, lifted card, fact card. The chart panel has no shadow |
| Solid | A face plus a visible side wall, lit from the top-left; a pit or cast shadow beneath | Keys, the halo token, chart blocks, the progress slab |

**Shadow philosophy.** Shadows are plain black and soft. They say "this card floats above the stage" or "this key stands in its pit". No coloured glows, inner shadows, rim highlights, glass, blur or gloss. Solids look like painted wood or clay, never plastic or metal. Cards never get walls, and keys never go flat.

### Motion
- A key press is physical: the face travels its wall height in 80ms, springs back in 220ms and gives a rigid haptic

## 7. Do's and Don'ts

### Do
- Paint every screen `#1F1F1F` and put row content on cream cards with a soft black shadow
- Spend yellow on at most one key per screen plus small "now" marks
- Add one burst of unequal, tapered, flat shards per screen, away from text

### Don't
- Don't use a light or tinted background, gradients on the stage, or cards in any colour but cream
- Don't use coral or blue anywhere except one small shard each; don't add another hue (no green, red or purple states)
- Don't fill cards, bands or headers with yellow; don't put two yellow keys on one screen
- Don't add gloss, glass, blur, glows, borders on keys or cards, or gradients on shards
- Don't draw an even starburst, shards behind text, or shards with rounded or pointed ends
- Don't use system navigation bars, grouped lists or default tab bars; they bring grey materials and blue tints
- Don't strip a screen down to a number and a button because the reference screens are sparse; keep the product's content and style it

## 8. Responsive Behavior

| Device | Width | Key Changes |
|--------|-------|-------------|
| Small phones | 375pt | Hero numeral 112pt; halo 240 / 200pt; chart pitch 42pt |
| Standard | 390–402pt | Reference values; scale horizontal positions by width / 402 |
| Large | 430–440pt | Hero numeral up to 150pt; margins unchanged; cards widen |

## 9. Agent Prompt Guide

### Iteration Guide
1. The screen is flat `#1F1F1F`; anything in rows is on a cream card with a soft black shadow
2. A huge white compressed numeral at the top-left; small labels are mono caps in `#77726A`
3. Count the yellow: at most one key, plus small "now" marks. Coral and blue are one small shard each
4. Keys have a wall and a pit, cards only a shadow; one burst of 3–5 unequal, tapered, flat shards per screen, never behind text or cards
5. Tabs, floating actions and chips follow the recipes above; a missing recipe is no reason to leave something out
6. Chinese text is PingFang SC; digits and units stay in the compressed and mono voices
7. If the screen looks empty, add the product's real content as cards rather than more decoration; if it looks busy, remove shards before content
