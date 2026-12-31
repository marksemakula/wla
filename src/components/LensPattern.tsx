import { BLADES } from './blades'

/** Centre x, centre y, width and opacity. */
type Lens = readonly [number, number, number, number]

/** Drawn in order: the first few are partly hidden, the last few sit on top. Opacity falls away from the bottom right corner. */
const LENSES: readonly Lens[] = [
  [256, 257, 111, 0.11], [408, 190, 138, 0.13], [140, 369, 141, 0.08], [336, 451, 82, 0.26], [446, 362, 146, 0.28],
  [253, 479, 107, 0.19], [344, 366, 90, 0.23], [492, 82, 182, 0.07], [335, 245, 152, 0.21], [338, 462, 148, 0.37],
  [484, 259, 108, 0.28], [160, 195, 103, 0.04], [86, 395, 112, 0.07], [485, 433, 70, 0.5], [269, 364, 73, 0.25],
  [233, 134, 71, 0.05], [196, 416, 72, 0.19], [192, 493, 73, 0.2], [418, 407, 54, 0.43], [80, 305, 46, 0.03],
  [464, 341, 46, 0.38], [208, 275, 46, 0.14], [475, 501, 54, 0.52], [330, 59, 54, 0.03], [39, 471, 46, 0.03],
  [275, 76, 54, 0.02], [156, 331, 40, 0.12], [73, 510, 40, 0.06], [384, 348, 54, 0.35], [306, 148, 40, 0.1],
  [144, 452, 46, 0.14], [360, 123, 54, 0.1], [431, 194, 54, 0.19], [88, 252, 46, 0.02], [148, 273, 54, 0.08],
  [133, 509, 46, 0.13], [246, 200, 46, 0.11], [212, 335, 54, 0.18], [381, 38, 46, 0.02], [421, 304, 53, 0.32],
  [254, 510, 46, 0.27], [327, 326, 64, 0.32], [214, 182, 54, 0.08], [131, 298, 76, 0.09],
]

const VIEW_SIZE = 480

/** The blades are drawn on a canvas in which one lens is 980 units wide, centred on 500, 500. */
const LENS_UNITS = 980

const GREYS = ['#647C80', '#5A7175', '#60777B', '#576D71', '#5D7478', '#688084'] as const

/** Faint greyscale lenses in the bottom right corner of the grey projects section, fading to the left and upwards. */
export function LensPattern() {
  return (
    <svg aria-hidden="true" className="lens-pattern" viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}>
      <defs>
        {/* A copy in the background colour hides whatever lies behind the blades and leaves a thin gap around them. */}
        <g id="lens-mask" fill="var(--teal-grey)" stroke="var(--teal-grey)" strokeWidth="50">
          {BLADES.map((points) => <polygon key={points} points={points} />)}
        </g>
        <g id="lens-shape">
          {BLADES.map((points, index) => <polygon key={points} points={points} fill={GREYS[index]} stroke="var(--teal-grey)" strokeWidth="14" />)}
        </g>
      </defs>
      {LENSES.map(([x, y, width, opacity]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${(width / LENS_UNITS).toFixed(4)}) translate(-500 -500)`}>
          <use href="#lens-mask" />
          <use href="#lens-shape" opacity={opacity} />
        </g>
      ))}
    </svg>
  )
}
