# deck-content Specification

## Purpose

Define the authored developer-themed deck and the content contracts needed to produce coherent readings without runtime text generation or theme-specific engine logic.

## Requirements

### Requirement: Complete first deck

The application SHALL provide one deck with ID `developer`, name `Developer Tarot`, and spread ID `context-problem-advice`. Its ordered positions SHALL be `context` / `Context`, `problem` / `Problem`, and `advice` / `Advice`. It SHALL contain exactly the 22 cards in the following catalog, with unique stable IDs, names, short descriptions, and meanings for every position. Card IDs SHALL NOT be renamed or removed, because shared links and saved readings refer to them. Artwork is outside this capability.

| ID | Name | Short description |
| --- | --- | --- |
| merge-conflict | The Merge Conflict | Two realities, one branch. |
| infinite-refactor | The Infinite Refactor | Almost clean enough to start. |
| deprecated-api | The Deprecated API | The future has stopped supporting you. |
| friday-deploy | The Friday Deploy | A weekend with release notes. |
| green-ci | The Green CI | All checks passed. Reality is next. |
| missing-environment-variable | The Missing Environment Variable | Works on one machine. |
| legacy-system | The Legacy System | Yesterday still pays the bills. |
| todo | The TODO | A promise with no calendar. |
| rewrite | The Rewrite | A fresh start with familiar problems. |
| mvp | The MVP | Small enough to actually exist. |
| rubber-duck | The Rubber Duck | Your quietest senior engineer. |
| unexpected-dependency | The Unexpected Dependency | One install, several new obligations. |
| production-database | The Production Database | The one place theory has consequences. |
| cache | The Cache | Yesterday's truth, delivered faster. |
| code-review | The Code Review | Your idea has entered the group chat. |
| rollback | The Rollback | Progress occasionally points backward. |
| flaky-test | The Flaky Test | Passes when nobody is looking. |
| memory-leak | The Memory Leak | It never forgets, and that is the problem. |
| race-condition | The Race Condition | Both answers arrived first. |
| hotfix | The Hotfix | Temporary since last year. |
| off-by-one | The Off-by-One | Nearly right, which is still wrong. |
| on-call | The On-Call | Someone has to answer. |

#### Scenario: Load the developer deck

- **WHEN** a consumer loads the developer deck
- **THEN** it receives these 22 unique cards and exactly these three ordered positions
- **AND** every card has nonempty content for each position

### Requirement: Authored meanings and composable fragments

Each card SHALL have two authored variants for every position. Each cell below SHALL define that card's summary fragment for the named position and variant; variant 1 is the wording the card had before variants existed, or the first wording of a newer card. The standalone meaning text of a variant SHALL be the same English phrase with the initial letter capitalized and one final period. Context and Problem fragments are complete clauses beginning with a lowercase letter; Advice fragments are lowercase imperatives. Fragments SHALL contain neither terminal punctuation nor template placeholders. This bounded editorial contract allows the same phrase to work alone and within a verdict.

