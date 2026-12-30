import { BLADES } from './blades'

/** Centre x, centre y, width and opacity. */
type Lens = readonly [number, number, number, number]

/** Scattered behind the main layer, so they are seen only in part. */
const BACK: readonly Lens[] = [
  [493, 571, 171, 0.4], [321, 271, 70, 0.26], [125, 123, 124, 0.11], [161, 291, 113, 0.14], [77, 454, 63, 0.09],
  [293, 470, 111, 0.24], [363, 397, 131, 0.29], [93, 303, 98, 0.09], [430, 125, 99, 0.35], [88, 25, 74, 0.09],
  [224, 185, 100, 0.18], [99, 502, 91, 0.1], [479, 379, 125, 0.39], [162, 624, 173, 0.14], [236, 15, 67, 0.19],
  [380, 623, 157, 0.31], [409, 222, 179, 0.33], [261, 126, 69, 0.21], [130, 404, 159, 0.12], [312, 535, 100, 0.25],
  [492, 50, 90, 0.4], [365, 111, 84, 0.3], [496, 218, 96, 0.4], [313, 164, 117, 0.25], [260, 77, 73, 0.21],
  [438, 58, 78, 0.36], [88, 586, 95, 0.09], [411, 532, 106, 0.34], [226, 463, 65, 0.18], [85, 202, 109, 0.09],
]

/** Scattered in front of the main layer. */
const FRONT: readonly Lens[] = [
  [432, 377, 79, 0.55], [159, 202, 78, 0.21], [258, 111, 96, 0.33], [339, 274, 87, 0.43], [477, 628, 92, 0.61],
  [47, 250, 52, 0.11], [79, 376, 91, 0.13], [202, 626, 62, 0.26], [311, 635, 68, 0.39],
]

/** Packed closely, joining their neighbours above and below. */
const MIDDLE: readonly Lens[] = [
  [12.8, 438.9, 25.6, 0.08], [14.3, 389.5, 21.2, 0.08], [14.5, 194.4, 25.4, 0.08], [17.8, 68.5, 35.6, 0.08], [18.1, 162.2, 30.6, 0.08],
  [19.4, 558, 35.1, 0.08], [20.3, 610.4, 40, 0.08], [23.1, 8.8, 33.6, 0.08], [23.9, 356.9, 37.5, 0.08], [24.1, 235.6, 48.3, 0.08],
  [30.1, 305.5, 57.1, 0.09], [35.3, 113.9, 52, 0.09], [40.1, 407.9, 40, 0.09], [51.4, 577.8, 40, 0.1], [54.6, 494.3, 97.7, 0.1],
  [62.4, 267.3, 40, 0.11], [63.3, 617.4, 36.2, 0.11], [69.2, 432.9, 32.7, 0.11], [77.3, 42.2, 101.9, 0.12], [80.1, 558.5, 28.2, 0.12],
  [86.9, 106.3, 32.9, 0.13], [93.9, 183.7, 134.3, 0.13], [103.1, 451.7, 36.1, 0.14], [103.7, 526.4, 22.3, 0.14], [122.5, 500.6, 33.6, 0.16],
  [123.9, 84.2, 23, 0.16], [137.8, 56.6, 24.1, 0.17], [139.2, 348, 191.9, 0.17], [140.7, 26.7, 31.2, 0.17], [150.9, 463.2, 52, 0.18],
  [156.7, 586.5, 140.8, 0.19], [165.1, 237.4, 46, 0.2], [178.3, 501.9, 36, 0.21], [184.8, 191.5, 40, 0.22], [186.5, 26.1, 30.1, 0.22],
  [194.6, 450.3, 31.2, 0.23], [200.2, 106.2, 143.3, 0.23], [220.8, 430.4, 32.7, 0.25], [228.4, 14.8, 52, 0.26], [230.3, 293.1, 38.9, 0.26],
  [235.9, 612.6, 34, 0.27], [236.2, 231.9, 90.9, 0.27], [242.8, 491.2, 93.6, 0.27], [247.4, 564.9, 53.9, 0.28], [252.2, 363.8, 38, 0.28],
  [255.7, 39.7, 19.8, 0.29], [255.9, 407.8, 52, 0.29], [274.9, 168.3, 40, 0.31], [280.1, 60.8, 40, 0.31], [281.2, 91.2, 18.7, 0.32],
  [287.1, 127.1, 43.2, 0.32], [287.8, 203.5, 29.9, 0.32], [291.4, 521.8, 27.2, 0.33], [295.1, 311.4, 96.8, 0.33], [299.4, 373.7, 35.5, 0.34],
  [299.8, 633.3, 103.9, 0.34], [300.9, 250.6, 32.1, 0.34], [302.5, 557.7, 40, 0.34], [303.1, 464.5, 40, 0.34], [314.6, 156.8, 34.6, 0.35],
  [316.2, 417.5, 52, 0.35], [339, 57.1, 32.3, 0.38], [339.1, 105.5, 68, 0.38], [345.6, 376.1, 40, 0.39], [365.6, 615.5, 32.6, 0.41],
  [368.7, 216.3, 130.3, 0.42], [371.5, 64.4, 21.4, 0.42], [372.6, 22.1, 63.5, 0.42], [387.6, 135.4, 44.9, 0.44], [397.3, 323.3, 103.9, 0.45],
  [398.8, 395.6, 51.5, 0.45], [402.6, 508.9, 197.2, 0.46], [409.2, 617.8, 40, 0.46], [437.5, 242.4, 26.1, 0.5], [446.6, 388.1, 38.4, 0.51],
  [450.3, 192.2, 46.2, 0.51], [452.6, 282.6, 42, 0.52], [464.8, 608.2, 21.1, 0.53], [482.5, 431.1, 40.8, 0.55], [487.3, 72.5, 208, 0.55],
  [490.5, 583.9, 40, 0.55], [499.8, 236.1, 92, 0.55], [519.5, 345.1, 145.5, 0.55],
]

