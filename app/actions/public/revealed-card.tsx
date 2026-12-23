import type { Handle } from 'remix/component'
import { css, on, ref } from 'remix/component'

import type { CardInterpretation } from '../../domain/tarot/reading.ts'
import { lightSpillStyle } from './magic.styles.ts'
import { Sparkles } from './sparkles.tsx'

const seedOf = (text: string) => [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0)

const REVEAL_FLIP_DURATION_MS = 620
const REVEAL_FLIP_EASING = 'cubic-bezier(0.3, 0.7, 0.2, 1)'

/** A `settled` card was revealed before a reload: it shows face up without replaying effects. */
export function RevealedCard(handle: Handle<{ card: CardInterpretation; settled?: boolean }>) {
  return () => {
    const { card, settled } = handle.props
    return (
      <div data-front-frame mix={frontFrameStyle}>
        <div
          mix={[
            flipCardStyle,
            ref((flipCard, signal) => {
              const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
              if (handle.props.settled || motion.matches || !flipCard.animate) return
              let animation: Animation
              try {
                // One card turns over as a whole, so its two faces never show the table behind.
                animation = flipCard.animate(
                  [
                    { transform: 'rotateY(-180deg) scale(1)' },
                    { transform: 'rotateY(-90deg) scale(1.06)', offset: 0.5 },
                    { transform: 'rotateY(0deg) scale(1)' },
                  ],
                  { duration: REVEAL_FLIP_DURATION_MS, easing: REVEAL_FLIP_EASING },
                )
              } catch {
                return
              }
              const settle = () => animation.cancel()
              motion.addEventListener('change', (event) => event.matches && settle(), { signal })
              signal.addEventListener('abort', settle, { once: true })
            }),
          ]}
        >
          <div aria-hidden="true" data-back-face mix={backFaceStyle} />
          <div data-front-face mix={frontFaceStyle}>
            <img
              src={`/cards/developer/fronts/${card.cardId}.webp`}
              alt=""
              aria-hidden="true"
              data-front-art
              decoding="async"
              width="492"
              height="700"
              mix={[
                frontImageStyle,
                on('error', (event) => {
                  event.currentTarget.hidden = true
                }),
              ]}
            />
          </div>
        </div>
        {!settled && (
          <>
            <span mix={lightSpillStyle} />
            <Sparkles
              count={10}
              mode="burst"
              seed={seedOf(card.cardId)}
              reach={110}
              delayMs={180}
            />
          </>
        )}
      </div>
    )
  }
}

const frontFrameStyle = css({
  position: 'relative',
  borderRadius: 'var(--radius-card)',
  width: '100%',
  maxWidth: '100%',
  aspectRatio: '82 / 116',
  alignSelf: 'center',
  perspective: '900px',
})
const flipCardStyle = css({
  position: 'absolute',
  inset: 0,
  transformStyle: 'preserve-3d',
})
const frontFaceStyle = css({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  borderRadius: 'var(--radius-card)',
  boxShadow: '0 16px 32px rgba(0, 0, 0, 0.5)',
  background: 'var(--color-card-back)',
  backfaceVisibility: 'hidden',
  pointerEvents: 'none',
})
const backFaceStyle = css({
  position: 'absolute',
  inset: 0,
  borderRadius: 'var(--radius-card)',
  backfaceVisibility: 'hidden',
  pointerEvents: 'none',
  background: 'var(--color-card-back) url(/cards/card-back.webp) center / contain no-repeat',
  transform: 'rotateY(180deg)',
})
const frontImageStyle = css({
  position: 'absolute',
  inset: 0,
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  '&[hidden]': { display: 'none' },
})
