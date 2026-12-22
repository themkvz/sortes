import type { Middleware } from 'remix/router'

// The one inline script. Remix's import map polyfill copies its nonce to the scripts it injects.
const IMPORT_MAP_TAG = '<script data-rmx-import-map type="importmap"'
const INLINE_STYLE = /<style data-rmx-style="[^"]*">([\s\S]*?)<\/style>/g

const SECURITY_HEADERS = {
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  // Browsers ignore it over plain http, so local development is unaffected.
  'Strict-Transport-Security': 'max-age=31536000', // 1 year

  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
}

function hashSource(content: string): string {
  return `'sha256-${new Bun.CryptoHasher('sha256').update(content).digest('base64')}'`
}

/** Allows this page's inline import map by nonce and its <style> tags by hash. */
function contentSecurityPolicy(html: string, nonce: string): string {
  const styleHashes = Array.from(html.matchAll(INLINE_STYLE), (match) => hashSource(match[1]))
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    // blob: is for the polyfill's rewritten modules in Firefox and Safari < 18.4.
    `script-src 'self' blob: 'nonce-${nonce}'`,
    ["style-src 'self'", ...styleHashes].join(' '),
    // Hashes and nonces cannot cover style="" attributes, and drag positions change every frame.
    "style-src-attr 'unsafe-inline'",
  ].join('; ')
}

/** Adds baseline security headers; a route's own value (such as a stricter referrer policy) wins. */
export function securityHeaders(): Middleware {
  return async (_context, next) => {
    const response = await next()
    const headers = new Headers(response.headers)
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      if (!headers.has(name)) headers.set(name, value)
    }

    let body: Response['body'] | string = response.body
    if (!headers.has('Content-Security-Policy')) {
      const nonce = crypto.randomUUID()
      let html = ''
      // shortcut: buffers HTML to nonce and hash its inline tags; use Remix 3.2's CSP support if
      // pages start streaming.
      if (headers.get('Content-Type')?.startsWith('text/html')) {
        html = await response.text()
        // Not a global replace: only the first import map, in <head> ahead of any page content.
        body = html.replace(IMPORT_MAP_TAG, `${IMPORT_MAP_TAG} nonce="${nonce}"`)
      }
      headers.set('Content-Security-Policy', contentSecurityPolicy(html, nonce))
    }

    return new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  }
}
