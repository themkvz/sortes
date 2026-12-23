# Design

## Context

See `proposal.md` for motivation. `interpret()` in `app/domain/tarot/reading.ts` hashes the question and card pairs with FNV-1a and picks a template with `hash % templates.length`. Each card holds one `CardMeaning` per position.

Card text is produced in two places: `interpret()` for completed and shared readings, and `interpretCard()` called directly by `reading-spread.tsx` for cards revealed before completion. Both must pick the same wording.

Share links and the sealed reading cookie store the question and card IDs, never the wording.

## Goals / Non-Goals

**Goals:** more variety from authored content; one place that decides the wording; no change to stored formats.

**Non-Goals:** storing variant numbers, freezing old content, a general content or weighting system, and runtime text generation.

## Decisions

### 1. A list of meanings per position

`Card.meanings` becomes `Readonly<Record<string, ReadonlyArray<CardMeaning>>>`. Text and summary fragment stay paired in one `CardMeaning`, so a meaning and the verdict cannot use different wordings. In `developer.ts`, each `CardSeed` position becomes a two-item tuple, and `toMeaning` is applied to each item. The current text is always the first item.

Alternative: separate lists of texts and fragments. Rejected, because they could drift apart.

### 2. One hash, split into independent choices

Take the existing hash once and split it like digits of a number: for each list length `n`, take `hash % n`, then continue with `Math.floor(hash / n)`. The order is the template first, then positions in spread order. The hash input stays as it is today.

This was checked with a script over 4,800 questions for one card set: all 48 combinations (6 templates × 2 × 2 × 2) appeared, each 90 to 114 times.

Alternative: hash again with the position ID added. Rejected after the same check: only 2 of the 8 variant combinations ever appeared. The lowest bit of FNV-1a depends only on the lowest bits of the input bytes, so the three choices always move together.

### 3. All wording goes through `interpret()`

`reading-spread.tsx` calls `interpret()` with the question and all placed pairs, then uses only the cards that are revealed. All three cards are placed before any reveal, so the input is complete. `reveal()` and the spread share one small helper that builds pairs from placements in spread order. `interpretCard()` is then internal to `reading.ts`.

The verdict stays out of the rendered output and the reading state until the third reveal, as today.

Alternative: store the chosen variants in the reading state. Rejected, because it would change the state and possibly the cookie format for a value that can be computed.

### 4. Keep `v: 1` for links and the saved reading

The user chose to let old link wording change. The payload schema stays the same, and its card list grows with the deck. Tests keep the pinned V1 token, still decode it to the same question and cards, and pin its new verdict: template 3 with variants 2, 1 and 2.

This answers the SOR-3 criterion about shared links with "the agreed behavior": question and cards are preserved, wording is not.

Alternative: a `v: 2` payload with variant numbers, which keeps the exact text. Offered and not chosen.

### 5. Artwork follows the existing process

Use the prompt template, reference image, palette and `cwebp` command recorded in `design/card-fronts/README.md`. Only the motif changes:

| Card ID | Motif |
| --- | --- |
| flaky-test | A balance scale whose two pans hold the same stone, tipping to one side. |
| memory-leak | An upright water jug with one large jagged crack in its side, water leaking from the crack into a row of bowls that are already full. |
| race-condition | Two runners reaching for the same single baton from opposite sides. |
| hotfix | A cracked pipe wrapped with a cloth bandage and a tight clamp. |
| off-by-one | A short picket fence whose rails end early, with one lone post standing clearly apart from it across a wide empty gap. |
| on-call | A hand bell on a bedside table beside a burning candle. |

The current set was made with an ImageGen tool that this Claude Code session does not have. The images can come from that tool in another session or from the user. The user approves the actual images before export.

### 6. Ship variety before cards

The variant work does not need artwork, so it goes first. The new cards are added only with approved images, because `app/assets.test.ts` requires a WebP file for every card.

## Risks / Trade-offs

- [Every existing link and pinned verdict changes wording] → Accepted by the user. Question, cards and positions stay the same and are covered by the pinned token.
- [A completed reading restored from the cookie across the deployment can show new wording] → Accepted. The cookie lasts at most 24 hours, and the reading stays valid.
- [Changing any list length later changes the wording of most readings] → Same accepted behavior. The spec states it, and the pinned verdict makes it visible in tests.
- [84 new phrases may read badly in some templates] → A test composes every template with every variant for structure. The user reviews the copy in `specs/deck-content/spec.md`.
- [New artwork may not match the existing style] → Same prompt and reference, plus an approval step next to existing cards.

## Migration Plan

Deploy normally; no data changes. During a rollout, or after a rollback, the old version rejects links and saved readings that contain a new card: such links show the invalid-link page, and such saved readings start fresh. Links with only the original 16 cards keep working.
