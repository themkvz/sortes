# Tasks

## 1. Add wording variety to the existing 16 cards

- [x] 1.1 Change `Card.meanings` to a list of meanings per position, and add the second variant for the 16 existing cards, the 7 new prompts and the 4 new templates from `specs/deck-content/spec.md`. Update `developer.test.ts` to check two variants per position, 12 prompts, 6 templates, unchanged first variants, and that every template composes with every variant without placeholders or doubled punctuation. Verify with `bun test app/domain/tarot/decks`.
- [x] 1.2 Pick the template and variants from one hash as in design decision 2. Update the renamed-deck fixture to the new shape, pin the new golden verdict in `reading.test.ts` and `share.test.ts`, and keep the V1 token unchanged. Add a test that many questions with the same cards reach all 48 combinations. Verify with `bun test app/domain/tarot`.
- [x] 1.3 Make `reading-spread.tsx` take revealed card text from `interpret()` and stop exporting `interpretCard()`. Extend the existing reveal browser journey to check that a card's meaning is the same right after its reveal and after completion, for a reading that uses a second variant. Verify with `bun run test:browser`.
- [x] 1.4 Update the README text on deterministic verdicts to cover wording variants and the changed wording of old links. Verify it against `specs/reading-sharing/spec.md`.

## 2. Produce and approve artwork for the 6 new cards

- [x] 2.1 Get one portrait PNG per new card ID in `design/card-fronts/`, made with the recorded prompt template and the motifs in `design.md`. Verify that all six files exist, are portrait, and contain no text.
- [x] 2.2 Show the six images at full size and at 82 × 116 pixels next to existing cards, and get the user's explicit approval. Do not check this off without it.
- [x] 2.3 Export the approved images with the recorded `cwebp` command to `public/cards/developer/fronts/<card-id>.webp`. Add motifs, sizes and approval date to `design/card-fronts/README.md`. Verify that each file is 492 pixels wide and close in size to the existing ones.

## 3. Add the 6 new cards

- [x] 3.1 Append the six cards with both variants to `developer.ts`, after the existing 16. Update `developer.test.ts` to 22 cards and check that the original 16 IDs, names and descriptions are unchanged. Verify with `bun test app/domain/tarot app/assets.test.ts app/reading-state`.
- [x] 3.2 Add a share test that round-trips a reading containing a new card. Verify that it and the pinned V1 token test pass.
- [x] 3.3 Update the card counts in `README.md` from 16 to 22. Verify that no current doc outside `design/mvp-tech-design.md` and the OpenSpec archive still says 16 cards.

## 4. Check the whole change

- [x] 4.1 Inspect a live reading and a shared page that contain new cards at 1440, 390 and 320 pixels. Verify that the artwork loads, the longest new phrases wrap without clipping, and there is no horizontal scrolling.
- [x] 4.2 Run `bun run verify` and `openspec validate expand-reading-variety --strict`. Verify that both pass.

## Workflow follow-up

- Archive `restore-reading-after-refresh` first; it is complete and also changes `reading-experience`.
- Archive this change, then update SOR-2 and SOR-3 in Orbit after the user approves the tracker updates.
