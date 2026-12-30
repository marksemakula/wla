import { useState } from 'react'

interface VideoPlayerProps {
  readonly id: string
  readonly title: string
}

/** Contacts YouTube only after the visitor chooses to play the video. */
export function VideoPlayer({ id, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  if (isPlaying) {
    return (
      <iframe
        className="video"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    )
  }

  return (
    <button type="button" className="video video-cover" onClick={() => setIsPlaying(true)}>
      <svg aria-hidden="true" className="video-play" viewBox="0 0 100 100"><polygon points="0,0 100,0 100,100 0,100" fill="#EB7023" /><polygon points="36,26 76,50 36,74" fill="#000000" /></svg>
      <span className="video-title"><span className="visually-hidden">Play video: </span>{title}</span>
    </button>
  )
}
