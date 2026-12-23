import { css } from 'remix/component'

const MOBILE = '@media (max-width: 767px)'
export const spreadHeaderStyle = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '6px',
  textAlign: 'center',
  // Room for the position labels that sit above placed cards.
  marginBottom: '24px',
})
export const spreadTitleStyle = css({
  margin: 0,
  fontFamily: 'var(--font-display)',
  fontSize: '28px',
  fontWeight: 400,
  lineHeight: 1.1,
  color: 'var(--color-text)',
})
export const spreadInstructionStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  alignItems: 'baseline',
  columnGap: '12px',
  rowGap: '4px',
  margin: 0,
})
export const guideTextStyle = css({ fontSize: '17px', color: 'var(--color-text)' })
export const guideProgressStyle = css({ fontSize: '14px', color: 'var(--color-teal)' })
export const idleTitleStyle = css({
  margin: 0,
  fontFamily: 'var(--font-display)',
  fontSize: '24px',
  lineHeight: 1.1,
  color: 'var(--color-amber)',
})
export const idleCopyStyle = css({
  margin: 0,
  fontSize: '16px',
  lineHeight: 1.45,
  textWrap: 'balance',
  color: 'var(--color-text)',
})
// Idle places are disabled; let clicks reach the spread so it can point to the question.
export const idleSpreadStyle = css({
  '&[data-idle]': { cursor: 'pointer' },
  '&[data-idle] button': { pointerEvents: 'none' },
})
export const revealAllStyle = css({ alignSelf: 'center', marginTop: '8px' })
export const commitmentStyle = css({
  margin: 0,
  minHeight: '36px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  '& svg': { color: 'var(--color-amber)' },
  fontSize: '12px',
  lineHeight: 1.5,
  color: 'var(--color-text-muted)',
})

export const wideOnlyStyle = css({ [MOBILE]: { display: 'none' } })
export const mobileOnlyStyle = css({ '@media (min-width: 768px)': { display: 'none' } })

export const emptySlotStyle = css({
  position: 'relative',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  minWidth: '48px',
  minHeight: '116px',
  aspectRatio: '240 / 330',
  border: '1px solid var(--color-control-border)',
  borderRadius: 'var(--radius-card)',
  background: 'color-mix(in srgb, var(--color-surface) 82%, transparent)',
  '--frame-color': 'color-mix(in srgb, var(--color-teal) 55%, transparent)',
  gap: '8px',
  color: 'var(--color-text-muted)',
  fontFamily: 'inherit',
  fontSize: '11px',
  cursor: 'pointer',
  '& [data-slot-number], & [data-slot-name]': {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
  },
  '& [data-slot-name]': { fontWeight: 600, letterSpacing: '1px' },
  '& [data-slot-icon]': { lineHeight: 0, color: 'var(--color-border)' },
  '& [data-slot-hint]': { fontFamily: 'var(--font-body)', fontSize: '12px' },
  '& [data-slot-prompt]': {
    position: 'absolute',
    bottom: '32px',
    maxWidth: '90%',
    textAlign: 'center',
    fontFamily: 'var(--font-body)',
    fontSize: '13px',
  },
  '&[data-eligible]': {
    borderColor: 'var(--color-teal)',
    background: 'var(--color-selected-surface)',
    '--frame-color': 'var(--color-focus)',
  },
  '&[data-eligible] [data-slot-icon], &[data-eligible] [data-slot-name], &[data-eligible] [data-slot-hint]':
    { color: 'var(--color-teal)' },
  '&:disabled': { cursor: 'default', borderColor: 'var(--color-border)' },
  // Clears the larger corner leaves.
  '@media (min-width: 1024px)': { '& [data-slot-prompt]': { bottom: '60px' } },
  [MOBILE]: {
    '& [data-slot-prompt], & [data-slot-hint]': { display: 'none' },
    '&[data-eligible]': { borderRadius: 'var(--radius-control)' },
    '&[data-eligible] [data-slot-name]': { fontSize: '8px' },
  },
  '&:focus-visible': { outline: '2px solid var(--color-focus)', outlineOffset: '2px' },
})
export const faceDownStyle = css({
  boxSizing: 'border-box',
  position: 'relative',
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  maxWidth: '100%',
  minWidth: '48px',
  minHeight: '48px',
  aspectRatio: '240 / 330',
  padding: 0,
  border: '1px solid var(--color-teal)',
  borderRadius: '12px',
  background: 'var(--color-card-back) url(/cards/card-back.webp) center / contain no-repeat',
  boxShadow: '0 14px 28px rgba(0, 0, 0, 0.5)',
  cursor: 'pointer',
  '@keyframes pt-ember': { '0%': { opacity: 0.35 }, '100%': { opacity: 1 } },
  '&:not(:disabled)': { borderColor: 'var(--color-amber)' },
  // A card that can be revealed glows from underneath.
  '&:not(:disabled)::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    boxShadow: '0 10px 36px rgba(241, 166, 75, 0.55)',
    pointerEvents: 'none',
    animation: 'pt-ember 1.8s ease-in-out infinite alternate',
  },
  '@media (prefers-reduced-motion: reduce)': {
    '&:not(:disabled)::after': { animation: 'none' },
  },
  '&:focus-visible': { outline: '2px solid var(--color-focus)', outlineOffset: '2px' },
})
