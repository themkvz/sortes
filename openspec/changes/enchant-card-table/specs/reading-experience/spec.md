## ADDED Requirements

### Requirement: Reflect reading progress on the table

A decorative astrolabe behind the spread SHALL have one section per configured position. Each section SHALL be lit while its position holds a card, and the whole astrolabe SHALL be lit when the reading is complete. The astrolabe SHALL NOT disclose card identity or be the only indication of progress.

#### Scenario: Light a section per placed card

- **WHEN** a visitor places a card in a position
- **THEN** only the sections of positions holding a card are lit
- **AND** part of each section is in view at every supported width, not covered by a card
- **AND** the same progress remains available as text

#### Scenario: Light the whole astrolabe on completion

- **WHEN** the third card is revealed
- **THEN** the whole astrolabe is lit
- **AND WHEN** the visitor activates `Ask again`
- **THEN** no section is lit

#### Scenario: Show progress without a transition

- **WHEN** a reading is restored or a shared reading is opened
- **THEN** its current sections, or the completed astrolabe, are lit from the first render

#### Scenario: Keep the astrolabe still

- **WHEN** reduced motion is requested
- **THEN** the astrolabe does not turn and its lit sections still update

### Requirement: Keep the idle spread visible

While idle, the three empty positions SHALL remain visible with their labels, and guidance to ask a question first SHALL appear without covering them. Activating the idle spread with a pointer SHALL focus the question input.

#### Scenario: View the idle spread

- **WHEN** a visitor opens the board without a reading in progress
- **THEN** three labeled empty positions and the guidance are readable without overlapping
- **AND** clicking the guidance or a position focuses the question input

## MODIFIED Requirements

### Requirement: Preserve the reference deck composition

At desktop widths that fit the reference deck, the nine face-down choices SHALL appear as compact portrait cards in a centered row with the reference's shallow vertical stagger and spacing, tilted into a shallow fan, without stretching to fill wide tracks. Hover and ambient motion SHALL move only the card surface and SHALL NOT move its hit area. At phone and intermediate widths they SHALL form a compact three-by-three arrangement with distinct, non-overlapping hit areas. The approved shared-back artwork SHALL retain its proportions without cropping. The idle deck SHALL appear inactive; during choosing, the nine identities and ordinal labels SHALL stay stable; a picked choice SHALL leave the deck after a short exit, and the remaining choices SHALL close the gap without changing their order. Visual offsets SHALL NOT change document order, obscure focus, expose card identities, cause horizontal overflow, or prevent a primary-mouse drag from starting on its visible source.

#### Scenario: Show the desktop deck

- **WHEN** a visitor views the idle or choosing board at a 1440 CSS pixel viewport
- **THEN** the deck shows nine compact portrait cards with a centered, shallow stagger traceable to the desktop reference and a slight outward tilt
- **AND** starting and making choices retain the same ordinal arrangement rather than stretching or reordering the cards

#### Scenario: Condense the deck without shrinking hit targets

- **WHEN** the board is viewed at 390 or 320 CSS pixels or crosses between compact and desktop layouts
- **THEN** the deck remains usable without overlap or horizontal scrolling, with hit areas at least 48 by 48 CSS pixels
- **AND** the three-by-three compact layout preserves the back artwork and choice order
