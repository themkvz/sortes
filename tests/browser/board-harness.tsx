import { createRoot } from 'remix/component'

import { ReadingBoard } from '../../app/actions/public/reading-board.tsx'

// Two boards on one page, so tests can show that one never takes focus from the other.
createRoot(document.body).render(
  <>
    <div data-board="first">
      <ReadingBoard />
    </div>
    <div data-board="second">
      <ReadingBoard />
    </div>
  </>,
)
