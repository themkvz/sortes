import type { Deck } from '../deck.ts'

const POSITIONS = [
  { id: 'context', label: 'Context' },
  { id: 'problem', label: 'Problem' },
  { id: 'advice', label: 'Advice' },
] as const

type Variants = readonly [string, string]

interface CardSeed {
  readonly id: string
  readonly name: string
  readonly shortDescription: string
  readonly context: Variants
  readonly problem: Variants
  readonly advice: Variants
}

const CARD_SEEDS: readonly CardSeed[] = [
  {
    id: 'merge-conflict',
    name: 'The Merge Conflict',
    shortDescription: 'Two realities, one branch.',
    context: [
      'two reasonable decisions landed on the same lines',
      'both sides changed the same thing for good reasons',
    ],
    problem: [
      'each person is defending their own version of the plan',
      'everyone is waiting for someone else to choose',
    ],
    advice: [
      'settle one disagreement before adding another idea',
      'talk to the other author before you pick a side',
    ],
  },
  {
    id: 'infinite-refactor',
    name: 'The Infinite Refactor',
    shortDescription: 'Almost clean enough to start.',
    context: [
      'a small cleanup has turned into the main project',
      'the folder structure has improved three times this week',
    ],
    problem: [
      'the code keeps getting cleaner while the release keeps slipping',
      'every fix reveals one more thing that could be nicer',
    ],
    advice: [
      'ship one useful change before you rename another folder',
      'set a stopping point and commit what you have',
    ],
  },
  {
    id: 'deprecated-api',
    name: 'The Deprecated API',
    shortDescription: 'The future has stopped supporting you.',
    context: [
      "yesterday's shortcut now comes with a migration guide",
      'the old way still works, with a warning attached',
    ],
    problem: [
      'something you rely on has already moved on',
      'the replacement has been ready longer than you have',
    ],
    advice: [
      'replace the unsupported part, not the whole system',
      'read the migration notes while it is still a choice',
    ],
  },
  {
    id: 'friday-deploy',
    name: 'The Friday Deploy',
    shortDescription: 'A weekend with release notes.',
    context: [
      'the deadline is louder than the test results',
      'everyone wants this finished before the weekend',
    ],
    problem: [
      'the plan only works if nobody needs their weekend',
      'the rollback plan is mostly optimism',
    ],
    advice: [
      'ship it when someone is around to watch it land',
      'wait for Monday or make the change smaller',
    ],
  },
  {
    id: 'green-ci',
    name: 'The Green CI',
    shortDescription: 'All checks passed. Reality is next.',
    context: [
      'every check passed, and the checks only test what you told them to',
      'the dashboard looks calm and nobody has opened the app',
    ],
    problem: [
      'a green pipeline is doing all the reassuring',
      'the one case that worries you has no test',
    ],
    advice: [
      'click through the real user path before you call it done',
      'write the test you have been avoiding',
    ],
  },
  {
    id: 'missing-environment-variable',
    name: 'The Missing Environment Variable',
    shortDescription: 'Works on one machine.',
    context: [
      'one unwritten setting is holding the whole project together',
      'everything is ready except one detail nobody mentioned',
    ],
    problem: [
      'the setup notes skip the one step that makes it work',
      'it works for you, and you cannot say why',
    ],
    advice: [
      'write down the missing setting before you try again',
      'start from a clean setup and note where it breaks',
    ],
  },
  {
    id: 'legacy-system',
    name: 'The Legacy System',
    shortDescription: 'Yesterday still pays the bills.',
    context: [
      'old decisions are still doing useful work',
      'the oldest part of the project is also the most reliable',
    ],
    problem: [
      'nobody remembers which odd detail is load-bearing',
      'the only documentation is the person who left',
    ],
    advice: [
      'learn one boundary well before you replace what sits behind it',
      'add a test around it before you change its behavior',
    ],
  },
  {
    id: 'todo',
    name: 'The TODO',
    shortDescription: 'A promise with no calendar.',
    context: [
      'a past version of you left a very optimistic note',
      'you have been meaning to do this for months',
    ],
    problem: [
      'the deferred work moves to the next sprint, every sprint',
      'the note says what to do and not why it mattered',
    ],
    advice: [
      'finish one small promise or delete it honestly',
      'give it a date or take it off the list',
    ],
  },
  {
    id: 'rewrite',
    name: 'The Rewrite',
    shortDescription: 'A fresh start with familiar problems.',
    context: [
      'the current mess makes a blank file look tempting',
      'you know exactly what you would do differently this time',
    ],
    problem: [
      'starting over feels like knowing more, and it is not',
      'the old version still holds rules you have forgotten',
    ],
    advice: [
      'prove the new approach on one small slice first',
      'list what the old version gets right before you replace it',
    ],
  },
  {
    id: 'mvp',
    name: 'The MVP',
    shortDescription: 'Small enough to actually exist.',
    context: [
      'a small thing that works has met real users',
      'the simple version already answers the main question',
    ],
    problem: [
      'the wishlist is growing faster than the part people use',
      'one more feature keeps standing between you and feedback',
    ],
    advice: [
      'cut one requirement and finish the remaining loop',
      'show it to one real person this week',
    ],
  },
  {
    id: 'rubber-duck',
    name: 'The Rubber Duck',
    shortDescription: 'Your quietest senior engineer.',
    context: [
      'the answer is already in your explanation',
      'you understand more of this than you think',
    ],
    problem: [
      'the problem stays vague because nobody has said it out loud',
      'you keep describing the fix and skipping the question',
    ],
    advice: [
      'explain the failing step as if the duck will maintain it',
      'say the problem in one plain sentence first',
    ],
  },
  {
    id: 'unexpected-dependency',
    name: 'The Unexpected Dependency',
    shortDescription: 'One install, several new obligations.',
    context: [
      'a handy package came with decisions of its own',
      "someone else's choices are now part of your project",
    ],
    problem: [
      'the borrowed fix now needs more care than the original problem',
      'removing it looks harder than adding it was',
    ],
    advice: [
      'check whether the platform already does enough',
      'read what it brings with it before you keep it',
    ],
  },
  {
    id: 'production-database',
    name: 'The Production Database',
    shortDescription: 'The one place theory has consequences.',
    context: [
      'real users have made the data messier than the examples',
      'the stakes are real and so is the data',
    ],
    problem: [
      'the experiment is one query away from data you cannot get back',
      'there is no undo for the step you are about to take',
    ],
    advice: [
      'rehearse on a copy before you touch the real thing',
      'take a backup and prove that you can restore it',
    ],
  },
  {
    id: 'cache',
    name: 'The Cache',
    shortDescription: "Yesterday's truth, delivered faster.",
    context: [
      'an old answer is still being served with confidence',
      'what you are looking at was true a while ago',
    ],
    problem: [
      'stale data arrives faster than anyone can question it',
      'nobody can say when this answer was last checked',
    ],
    advice: [
      'check the source before you speed up the answer',
      'clear the old answer and ask the question again',
    ],
  },
  {
    id: 'code-review',
    name: 'The Code Review',
    shortDescription: 'Your idea has entered the group chat.',
    context: [
      'a second pair of eyes has found the edges of the idea',
      'someone else can see what you have stopped noticing',
    ],
    problem: [
      'the thread is debating style instead of the real risks',
      'the change is too big for anyone to read properly',
    ],
    advice: [
      'agree on what the code should do before arguing about how it looks',
      'ask for a review while the change is still small',
    ],
  },
  {
    id: 'rollback',
    name: 'The Rollback',
    shortDescription: 'Progress occasionally points backward.',
    context: [
      'the last working version is still within reach',
      'you have been somewhere stable before and can return',
    ],
    problem: [
      'pride is making a rollback feel like defeat',
      'each step forward is making the way back longer',
    ],
    advice: [
      'restore the last good state, then investigate without pressure',
      'decide now what would make you turn back',
    ],
  },
  {
    id: 'flaky-test',
    name: 'The Flaky Test',
    shortDescription: 'Passes when nobody is looking.',
    context: [
      'the same step gives a different answer each time',
      'one result keeps changing while nothing else does',
    ],
    problem: [
      'rerunning it has become the official fix',
      'everyone has learned to ignore the warning that matters',
    ],
    advice: [
      'find out why it fails before you press retry again',
      'make it fail on purpose, then fix the cause',
    ],
  },
  {
    id: 'memory-leak',
    name: 'The Memory Leak',
    shortDescription: 'It never forgets, and that is the problem.',
    context: [
      'small leftovers have been piling up for a while',
      'something finished long ago is still taking up space',
    ],
    problem: [
      'each day is a little slower, so nobody calls it a problem',
      'a restart hides the cause and resets the clock',
    ],
    advice: [
      'let go of one thing you no longer use',
      'measure what keeps growing before you add more room',
    ],
  },
  {
    id: 'race-condition',
    name: 'The Race Condition',
    shortDescription: 'Both answers arrived first.',
    context: [
      'two things are happening at once and each expects to be first',
      'the outcome depends on who gets there first',
    ],
    problem: [
      'it works every time you watch it closely',
      'nobody agreed on the order, so the order keeps changing',
    ],
    advice: [
      'decide what must happen first and make everything else wait',
      'slow down one side until the order is clear',
    ],
  },
  {
    id: 'hotfix',
    name: 'The Hotfix',
    shortDescription: 'Temporary since last year.',
    context: [
      'a quick patch is holding up better than anyone expected',
      'the emergency is over and its fix is still here',
    ],
    problem: [
      'the temporary fix has quietly become the design',
      'each patch makes the next one more likely',
    ],
    advice: [
      'stop the damage now and book time for the real repair',
      'write down what you skipped while you still remember it',
    ],
  },
  {
    id: 'off-by-one',
    name: 'The Off-by-One',
    shortDescription: 'Nearly right, which is still wrong.',
    context: [
      'you are much closer than the error suggests',
      'the idea is right and one edge of it is not',
    ],
    problem: [
      'the mistake sits at the boundary where nobody looks',
      'almost correct is getting treated as correct',
    ],
    advice: [
      'check the first case and the last case before the middle',
      'count it by hand once, then trust the loop',
    ],
  },
  {
    id: 'on-call',
    name: 'The On-Call',
    shortDescription: 'Someone has to answer.',
    context: [
      'someone is already carrying this while everyone else sleeps',
      'the alerts know about this problem before the team does',
    ],
    problem: [
      'every alert is urgent, so none of them are',
      'the person who can fix it is also the most tired',
    ],
    advice: [
      'turn off one noisy alert and answer the one that matters',
      'hand it over with clear notes before you run out of energy',
    ],
  },
]

