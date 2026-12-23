## Context

See `proposal.md` for motivation and the delta specs for behavior. The palette, fonts, card artwork, copy, focus order, and reading rules stay as they are.

## Decisions

### Draw the astrolabe as inline SVG, flattened onto the table

A static outer element squashes the drawing vertically so it reads as lying on the table; an inner group turns slowly. The three arcs that report progress do not turn, so each keeps its place: Context upper left, Problem bottom, Advice upper right. Below 1024 px only the bottom of the dial is in view, so the three arcs sit there side by side in spread order. The dial fades out behind the heading and guide text. The arcs repeat what the guide text already says, so the drawing is hidden from assistive technology. Moon phases mark the dial because the deck's theme may change; developer symbols would tie the table to one deck.

### Keep hit areas still

Each deck button carries the fan tilt, so its hit area matches the visible card. The card surface is the button's `::before`, which floats and lifts on hover. The button never moves under the pointer. On phones the choices become portrait cards too, instead of a small card centered in a wide cell.

### One engraved frame for places and verdict

Empty places and the verdict share one frame component based on the card's double rule and corner leaves. `corner-shape: scoop` curves the rules inward where supported; other browsers show rounded corners.

### Move the idle guidance above the spread

Text over the middle place would collide with its label, and phone places are too narrow to hold it. The copy is unchanged, and clicking the idle spread still focuses the question.

## Risks

- Several slow loops run at once. They animate only transform and opacity, and stop under reduced motion.
- `design/design.pen` no longer matches the board background, idle spread, deck tilt, or verdict. The spec wins where they disagree.
