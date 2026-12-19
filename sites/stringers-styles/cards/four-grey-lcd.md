# Four-Grey LCD — "a handheld screen with four greys and two lit pixels"
**Pick it when** the app is an instrument people play with their thumbs and read at a glance: step grids, pattern makers, counters, tally boards, device remotes, any tool whose controls all fit on one screen.

- **Ground.** Light-led: flat silver `#BFBFBF` edge to edge, no panels, no bars, no tinted safe area. Dark: true black `#000000`, identical layout. Work wells are grids of square cells in four greys: white `#FEFEFE` (set), pale `#DEDEDE`, mid `#AFAFAF`, and empty cells striped with 1 pt horizontal bars (`#FFFFFF` on silver, `#BFBFBF` on black).
- **Text.** Black `#000000` on silver, `#DBDBDB` on black; idle glyphs `#5A5A5A`. No other greys: position and boxing carry hierarchy.
- **Colour.** Exactly two lit pixels per screen: cyan `#00FFFF` (fills `#2BEFEF`) for the active selector and moving plots, amber `#FEBF00` for the present slot. A 3 × 3 dot glyph in red `#E0201C` may mark the grid toggle. All else is grey.
- **Type.** A bitmap face drawn on a 5 × 7 pixel grid, lowercase only, for labels, digits and letters (`a`–`h`, `1`–`8`); one size, about 22 pt, no anti-aliasing. Icons come from the same pixel grid. Chinese: PingFang SC Regular at that size, never bold, beside a pixel numeral.
- **Shape & depth.** All elements sit on an 8-column grid of 56 pt slots. The chosen slot gets a 1 pt square frame `#FFFFFF`; nothing is rounded. Plots are black bars on a silver well divided by 2 pt black rules `#121212`; envelopes are cyan stepped fills under a dotted black trace. No shadow, blur, gradient or radius.
- **Emphasis device.** (1) Rows of pixel glyphs with one boxed choice. (2) The striped cell well where filled cells turn white. (3) The two lit pixels, cyan and amber.
- **Never.** Smooth icons; anti-aliased type; bold; more than two hues; cards; a tab bar; rounded corners; cast shadows.
