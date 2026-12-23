# Proposal

## Why

Readings repeat quickly: the deck has 16 cards, one wording per card and position, 2 verdict templates and 5 surprise prompts. This change covers SOR-2 (more cards) and SOR-3 (more varied results) together, because both extend the same deck content, specs and tests.

## What Changes

- Grow the Developer Tarot deck from 16 to 22 cards, the size of the Major Arcana. New cards: The Flaky Test, The Memory Leak, The Race Condition, The Hotfix, The Off-by-One, The On-Call. Existing card IDs, names, descriptions and texts stay unchanged.
- Give each card two authored wordings per position instead of one.
- Grow verdict templates from 2 to 6 and surprise prompts from 5 to 12.
- Pick the template and each card's wording from the question and the card positions. The same question and cards still always give the same reading.
- Add one engraved front illustration for each new card, approved by the user before it ships.
- Keep the V1 share link format. Existing links still open with the same question and cards, but their meanings and verdict wording may change after this update and later content updates.

Not included: random wording for an identical reading, versioned or frozen link content, a deck picker, and changes to existing artwork.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `deck-content`: 22-card catalog, two wording variants per position, 12 prompts, 6 templates, and deck validity rules that no longer require exactly 16 cards.
- `reading-engine`: deterministic choice of meaning variants as well as the template; the engine accepts any valid deck size.
- `reading-experience`: the illustrated-front requirement covers 22 cards.
- `reading-sharing`: V1 links keep the question and cards, while their wording may change with content updates.

## Impact

- Code: `app/domain/tarot/deck.ts`, `reading.ts`, `decks/developer.ts`, and `app/actions/public/reading-spread.tsx`, which shows a card's meaning before the reading is complete.
- Tests: the pinned verdict in `reading.test.ts` and `share.test.ts`, deck catalog tests, and the reveal browser journey.
- Assets: six PNG sources in `design/card-fronts/` and six WebP files in `public/cards/developer/fronts/`.
- Docs: `README.md` and `design/card-fronts/README.md`.
- No new dependencies, routes, environment variables or stored data formats.