| Card ID | Variant | Context fragment | Problem fragment | Advice fragment |
| --- | --- | --- | --- | --- |
| merge-conflict | 1 | two reasonable decisions landed on the same lines | each person is defending their own version of the plan | settle one disagreement before adding another idea |
| merge-conflict | 2 | both sides changed the same thing for good reasons | everyone is waiting for someone else to choose | talk to the other author before you pick a side |
| infinite-refactor | 1 | a small cleanup has turned into the main project | the code keeps getting cleaner while the release keeps slipping | ship one useful change before you rename another folder |
| infinite-refactor | 2 | the folder structure has improved three times this week | every fix reveals one more thing that could be nicer | set a stopping point and commit what you have |
| deprecated-api | 1 | yesterday's shortcut now comes with a migration guide | something you rely on has already moved on | replace the unsupported part, not the whole system |
| deprecated-api | 2 | the old way still works, with a warning attached | the replacement has been ready longer than you have | read the migration notes while it is still a choice |
| friday-deploy | 1 | the deadline is louder than the test results | the plan only works if nobody needs their weekend | ship it when someone is around to watch it land |
| friday-deploy | 2 | everyone wants this finished before the weekend | the rollback plan is mostly optimism | wait for Monday or make the change smaller |
| green-ci | 1 | every check passed, and the checks only test what you told them to | a green pipeline is doing all the reassuring | click through the real user path before you call it done |
| green-ci | 2 | the dashboard looks calm and nobody has opened the app | the one case that worries you has no test | write the test you have been avoiding |
| missing-environment-variable | 1 | one unwritten setting is holding the whole project together | the setup notes skip the one step that makes it work | write down the missing setting before you try again |
| missing-environment-variable | 2 | everything is ready except one detail nobody mentioned | it works for you, and you cannot say why | start from a clean setup and note where it breaks |
| legacy-system | 1 | old decisions are still doing useful work | nobody remembers which odd detail is load-bearing | learn one boundary well before you replace what sits behind it |
| legacy-system | 2 | the oldest part of the project is also the most reliable | the only documentation is the person who left | add a test around it before you change its behavior |
| todo | 1 | a past version of you left a very optimistic note | the deferred work moves to the next sprint, every sprint | finish one small promise or delete it honestly |
| todo | 2 | you have been meaning to do this for months | the note says what to do and not why it mattered | give it a date or take it off the list |
| rewrite | 1 | the current mess makes a blank file look tempting | starting over feels like knowing more, and it is not | prove the new approach on one small slice first |
| rewrite | 2 | you know exactly what you would do differently this time | the old version still holds rules you have forgotten | list what the old version gets right before you replace it |
| mvp | 1 | a small thing that works has met real users | the wishlist is growing faster than the part people use | cut one requirement and finish the remaining loop |
| mvp | 2 | the simple version already answers the main question | one more feature keeps standing between you and feedback | show it to one real person this week |
| rubber-duck | 1 | the answer is already in your explanation | the problem stays vague because nobody has said it out loud | explain the failing step as if the duck will maintain it |
| rubber-duck | 2 | you understand more of this than you think | you keep describing the fix and skipping the question | say the problem in one plain sentence first |
| unexpected-dependency | 1 | a handy package came with decisions of its own | the borrowed fix now needs more care than the original problem | check whether the platform already does enough |
| unexpected-dependency | 2 | someone else's choices are now part of your project | removing it looks harder than adding it was | read what it brings with it before you keep it |
| production-database | 1 | real users have made the data messier than the examples | the experiment is one query away from data you cannot get back | rehearse on a copy before you touch the real thing |
| production-database | 2 | the stakes are real and so is the data | there is no undo for the step you are about to take | take a backup and prove that you can restore it |
| cache | 1 | an old answer is still being served with confidence | stale data arrives faster than anyone can question it | check the source before you speed up the answer |
| cache | 2 | what you are looking at was true a while ago | nobody can say when this answer was last checked | clear the old answer and ask the question again |
| code-review | 1 | a second pair of eyes has found the edges of the idea | the thread is debating style instead of the real risks | agree on what the code should do before arguing about how it looks |
| code-review | 2 | someone else can see what you have stopped noticing | the change is too big for anyone to read properly | ask for a review while the change is still small |
| rollback | 1 | the last working version is still within reach | pride is making a rollback feel like defeat | restore the last good state, then investigate without pressure |
| rollback | 2 | you have been somewhere stable before and can return | each step forward is making the way back longer | decide now what would make you turn back |
| flaky-test | 1 | the same step gives a different answer each time | rerunning it has become the official fix | find out why it fails before you press retry again |
| flaky-test | 2 | one result keeps changing while nothing else does | everyone has learned to ignore the warning that matters | make it fail on purpose, then fix the cause |
| memory-leak | 1 | small leftovers have been piling up for a while | each day is a little slower, so nobody calls it a problem | let go of one thing you no longer use |
| memory-leak | 2 | something finished long ago is still taking up space | a restart hides the cause and resets the clock | measure what keeps growing before you add more room |
| race-condition | 1 | two things are happening at once and each expects to be first | it works every time you watch it closely | decide what must happen first and make everything else wait |
| race-condition | 2 | the outcome depends on who gets there first | nobody agreed on the order, so the order keeps changing | slow down one side until the order is clear |
| hotfix | 1 | a quick patch is holding up better than anyone expected | the temporary fix has quietly become the design | stop the damage now and book time for the real repair |
| hotfix | 2 | the emergency is over and its fix is still here | each patch makes the next one more likely | write down what you skipped while you still remember it |
| off-by-one | 1 | you are much closer than the error suggests | the mistake sits at the boundary where nobody looks | check the first case and the last case before the middle |
| off-by-one | 2 | the idea is right and one edge of it is not | almost correct is getting treated as correct | count it by hand once, then trust the loop |
| on-call | 1 | someone is already carrying this while everyone else sleeps | every alert is urgent, so none of them are | turn off one noisy alert and answer the one that matters |
| on-call | 2 | the alerts know about this problem before the team does | the person who can fix it is also the most tired | hand it over with clear notes before you run out of energy |

