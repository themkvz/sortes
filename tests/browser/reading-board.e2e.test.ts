import { afterAll, beforeAll, describe, expect, onTestFinished, test } from 'bun:test'

import { type Browser, chromium, type Page } from 'playwright'

let browser: Browser
let script: string

beforeAll(async () => {
  const built = await Bun.build({
    entrypoints: [`${import.meta.dir}/board-harness.tsx`],
    target: 'browser',
  })
  script = await built.outputs[0].text()
  browser = await chromium.launch()
}, 30_000)
afterAll(() => browser.close())

async function setup() {
  const server = Bun.serve({
    port: 0,
    routes: {
      '/': new Response('<!doctype html><body><script type="module" src="/harness.js"></script>', {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }),
      '/harness.js': () => new Response(script, { headers: { 'Content-Type': 'text/javascript' } }),
    },
    fetch: () => new Response(null, { status: 404 }),
  })
  const page = await browser.newPage()
  onTestFinished(async () => {
    await page.close()
    await server.stop(true)
  })
  await page.goto(server.url.href)
  const ready = page.locator('[data-board] button[type="submit"]:not([disabled])')
  await ready.nth(1).waitFor()
  return page
}

function board(page: Page, name: 'first' | 'second') {
  const root = page.locator(`[data-board="${name}"]`)
  const input = root.locator('input')
  return {
    input,
    choices: root.locator('button[data-choice]'),
    /** Sets the value in the page, since `fill` cannot carry a lone surrogate. */
    ask: (value: string) =>
      input.evaluate((element: HTMLInputElement, next) => {
        element.value = next
        element.dispatchEvent(new Event('input', { bubbles: true }))
        element.form?.querySelector<HTMLButtonElement>('button[type="submit"]')?.click()
      }, value),
  }
}

describe('ReadingBoard initial question', () => {
  test('validates and normalizes questions, then starts once', async () => {
    const page = await setup()
    const { input, choices, ask } = board(page, 'first')

    await ask('x'.repeat(161))
    expect(await input.getAttribute('aria-invalid')).toBe('true')
    const alertId = await page.locator('[data-board="first"] [role="alert"]').getAttribute('id')
    expect(await input.getAttribute('aria-describedby')).toBe(String(alertId))
    expect(await choices.count()).toBe(9)

    await ask(`bad-${String.fromCharCode(0xd800)}-question`)
    expect(await input.getAttribute('aria-invalid')).toBe('true')
    expect(await choices.count()).toBe(9)

    const supplementary = '😀'.repeat(160)
    await ask(`  ${supplementary}  `)
    expect(await input.inputValue()).toBe(supplementary)
    expect(await input.getAttribute('readonly')).not.toBeNull()
  })

  test('normalizes NFC, keeps choices stable, supports Surprise me and ignores repeated starts', async () => {
    const page = await setup()
    const { input, choices, ask } = board(page, 'first')
    const ids = () =>
      choices.evaluateAll((buttons) => buttons.map((button) => button.getAttribute('data-choice')))

    await ask(`  e${String.fromCharCode(0x301)}  `)
    expect(await input.inputValue()).toBe('é')
    const before = await ids()
    await input.evaluate((element: HTMLInputElement) => {
      element.form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    expect(await input.inputValue()).toBe('é')
    expect(await ids()).toEqual(before)

    const surprise = board(page, 'second')
    await page.locator('[data-board="second"] button[type="submit"]').click()
    expect(await surprise.input.inputValue()).not.toBe('')
    expect(await surprise.input.getAttribute('readonly')).not.toBeNull()
  })

  test('keeps focus inside the board that starts', async () => {
    const page = await setup()

    await board(page, 'second').ask('Start the second board')

    const focused = await page.evaluate(() => ({
      board: document.activeElement?.closest('[data-board]')?.getAttribute('data-board'),
      choice: document.activeElement?.getAttribute('data-choice'),
    }))
    expect(focused).toEqual({ board: 'second', choice: '0' })
  })
})
