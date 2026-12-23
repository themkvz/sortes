import type { Handle } from 'remix/component'
import { css } from 'remix/component'

const RADIUS = 480
const TICKS = 72
const MOONS = 12
const REDUCED = '@media (prefers-reduced-motion: reduce)'

// Rounded, so the server and the browser render the same path data.
const point = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180
  return `${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`
}

const ticks = Array.from({ length: TICKS }, (_, index) => {
  const degrees = (index * 360) / TICKS
  return `M${point(RADIUS - 8, degrees)}L${point(RADIUS - (index % 6 ? 20 : 32), degrees)}`
}).join('')

// The lit part of each moon: a half disc plus or minus a half ellipse of the phase's width.
const MOON_RADIUS = 15
const moons = Array.from({ length: MOONS }, (_, index) => {
  const phase = index / MOONS
  const waxing = phase <= 0.5
  const width = Math.abs(Math.cos(phase * 2 * Math.PI)) * MOON_RADIUS
  const isGibbous = phase > 0.25 && phase < 0.75
  const sweep = waxing === isGibbous ? 1 : 0
  return {
    transform: `translate(${point(RADIUS - 58, index * (360 / MOONS) - 90)}) rotate(${index * (360 / MOONS)})`,
    lit: `M0 ${-MOON_RADIUS}A${MOON_RADIUS} ${MOON_RADIUS} 0 0 ${waxing ? 1 : 0} 0 ${MOON_RADIUS}A${width.toFixed(1)} ${MOON_RADIUS} 0 0 ${sweep} 0 ${-MOON_RADIUS}`,
  }
})

/**
 * Engraved dial on the table under the spread, with one section per position in spread order.
 * `lit` says which positions hold a card; a complete reading lights all of them. Decorative: the
 * guide text above the spread reports the same progress.
 */
export function Astrolabe(handle: Handle<{ lit?: ReadonlyArray<boolean>; complete?: boolean }>) {
  return () => {
    const { lit, complete } = handle.props
    return (
      <span aria-hidden="true" data-astrolabe data-complete={complete || undefined} mix={dialStyle}>
        <svg viewBox="-500 -500 1000 1000" fill="none">
          <circle r={RADIUS} />
          <circle r={RADIUS - 8} />
          <circle r={RADIUS - 88} />
          <path d={ticks} />
          {moons.map(({ transform, lit: shape }) => (
            <g key={transform} transform={transform}>
              <circle r={MOON_RADIUS} />
              <path data-solid d={shape} />
            </g>
          ))}
        </svg>
        <svg viewBox="-500 -500 1000 1000" fill="none">
          {[0, 1, 2].map((index) => (
            <g key={index} data-section data-lit={complete || lit?.[index] || undefined}>
              {/* A path length of 360 makes the dashes in the styles count degrees. */}
              <circle r={RADIUS - 104} pathLength={360} />
              <circle data-thick r={RADIUS - 116} pathLength={360} />
              {[-1, 0, 1].map((end) => (
                <path
                  key={end}
                  data-solid
                  style={{ '--end': `${end}` }}
                  d={`M${RADIUS - 128} 0L${RADIUS - 110} -9L${RADIUS - 92} 0L${RADIUS - 110} 9Z`}
                />
              ))}
            </g>
          ))}
        </svg>
      </span>
    )
  }
}

const dialStyle = css({
  '@keyframes pt-dial-turn': { '100%': { transform: 'rotate(360deg)' } },
  position: 'absolute',
  zIndex: -1,
  top: '50%',
  left: '50%',
  width: '700px',
  aspectRatio: '1',
  // Flattened, so the dial reads as lying on the table.
  transform: 'translate(-50%, -50%) scaleY(0.72)',
  pointerEvents: 'none',
  // Fades out behind the heading and hint above the spread.
  maskImage: 'linear-gradient(transparent 26%, black 42%)',
  '& svg': { position: 'absolute', inset: 0, width: '100%', height: '100%' },
  // The first drawing turns; the sections stay with their positions.
  '& svg:first-child': {
    color: 'var(--color-teal)',
    opacity: 0.28,
    animation: 'pt-dial-turn 240s linear infinite',
    transition: 'color 1400ms ease-out, opacity 1400ms ease-out',
  },
  '& circle, & path': { stroke: 'currentColor', strokeWidth: 1.4 },
  '& [data-thick]': { strokeWidth: 5 },
  '& [data-solid]': { fill: 'currentColor', stroke: 'none' },
  // On narrower screens the sections share the bottom of the dial, the only part in view.
  '--half': '15',
  '& [data-section]': {
    '--centre': '126deg',
    transform: 'rotate(var(--centre))',
    color: 'var(--color-teal)',
    opacity: 0.32,
    transition: 'color 900ms ease-out, opacity 900ms ease-out',
  },
  '& [data-section]:nth-child(2)': { '--centre': '90deg' },
  '& [data-section]:nth-child(3)': { '--centre': '54deg' },
  '& [data-section] > circle': {
    strokeDasharray: 'calc(var(--half) * 2px) calc(360px - var(--half) * 2px)',
    strokeDashoffset: 'calc(var(--half) * 1px)',
  },
  '& [data-section] > path': { transform: 'rotate(calc(var(--end) * var(--half) * 1deg))' },
  '& [data-section][data-lit]': { color: 'var(--color-amber)', opacity: 0.9 },
  // Grows with the cards, so the sections stay clear of the note below them.
  '@media (min-width: 768px)': { width: 'calc(440px + 47vw)' },
  '@media (min-width: 1024px)': {
    '--half': '54',
    width: '1240px',
    maskImage: 'linear-gradient(transparent 8%, black 26%)',
    '& svg:first-child': { opacity: 0.42 },
    '& [data-section]:nth-child(1)': { '--centre': '210deg' },
    '& [data-section]:nth-child(3)': { '--centre': '330deg' },
  },
  '&[data-complete] svg:first-child': { color: 'var(--color-amber)', opacity: 0.6 },
  [REDUCED]: {
    '& svg:first-child': { animation: 'none', transition: 'none' },
    '& [data-section]': { transition: 'none' },
  },
})
