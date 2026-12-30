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

const OPENING = '860,500 680,812 320,812 140,500 320,188 680,188'

/** The lens ring from the logo, redrawn with straight blades. It can hold a black-and-white photograph. */
export function Aperture({ className, photo }: ApertureProps) {
  const id = useId()

  return (
    <svg className={className} viewBox="0 66 1000 868" role={photo ? 'img' : undefined} aria-label={photo?.alt} aria-hidden={photo ? undefined : true}>
      {photo && (
        <>
          <clipPath id={id}><polygon points={OPENING} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <image href={photo.src} x={photo.x} y={photo.y} width={photo.width} height={photo.height} className="photo-mono" />
          </g>
        </>
      )}
      {BLADES.map((points, index) => (
        <polygon key={points} points={points} fill={RING_COLOURS[index]} className="blade" strokeWidth="12" strokeLinejoin="miter" />
      ))}
    </svg>
  )
}
