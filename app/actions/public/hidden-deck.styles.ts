import { css } from 'remix/component'

export const deckSectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  marginTop: '18px',
  '@media (max-width: 767px)': { marginTop: 0 },
})
export const deckLabelRowStyle = css({ display: 'flex', alignItems: 'center', gap: '14px' })
export const deckRuleStyle = css({
  flex: '1 1 auto',
  height: '1px',
  background: 'var(--color-border)',
})
export const deckCopyStyle = css({
  flex: '0 0 auto',
  fontFamily: 'var(--font-mono)',
  fontSize: '11px',
  letterSpacing: '0.08em',
  color: 'var(--color-text-muted)',
})
export const deckGridStyle = css({
  boxSizing: 'border-box',
  // Idle choices are disabled; let clicks reach the grid so it can point to the question.
  '&[data-idle]': { cursor: 'pointer' },
  '&[data-idle] > button': { pointerEvents: 'none' },
  // Flex rather than a fixed grid, so the deck stays centred as placed cards leave it.
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '12px 34px',
  width: '100%',
  // Three cards and their gaps, so a fourth always wraps.
  maxWidth: '270px',
  margin: '0 auto',
  '& > button': { flex: '0 0 64px' },
  '@media (min-width: 1024px)': {
    flexWrap: 'nowrap',
    gap: '14px',
    maxWidth: '1000px',
    minHeight: '156px',
    padding: '0 0 16px',
    alignItems: 'flex-start',
    // The shallow arc follows the cards still in the deck, set per card in --deck-offset.
    '& > button': {
      flex: '0 0 82px',
      transform: 'translateY(var(--deck-offset, 0px)) rotate(var(--deck-tilt, 0deg))',
    },
  },
})
// The button is the still hit area; its ::before is the card, free to float, lift and leave.
export const cardBackStyle = css({
  '@keyframes pt-float': { '0%': { translate: '0 0' }, '100%': { translate: '0 -4px' } },
  boxSizing: 'border-box',
  position: 'relative',
  aspectRatio: '82 / 116',
  padding: 0,
  border: '1px dashed transparent',
  borderRadius: '12px',
  background: 'transparent',
  cursor: 'pointer',
  '&::before': {
    content: '""',
    boxSizing: 'border-box',
    position: 'absolute',
    inset: '-1px',
    border: '1px solid var(--color-teal)',
    borderRadius: 'inherit',
    background: 'var(--color-card-back) url(/cards/card-back.webp) center / contain no-repeat',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.45)',
    transition:
      'opacity 280ms ease-out, transform 280ms cubic-bezier(0.16, 1, 0.3, 1), border-color 280ms ease-out, box-shadow 280ms ease-out',
    animation: 'pt-float 3.4s ease-in-out var(--float-delay, 0s) infinite alternate',
    pointerEvents: 'none',
  },
  // Dimmed rather than transparent, so the table does not show through the cards.
  '&:disabled:not([data-picked])': { filter: 'brightness(0.6)' },
  // A placed card lifts out of the deck and leaves an empty outline behind.
  '&[data-picked], &[data-dragging]': { borderColor: 'var(--color-border)' },
  // After its lift-out, a placed card leaves the deck and the remaining cards close the gap.
  '&[data-picked]': { display: 'none', transition: 'display 280ms allow-discrete' },
  '&[data-dragging]': { cursor: 'grabbing' },
  '&[data-picked]::before, &[data-dragging]::before': {
    opacity: 0,
    transform: 'translateY(-24px) scale(0.92)',
  },
  '&[data-selected]::before': {
    borderColor: 'var(--color-amber)',
    boxShadow: '0 16px 30px rgba(241, 166, 75, 0.38)',
  },
  '&[data-selected]::before, &[data-selected] > [data-badge]': { transform: 'translateY(-10px)' },
  '@media (hover: hover) and (pointer: fine)': {
    '&:not(:disabled):not([data-selected]):not([data-dragging]):hover::before': {
      borderColor: 'var(--color-amber)',
      boxShadow: '0 16px 30px rgba(241, 166, 75, 0.38)',
    },
  },
  '@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)': {
    '&:not(:disabled):not([data-selected]):not([data-dragging]):hover::before': {
      transform: 'translateY(-10px)',
    },
  },
  '@media (prefers-reduced-motion: reduce)': {
    '&[data-picked]': { transition: 'none' },
    '&::before': { animation: 'none', transition: 'none' },
  },
  '&:focus-visible': { outline: '2px solid var(--color-focus)', outlineOffset: '2px' },
})
