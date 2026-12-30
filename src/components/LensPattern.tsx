import type { CSSProperties } from 'react'
import { BLADES } from './blades'

interface Lens {
  /** Centre of the lens, as a percentage of the section. */
  readonly left: number
  readonly top: number
  /** Width in pixels on a wide screen. */
  readonly size: number
  readonly opacity: number
}

/** Scattered over the right-hand third only. Each lens is one flat shade, fainter towards the left. */
const LENSES: readonly Lens[] = [
  { left: 67.7, top: -0.5, size: 28, opacity: 0.06 },
  { left: 67.7, top: 32.6, size: 28, opacity: 0.06 },
  { left: 68.1, top: 76.9, size: 28, opacity: 0.07 },
  { left: 68.2, top: 21.7, size: 28, opacity: 0.07 },
  { left: 68.5, top: 91.2, size: 28, opacity: 0.07 },
  { left: 68.5, top: 40.5, size: 44, opacity: 0.07 },
  { left: 68.8, top: 49.6, size: 44, opacity: 0.07 },
  { left: 69.4, top: 100.7, size: 70, opacity: 0.08 },
  { left: 69.9, top: 69.9, size: 44, opacity: 0.08 },
  { left: 70.3, top: 9.6, size: 70, opacity: 0.08 },
  { left: 73.1, top: 58.7, size: 105, opacity: 0.11 },
  { left: 73.3, top: 46.4, size: 28, opacity: 0.11 },
  { left: 74.6, top: 83.0, size: 150, opacity: 0.13 },
  { left: 75.2, top: -0.8, size: 105, opacity: 0.14 },
  { left: 75.4, top: 98.3, size: 28, opacity: 0.14 },
  { left: 76.7, top: 28.5, size: 210, opacity: 0.15 },
  { left: 78.2, top: 49.8, size: 44, opacity: 0.17 },
  { left: 79.3, top: 101.5, size: 70, opacity: 0.18 },
  { left: 79.3, top: 69.8, size: 44, opacity: 0.19 },
  { left: 80.8, top: -0.4, size: 28, opacity: 0.2 },
  { left: 82.6, top: 9.1, size: 70, opacity: 0.23 },
  { left: 84.0, top: 100.4, size: 44, opacity: 0.25 },
  { left: 84.1, top: 85.8, size: 105, opacity: 0.25 },
  { left: 85.2, top: 37.4, size: 28, opacity: 0.27 },
  { left: 86.7, top: 16.7, size: 44, opacity: 0.29 },
  { left: 86.9, top: 8.6, size: 28, opacity: 0.29 },
  { left: 87.2, top: 56.5, size: 210, opacity: 0.29 },
  { left: 88.2, top: 28.7, size: 70, opacity: 0.31 },
  { left: 88.2, top: 96.4, size: 44, opacity: 0.31 },
  { left: 88.3, top: 77.1, size: 44, opacity: 0.31 },
  { left: 90.4, top: 36.6, size: 28, opacity: 0.34 },
  { left: 91.3, top: 19.1, size: 44, opacity: 0.36 },
  { left: 92.2, top: 82.8, size: 70, opacity: 0.37 },
  { left: 92.8, top: 95.4, size: 70, opacity: 0.38 },
  { left: 93.0, top: 1.1, size: 150, opacity: 0.38 },
  { left: 93.4, top: 25.5, size: 44, opacity: 0.39 },
  { left: 95.5, top: 88.6, size: 28, opacity: 0.42 },
  { left: 96.0, top: 51.0, size: 28, opacity: 0.43 },
  { left: 96.6, top: 71.8, size: 105, opacity: 0.44 },
  { left: 96.8, top: 58.9, size: 28, opacity: 0.45 },
  { left: 96.8, top: 38.1, size: 105, opacity: 0.45 },
  { left: 98.4, top: 19.5, size: 70, opacity: 0.47 },
  { left: 99.5, top: 83.1, size: 44, opacity: 0.49 },
  { left: 100.0, top: 28.7, size: 28, opacity: 0.5 },
  { left: 100.1, top: 52.5, size: 70, opacity: 0.5 },
  { left: 100.2, top: 9.3, size: 44, opacity: 0.5 },
  { left: 100.3, top: 62.3, size: 28, opacity: 0.5 },
  { left: 100.5, top: 0.4, size: 44, opacity: 0.5 },
  { left: 101.8, top: 99.6, size: 150, opacity: 0.5 },
]

const GREYS = ['#2E2E2E', '#1F1F1F', '#282828', '#1B1B1B', '#232323', '#333333'] as const

/** The layout is drawn for a 1,440-pixel window. Lenses shrink with narrower ones and never grow. */
const styleOf = ({ left, top, size, opacity }: Lens): CSSProperties => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `min(${size}px, ${(size / 14.4).toFixed(2)}vw)`,
  opacity,
})

/** Faint greyscale lenses laid behind a black section. */
export function LensPattern() {
  return (
    <div aria-hidden="true" className="lens-pattern">
      {LENSES.map((lens) => (
        <svg key={`${lens.left}-${lens.top}`} className="lens" viewBox="0 66 1000 868" style={styleOf(lens)}>
          {BLADES.map((points, index) => <polygon key={points} points={points} fill={GREYS[index]} stroke="#000000" strokeWidth="12" />)}
        </svg>
      ))}
    </div>
  )
}
