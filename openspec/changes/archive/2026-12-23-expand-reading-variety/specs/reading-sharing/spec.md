# Spec Delta

## MODIFIED Requirements

### Requirement: Limit sharing disclosure and compatibility promises

The app SHALL create links locally without saving readings to a database, browser storage, or an external service. It SHALL NOT log question text, payloads, or full shared URLs. Valid and controlled-invalid shared-route responses SHALL send `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, and `X-Robots-Tag: noindex, nofollow`. Links SHALL be treated as public, editable data rather than authenticated proof of origin; encoding SHALL NOT be described as encryption or anonymity. V1 SHALL use the current interpretation algorithm and current deck content: after either changes, an existing V1 link SHALL still open with the same question and the same cards in the same positions, but its meanings and verdict wording MAY differ from what was first shared. A later unsupported format SHALL fail explicitly; preserving historical deck content or supporting future formats is outside this milestone.

#### Scenario: Avoid incidental shared-URL disclosure

- **WHEN** the app serves a valid or invalid shared payload
- **THEN** its response sets the specified cache, referrer, and indexing headers
- **AND** the app adds no logging or persistence of the shared reading

#### Scenario: Preserve the current result contract

- **WHEN** the same V1 URL is opened against unchanged deck content and interpretation rules
- **THEN** its result is deterministic and matches the current live reading algorithm
- **AND** unsupported future versions are rejected rather than guessed or silently upgraded

#### Scenario: Open an older link after a content update

- **WHEN** a V1 link created before cards, meaning variants, or templates were added is opened
- **THEN** it returns status 200 with the same question and the same three cards in the same positions
- **AND** its meanings and verdict match what the current live algorithm gives for that reading
