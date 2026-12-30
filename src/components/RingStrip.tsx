import { useId } from 'react'
import { RING_COLOURS } from '../content/site'

const STEP = 40

/** Woven band in the six colours of the logo. All shapes are straight-edged. */
export function RingStrip() {
  const id = useId()

  return (
    <svg aria-hidden="true" className="ring-strip" width="100%" height="14">
      <defs>
        <pattern id={id} width={STEP * RING_COLOURS.length} height="14" patternUnits="userSpaceOnUse">
          {RING_COLOURS.map((colour, index) => {
            const x = index * STEP
            const points = index % 2 ? `${x},0 ${x + 14},14 ${x + 34},14 ${x + 20},0` : `${x},14 ${x + 14},0 ${x + 34},0 ${x + 20},14`
            return <polygon key={colour} points={points} fill={colour} />
          })}
        </pattern>
      </defs>
      <rect width="100%" height="14" fill={`url(#${id})`} />
    </svg>
  )
}
