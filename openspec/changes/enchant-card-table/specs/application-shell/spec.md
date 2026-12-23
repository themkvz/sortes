## MODIFIED Requirements

### Requirement: Existing design is the visual source

The board SHALL follow the card-table hierarchy, palette, typography, spacing, and card proportions in `design/design.pen`, using `design/ui-ux-design.md` to interpret interaction intent. The desktop initial-reading frame, mobile board, and card-state samples SHALL be the visual reference. Branding and controls SHALL stay secondary to the spread and deck; the application SHALL NOT introduce a dashboard or marketing sections. The table around the cards SHALL extend the card artwork's engraved style and existing palette through a decorative astrolabe, engraved frames, light, and mist; these SHALL take precedence over the plain table, halo rings, and idle overlay in the mock. Decoration SHALL NOT reduce text contrast below the accessible foundation, intercept input, or carry information that is not also available as text. Existing functional contracts, including the single Ask / Surprise me action and manual reveal gates, SHALL take precedence over static mock copy or placeholder controls. Necessary responsive and accessibility adaptations SHALL be documented, including three compact phone cards with full-width interpretation blocks below them. Missing visual details SHALL be identified rather than represented as verified fidelity.

#### Scenario: Desktop and mobile design review

- **WHEN** the board is compared with the existing design at desktop and phone widths
- **THEN** its typography, colors, card proportions, spacing, composition, and state cues are traceable to the inspected design
- **AND** responsive, accessibility, and static-mock adaptations are recorded for review

#### Scenario: Decorated table stays out of the way

- **WHEN** the board or a shared reading is viewed at any supported width
- **THEN** the table decoration uses the card artwork's engraved style and palette, and is hidden from assistive technology
- **AND** it neither blocks a control nor causes horizontal scrolling
