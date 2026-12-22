import { test } from 'bun:test'

import * as assert from 'remix/assert'

import { router } from '../router.tsx'

function hashSource(content: string): string {
  return `'sha256-${new Bun.CryptoHasher('sha256').update(content).digest('base64')}'`
}

for (const path of ['/', '/r/invalid', '/missing']) {
  test(`the CSP of ${path} allows exactly its inline script and styles`, async () => {
    const response = await router.fetch(`http://localhost${path}`)
    const policy = response.headers.get('Content-Security-Policy') ?? ''
    const directives = policy.split('; ')
    const html = await response.text()

    assert.ok(directives.includes("default-src 'self'"))
    const scriptSrc = directives.find((directive) => directive.startsWith('script-src ')) ?? ''
    const styleSrc = directives.find((directive) => directive.startsWith('style-src ')) ?? ''
    assert.doesNotMatch(scriptSrc, /unsafe/)
    assert.doesNotMatch(styleSrc, /unsafe/)

    const nonce = /'nonce-([^']+)'/.exec(scriptSrc)?.[1]
    assert.ok(nonce)
    assert.ok(html.includes(`type="importmap" nonce="${nonce}"`))
    const next = await router.fetch(`http://localhost${path}`)
    assert.ok(!next.headers.get('Content-Security-Policy')?.includes(nonce))

    const styles = Array.from(html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g))
    assert.ok(styles.length > 0)
    for (const [, content] of styles) assert.ok(styleSrc.includes(hashSource(content)))
  })
}
