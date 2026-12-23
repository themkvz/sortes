# Spec Delta

## MODIFIED Requirements

### Requirement: Start with fixed hidden choices

Starting from idle SHALL create a choosing session containing nine distinct cards selected from a shuffled copy of the supplied valid deck. Hidden-choice positions SHALL identify real cards before any placement; their identities and ordering SHALL remain stable for that session. Setup SHALL not modify the authored deck or another session.

For empty normalized input, setup SHALL select one of the deck's prompts, store it as the question, and enter choosing immediately. The session SHALL not accept a second start until reset. Fresh sessions SHALL consume fresh randomness but SHALL not guarantee a different result by retrying.

#### Scenario: Ask and Surprise me

- **WHEN** an idle reading starts with a valid nonempty question
- **THEN** that normalized question is stored with nine preassigned distinct hidden choices
- **AND WHEN** an idle reading starts with whitespace-only input
- **THEN** a configured prompt is stored and nine choices are prepared in the same operation

#### Scenario: Stable choices and independent sessions

- **WHEN** two sessions are created and a card is placed in one session
- **THEN** that session's nine original identity assignments remain unchanged
- **AND** the other session and authored deck remain unchanged

### Requirement: Canonical deterministic interpretation

A completed reading SHALL expose the normalized question and the interpretation of exactly three distinct known cards assigned to the configured positions in spread order. Its interpretation SHALL contain each card's identity, name, short description, standalone meaning for its assigned position, and one complete verdict composed from the corresponding summary fragments. Serialization version, deck ID, and spread ID SHALL be validated at the sharing boundary; they SHALL NOT require extra interactive-session state.

The same normalized question and ordered card/position assignments with unchanged deck content SHALL always yield the same interpretation. The choice of template and of each card's meaning variant SHALL be a deterministic function of that question and those assignments. It SHALL not depend on time, environment, random draws, object property order, placement order, or reveal order. Different questions are allowed to choose the same template and variants. Every combination of template and per-position variants SHALL be reachable, so the choice for one position SHALL NOT fix the choice for another. A card's standalone meaning and summary fragment SHALL come from the same variant, and the meaning shown when a card is individually revealed SHALL be the one in the completed interpretation. Known-result checks SHALL pin the choice so that it cannot change unnoticed.

Untrusted serialized reading data SHALL be validated before interpretation. An unsupported version, mismatched deck/spread, invalid question, unknown card/position, missing assignment, or duplicate card/position SHALL produce a controlled invalid-reading failure at that boundary, rather than partial interpretation or an internal assertion error. Trusted live readings SHALL reuse the same interpretation logic without decoding a share payload.

#### Scenario: Repeat interpretation

- **WHEN** the same normalized question and card-to-position assignments are completed or reconstructed repeatedly, including after different placement and reveal orders
- **THEN** the result is identical and its cards follow spread order

#### Scenario: Card-position assignment matters

- **WHEN** a card is assigned to Advice instead of Context in an otherwise valid completed reading
- **THEN** that card uses its Advice meaning and fragment
- **AND** template selection uses the changed assignment without guaranteeing a different template

#### Scenario: Reject impossible reading data

- **WHEN** the untrusted-reading boundary receives an unsupported reading version, mismatched deck/spread, invalid question, unknown card/position, missing pair, or duplicate card/position
- **THEN** it returns a controlled invalid-reading failure before interpretation rather than partial interpretation

#### Scenario: Same card, different wording

- **WHEN** the same three card-to-position assignments are completed for many different questions
- **THEN** every authored variant of each card and every template appears in some result
- **AND** variants of different positions appear in every combination

#### Scenario: Wording is stable from reveal to verdict

- **WHEN** a card is revealed before the other placed cards and the reading is then completed
- **THEN** its meaning is unchanged in the completed interpretation
- **AND** the verdict uses the summary fragment of that same variant
