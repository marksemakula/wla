import { useId } from 'react'
import { BLADES } from './blades'

const TILE_WIDTH = 336
const TILE_HEIGHT = 194
/** Reduces the 1,000-unit lens drawing to about 196 pixels. */
const SCALE = 0.2

/** One lens in the middle of the tile and a quarter at each corner, so the tiles join as a honeycomb. */
const CENTRES = [[TILE_WIDTH / 2, TILE_HEIGHT / 2], [0, 0], [TILE_WIDTH, 0], [0, TILE_HEIGHT], [TILE_WIDTH, TILE_HEIGHT]] as const

const GREYS = ['#2A2A2A', '#1C1C1C', '#242424', '#181818', '#202020', '#2E2E2E'] as const

/** Faint greyscale lenses laid behind a black section. */
export function LensPattern() {
  const id = useId()

  return (
    <svg aria-hidden="true" className="lens-pattern" width="100%" height="100%">
      <defs>
        <pattern id={id} width={TILE_WIDTH} height={TILE_HEIGHT} patternUnits="userSpaceOnUse">
          {CENTRES.map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x - 500 * SCALE} ${y - 500 * SCALE}) scale(${SCALE})`}>
              {BLADES.map((points, index) => <polygon key={points} points={points} fill={GREYS[index]} stroke="#000000" strokeWidth="12" />)}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
