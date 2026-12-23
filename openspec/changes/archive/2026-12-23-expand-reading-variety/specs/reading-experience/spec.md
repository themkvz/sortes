# Spec Delta

## MODIFIED Requirements

### Requirement: Provide a coherent illustrated front for every developer card

Each of the 22 cards in the active developer deck SHALL have its own distinct symbolic front illustration, associated with that card's stable identity. The set SHALL use a consistent engraved print style, portrait composition, and the existing card-back palette: evergreen, seafoam, parchment, and restrained amber. Each illustration SHALL relate to its card's existing theme and remain recognizable at its rendered mobile size. The artwork SHALL NOT contain baked-in names, descriptions, meanings, logos, or watermarks. The set SHALL use playful developer imagery rather than realistic occult scenes. Front artwork SHALL ship with the application and require no runtime generation or external image host.

#### Scenario: Cover the whole developer deck

- **WHEN** any of the 22 developer cards is individually revealed
- **THEN** its own illustration is available and corresponds to its stable card identity
- **AND** no card depends on another card's illustration as a placeholder

#### Scenario: Present a consistent visual set

- **WHEN** the illustrations are compared at desktop and narrow-screen display sizes
- **THEN** their palette, frame treatment, line weight, and composition form one engraved set that matches the shared card back
- **AND** their main motifs remain distinguishable without embedded text
