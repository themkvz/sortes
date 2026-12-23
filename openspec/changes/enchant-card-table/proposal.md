## Why

The card artwork is rich and engraved, but the table around it is a nearly flat dark gradient. The halo rings are drawn at 4–5% opacity, a near-black box covers the idle spread, and the verdict is a plain parchment rectangle. The user asked for a more magical, fantastical look and approved the "enchanted table" direction: extend the cards' engraved style to the whole board.

## What Changes

- Replace the halo rings with a decorative engraved astrolabe lying on the table. One third of it lights with each placed card, and all of it turns amber when the reading completes.
- Remove the box over the idle spread. The three places stay visible as engraved outlines and the same guidance copy moves above them.
- Tilt the desktop deck into a shallow fan. Its cards float slightly and lift with a glow on hover, while each button's hit area stays still.
- On reveal, light spills from the turning card onto the table instead of a sheen crossing it.
- Give the verdict the cards' engraved frame and larger type.
- Add layered mist and a vignette to the table background, with fewer, more varied stars.
- Allow these effects in the specs, which currently rule out new artwork and unrelated decorative effects.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `application-shell`: Allow the engraved table treatment as a documented departure from `design/design.pen`.
- `reading-experience`: Define the astrolabe's progress behavior and the tilted desktop deck.

## Impact

- Board styles and components in `app/actions/public/`, the document background, and the shared-reading page, which shows the completed astrolabe.
- No new dependency, raster asset, route, copy, palette token, font, or reading rule. `design/design.pen` is not updated.
