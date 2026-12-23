import { expect, test } from 'bun:test'

import { normalizeQuestion } from '../reading.ts'
import { developerDeck } from './developer.ts'

test('the developer deck matches the deck-content spec catalog', () => {
  expect(developerDeck.id).toBe('developer')
  expect(developerDeck.name).toBe('Developer Tarot')
  expect(developerDeck.positions.map((position) => position.id)).toEqual([
    'context',
    'problem',
    'advice',
  ])
  expect(developerDeck.cards.length).toBe(22)
  expect(new Set(developerDeck.cards.map((card) => card.id)).size).toBe(22)
  expect(developerDeck.prompts.length).toBe(12)
  expect(developerDeck.templates.length).toBe(6)

  for (const card of developerDeck.cards) {
    for (const position of developerDeck.positions) {
      const variants = card.meanings[position.id] ?? []
      expect(variants.length).toBe(2)
      for (const meaning of variants) {
        const fragment = meaning.summaryFragment
        expect(meaning.text).toBe(`${fragment.charAt(0).toUpperCase()}${fragment.slice(1)}.`)
        expect(fragment).not.toMatch(/[.!?{}]$/)
      }
    }
  }

  const mvp = developerDeck.cards.find((card) => card.id === 'mvp')
  if (!mvp) throw new Error('Expected mvp card')
  expect(mvp.meanings.advice?.map((meaning) => meaning.summaryFragment)).toEqual([
    'cut one requirement and finish the remaining loop',
    'show it to one real person this week',
  ])
})

test('the first variants of the original 16 cards are unchanged', () => {
  const fragments = developerDeck.cards
    .slice(0, 16)
    .map((card) =>
      developerDeck.positions.map((position) => card.meanings[position.id]?.[0]?.summaryFragment),
    )
  const hash = new Bun.CryptoHasher('sha256').update(JSON.stringify(fragments)).digest('hex')
  expect(hash).toBe('1eda13ff08a5030febb943aec03149756bebada7ec40c484fb4826cc165f204b')
})

test('the original 16 card IDs, names and descriptions are unchanged', () => {
  const identities = developerDeck.cards
    .slice(0, 16)
    .map((card) => [card.id, card.name, card.shortDescription])
  const hash = new Bun.CryptoHasher('sha256').update(JSON.stringify(identities)).digest('hex')
  expect(hash).toBe('dbf8cde86ac9e5c7ab165ed57bbff671ec4f6e4f06824413d5a9e02069365b38')
})

test('every template composes with every variant', () => {
  for (const template of developerDeck.templates) {
    for (const card of developerDeck.cards) {
      for (const position of developerDeck.positions) {
        for (const meaning of card.meanings[position.id] ?? []) {
          const verdict = template.replace(`{${position.id}}`, meaning.summaryFragment)
          expect(verdict).toContain(meaning.summaryFragment)
          expect(verdict).not.toMatch(/[.!?:,]{2}/)
        }
      }
    }
  }
})

test('the developer deck satisfies the engine invariants', () => {
  const positionIds = developerDeck.positions.map((position) => position.id)
  expect(new Set(positionIds).size).toBe(3)
  expect(positionIds.length).toBe(3)
  expect(new Set(developerDeck.cards.map((card) => card.id)).size).toBe(22)
  expect(developerDeck.cards.length).toBe(22)

  for (const card of developerDeck.cards) {
    for (const positionId of positionIds) {
      expect(card.meanings[positionId]).toBeTruthy()
    }
  }

  expect(developerDeck.prompts.length > 0).toBeTruthy()
  for (const prompt of developerDeck.prompts) {
    expect(normalizeQuestion(prompt)).toEqual({ success: true, value: prompt })
  }

  expect(developerDeck.templates.length > 0).toBeTruthy()
  for (const template of developerDeck.templates) {
    const tokens = [...template.matchAll(/\{([^{}]*)\}/g)].map((match) => match[1]).sort()
    expect(tokens).toEqual(positionIds.slice().sort())
    expect(template.replace(/\{([^{}]*)\}/g, '')).not.toMatch(/[{}]/)
  }
})