const PROMPTS = [
  'Should I rewrite it?',
  'Should I deploy today?',
  'Do I really need another dependency?',
  'Should this become a microservice?',
  'Will this side project survive the weekend?',
  'Is it really a caching problem?',
  'Should I refactor this before adding the feature?',
  'Is this bug actually a feature?',
  'Should I trust the estimate I just gave?',
  'Do I need tests for this?',
  'Is it time to delete the old code?',
  'Should I ask for help or keep debugging?',
]

const TEMPLATES = [
  'The setup: {context}. The snag: {problem}. Your next move: {advice}.',
  'The cards show that {context}. Right now, {problem}. Their advice: {advice}.',
  'It starts here: {context}. What gets in the way: {problem}. What helps: {advice}.',
  'Behind the question, {context}. The hard part is that {problem}. The cards suggest one thing: {advice}.',
  'Status: {context}. Blocker: {problem}. Next step: {advice}.',
  'First card, the background: {context}. Second card, the catch: {problem}. Third card, the way out: {advice}.',
]

function toMeaning(fragment: string) {
  return {
    summaryFragment: fragment,
    text: `${fragment.charAt(0).toUpperCase()}${fragment.slice(1)}.`,
  }
}

const CARDS = CARD_SEEDS.map((seed) => ({
  id: seed.id,
  name: seed.name,
  shortDescription: seed.shortDescription,
  meanings: {
    context: seed.context.map(toMeaning),
    problem: seed.problem.map(toMeaning),
    advice: seed.advice.map(toMeaning),
  },
}))

export const developerDeck: Deck = {
  id: 'developer',
  name: 'Developer Tarot',
  positions: POSITIONS,
  cards: CARDS,
  prompts: PROMPTS,
  templates: TEMPLATES,
}
