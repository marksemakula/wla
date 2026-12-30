import { SMALL_WIDTH, type Photo } from '../content/photos'

interface PictureProps {
  readonly photo: Photo
  readonly alt: string
  /** CSS object-position, used to keep faces in frame. */
  readonly focus?: string
  readonly isLazy?: boolean
}

/** Fills its box. The browser picks the file that suits the screen; the photograph is up to 880 pixels wide in the layout. */
export function Picture({ photo, alt, focus, isLazy = false }: PictureProps) {
  return (
    <img
      src={photo.large}
      srcSet={`${photo.small} ${SMALL_WIDTH}w, ${photo.large} ${photo.largeWidth}w`}
      sizes="(max-width: 860px) 100vw, 880px"
      alt={alt}
      className="photo"
      style={focus ? { objectPosition: focus } : undefined}
      width="2200"
      height="1467"
      loading={isLazy ? 'lazy' : undefined}
    />
  )
}