#### Scenario: Position-specific meaning

- **WHEN** `mvp` is interpreted in the `advice` position with variant 1
- **THEN** its meaning is `Cut one requirement and finish the remaining loop.`
- **AND** its summary fragment is `cut one requirement and finish the remaining loop`

#### Scenario: Meaning and fragment come from one variant

- **WHEN** `mvp` is interpreted in the `advice` position with variant 2
- **THEN** its meaning is `Show it to one real person this week.`
- **AND** its summary fragment is `show it to one real person this week`

### Requirement: Surprise prompts and verdict templates

The deck SHALL provide these twelve prompts in this order:

1. `Should I rewrite it?`
2. `Should I deploy today?`
3. `Do I really need another dependency?`
4. `Should this become a microservice?`
5. `Will this side project survive the weekend?`
6. `Is it really a caching problem?`
7. `Should I refactor this before adding the feature?`
8. `Is this bug actually a feature?`
9. `Should I trust the estimate I just gave?`
10. `Do I need tests for this?`
11. `Is it time to delete the old code?`
12. `Should I ask for help or keep debugging?`

It SHALL provide these six verdict templates in this order, each containing all three position placeholders exactly once:

1. `The setup: {context}. The snag: {problem}. Your next move: {advice}.`
2. `The cards show that {context}. Right now, {problem}. Their advice: {advice}.`
3. `It starts here: {context}. What gets in the way: {problem}. What helps: {advice}.`
4. `Behind the question, {context}. The hard part is that {problem}. The cards suggest one thing: {advice}.`
5. `Status: {context}. Blocker: {problem}. Next step: {advice}.`
6. `First card, the background: {context}. Second card, the catch: {problem}. Third card, the way out: {advice}.`

#### Scenario: Coherent composition

- **WHEN** the first template is composed from variant 1 of each fragment with `legacy-system` as Context, `infinite-refactor` as Problem, and `mvp` as Advice
- **THEN** the verdict is `The setup: old decisions are still doing useful work. The snag: the code keeps getting cleaner while the release keeps slipping. Your next move: cut one requirement and finish the remaining loop.`
- **AND** no placeholder or doubled terminal punctuation remains

#### Scenario: Every template composes with every variant

- **WHEN** any of the six templates is composed with any authored variant for each position
- **THEN** the verdict contains all three fragments, no placeholder, and no doubled terminal punctuation

### Requirement: Content validity and replacement

A supported deck SHALL have at least nine unique nonempty card IDs and three unique nonempty ordered position IDs, nonempty deck/spread IDs and labels, at least one complete meaning variant for every card and position, at least one valid prompt, and at least one compatible template. Prompts SHALL be nonempty and fit the reading engine's normalized question limit. Each template SHALL reference every configured position exactly once and no unknown placeholder. An invalid deck SHALL be rejected with an actionable authoring error before a session uses it; missing meanings SHALL not be silently replaced with generic text.

The engine SHALL accept a replacement deck of this shape without depending on developer card names, position IDs, or English position labels. The exact developer catalog and copy above apply to the first deck; replacement decks supply their own text and grammatical contracts.

#### Scenario: Incomplete authored content

- **WHEN** a deck has duplicate card IDs, a missing position meaning, an invalid prompt, or an unknown template placeholder
- **THEN** content validation fails with the affected field or ID identified

#### Scenario: Replace content without changing rules

- **WHEN** a valid replacement deck uses different card IDs, position IDs, labels, and templates
- **THEN** session creation, placement, reveal, and interpretation use that supplied content without engine changes
