import { useId } from 'react'
import { BLADES } from './blades'
import { RING_COLOURS } from '../content/site'

interface AperturePhoto {
  readonly src: string
  readonly alt: string
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}

interface ApertureProps {
  readonly className: string
  readonly photo?: AperturePhoto
}

/** How much of the photograph's colour is kept. The home page style `.feature-photo .photo` uses the same amount. */
const COLOUR_KEPT = 0.07

const OPENING = '860,500 680,812 320,812 140,500 320,188 680,188'

/** The lens ring from the logo, redrawn with straight blades. It can hold a photograph. */
export function Aperture({ className, photo }: ApertureProps) {
  const id = useId()

  return (
    <svg className={className} viewBox="0 66 1000 868" role={photo ? 'img' : undefined} aria-label={photo?.alt} aria-hidden={photo ? undefined : true}>
      {photo && (
        <>
          <clipPath id={id}><polygon points={OPENING} /></clipPath>
          {/* Safari ignores CSS filters inside an SVG, so the filter is drawn here. */}
          <filter id={`${id}-muted`} colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1">
            <feColorMatrix type="saturate" values={String(COLOUR_KEPT)} />
          </filter>
          <g clipPath={`url(#${id})`}>
            <image href={photo.src} x={photo.x} y={photo.y} width={photo.width} height={photo.height} filter={`url(#${id}-muted)`} />
          </g>
        </>
      )}
      {BLADES.map((points, index) => (
        <polygon key={points} points={points} fill={RING_COLOURS[index]} className="blade" strokeWidth="12" strokeLinejoin="miter" />
      ))}
    </svg>
  )
}
