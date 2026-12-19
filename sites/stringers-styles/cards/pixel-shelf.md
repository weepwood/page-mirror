# Pixel Shelf — "a dark cabinet where every item is drawn in tiny square pixels"
**Pick it when** a catalogue of physical objects gains from a playful picture for each one: inventories, collection builders, kit lists, matchers that show what can be made from what you have, reference shelves of objects.

- **Ground.** Dark-led: graphite `#262626`; raised rows `#302F30`; wells and the selected tile `#3F3F3F`; the sheet edge `#141413`. The light theme swaps graphite for pale stone `#ECEAE4` and keeps the sprites unchanged.
- **Text.** `#F2F2F2` / `#A0A0A0` / `#747777` on graphite; small links in cyan `#4FB8C9`.
- **Colour.** The interface is greyscale; colour arrives only through pixel sprites. Each item has a 24 × 24 sprite from one fixed 8-bit set: lime `#72B776`, cobalt `#347DAA`, sand `#D7CFB1`, umber `#947B52`, teal `#4F8F91`, dusk `#63504D`. Marks: mustard `#F2C230` for saved, rose `#E85D75` for liked and for a 4 pt stripe down the left edge of a pinned list, one blue `#2D7FF9` key for create. Small square swatches after a title show which parts are already in hand.
- **Type.** A plain system grotesk: Semibold 17 titles, Regular 13 detail, tabular counters. A blocky bitmap face appears only inside pixel scenes. Chinese: PingFang SC Semibold titles, Regular detail; never a bitmap Chinese face.
- **Shape & depth.** Rows are flat, split by 1 pt `#3A3A3A` lines. Sprite tiles are 56 pt squares, r6, four to a row. A detail header is a full-width pixel diorama, 200 pt tall, scaled with hard edges. Colour chips are r8 rectangles. No shadows, no blur.
- **Emphasis device.** (1) The sprite: every item, in lists and grids, starts with its own pixel art at the left. (2) The pixel diorama above a detail page. (3) The cabinet view: items stand on lit shelves, and owned ones glow.
- **Never.** Smooth line icons beside sprites; anti-aliased scaling; gradients in the chrome; more than one blue key; pastel pages.