const TILE_WIDTH = 480
const TILE_HEIGHT = 640
/** Enough to cover a phone, where the section is tall and narrow. The first copy completes the top edge. */
const TILE_COPIES = [-1, 0, 1, 2, 3, 4] as const
const VIEW_HEIGHT = TILE_HEIGHT * 5

const LAYERS = [
  { id: 'lens-back', lenses: BACK },
  { id: 'lens-middle', lenses: MIDDLE },
  { id: 'lens-front', lenses: FRONT },
] as const

/** Lenses wide enough to hold a second one inside. */
const NESTING_WIDTH = 90
const NESTED_SCALE = 0.66

/** The blades are drawn on a canvas in which one lens is 980 units wide, centred on 500, 500. */
const LENS_UNITS = 980

const GREYS = ['#303030', '#202020', '#292929', '#1C1C1C', '#242424', '#353535'] as const

const place = (x: number, y: number, width: number) => `translate(${x} ${y}) scale(${(width / LENS_UNITS).toFixed(4)}) translate(-500 -500)`

/** The black copy beneath hides whatever lies behind the blades and leaves a thin gap around them. */
function LayeredLens({ lens: [x, y, width, opacity] }: { readonly lens: Lens }) {
  const sizes = width > NESTING_WIDTH ? [width, width * NESTED_SCALE] : [width]

  return sizes.map((size) => (
    <g key={size} transform={place(x, y, size)}>
      <use href="#lens-mask" />
      <use href="#lens-shape" opacity={opacity} />
    </g>
  ))
}

/** Faint greyscale lenses over the right-hand third of a black section, fading towards the left. */
export function LensPattern() {
  return (
    <svg aria-hidden="true" className="lens-pattern" viewBox={`0 0 ${TILE_WIDTH} ${VIEW_HEIGHT}`} preserveAspectRatio="xMaxYMin slice">
      <defs>
        <g id="lens-mask" fill="#000000" stroke="#000000" strokeWidth="50">
          {BLADES.map((points) => <polygon key={points} points={points} />)}
        </g>
        <g id="lens-shape">
          {BLADES.map((points, index) => <polygon key={points} points={points} fill={GREYS[index]} stroke="#000000" strokeWidth="14" />)}
        </g>
        {LAYERS.map(({ id, lenses }) => (
          <g key={id} id={id}>{lenses.map((lens) => <LayeredLens key={lens.join()} lens={lens} />)}</g>
        ))}
      </defs>
      {LAYERS.map(({ id }) => TILE_COPIES.map((copy) => <use key={`${id}${copy}`} href={`#${id}`} y={copy * TILE_HEIGHT} />))}
    </svg>
  )
}
