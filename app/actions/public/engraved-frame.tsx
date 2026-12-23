import type { Handle } from 'remix/component'
import { css } from 'remix/component'

const corners = ['top-left', 'top-right', 'bottom-right', 'bottom-left'] as const

/** The cards' double rule and corner leaves, drawn inside a positioned parent. */
export function EngravedFrame(_handle: Handle) {
  return () => (
    <span aria-hidden="true" data-engraved-frame mix={frameStyle}>
      {corners.map((corner) => (
        <svg key={corner} viewBox="0 0 48 48" data-corner={corner}>
          <path data-drop d="M2 2C12 1 17 7 15 15C7 17 1 12 2 2Z" />
          <path d="M18 14C22 4 33 1 43 5C38 7 38 12 32 13C27 14 23 12 18 14Z" />
          <path d="M14 18C4 22 1 33 5 43C7 38 12 38 13 32C14 27 12 23 14 18Z" />
          <path d="M18 18C26 18 30 23 30 30C23 30 18 26 18 18Z" />
          <circle cx="35" cy="35" r="2" />
        </svg>
      ))}
    </span>
  )
}

const frameStyle = css({
  '--corner': '44px',
  position: 'absolute',
  inset: '8px',
  pointerEvents: 'none',
  color: 'var(--frame-color, var(--color-teal))',
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    border: '1px solid currentColor',
    borderRadius: 'calc(var(--corner) * 0.62)',
    // Curves the rules around the corner leaves; other browsers show round corners.
    cornerShape: 'scoop',
  },
  '&::before': { inset: 0 },
  '&::after': { inset: '4px', opacity: 0.6 },
  '& svg': {
    position: 'absolute',
    width: 'var(--corner)',
    height: 'var(--corner)',
    fill: 'currentColor',
  },
  '& [data-drop]': { fill: 'var(--frame-accent, var(--color-amber))' },
  '& [data-corner="top-left"]': { top: 0, left: 0 },
  '& [data-corner="top-right"]': { top: 0, right: 0, transform: 'scaleX(-1)' },
  '& [data-corner="bottom-right"]': { bottom: 0, right: 0, transform: 'scale(-1)' },
  '& [data-corner="bottom-left"]': { bottom: 0, left: 0, transform: 'scaleY(-1)' },
  '@media (max-width: 1023px)': { '--corner': 'var(--frame-corner-small, 20px)', inset: '4px' },
})
