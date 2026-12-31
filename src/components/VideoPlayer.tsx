import { useState } from 'react'

interface VideoPlayerProps {
  readonly id: string
  readonly title: string
  /** Stored on this site, so that YouTube is not contacted for it. */
  readonly cover: string
}

/** Contacts YouTube only after the visitor chooses to play the video. */
export function VideoPlayer({ id, title, cover }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <figure className="video-figure">
      {isPlaying ? (
        <iframe
          className="video"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video video-cover" aria-label={`Play video: ${title}`} onClick={() => setIsPlaying(true)}>
          <img src={cover} alt="" className="photo" width="1280" height="720" />
          <svg aria-hidden="true" className="video-play" viewBox="0 0 100 100"><polygon points="0,0 100,0 100,100 0,100" className="video-play-box" /><polygon points="36,26 76,50 36,74" fill="#000000" /></svg>
        </button>
      )}
      <figcaption className="video-title">{title}</figcaption>
    </figure>
  )
}
