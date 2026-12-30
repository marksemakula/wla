import { PageHero } from '../components/PageHero'
import { VideoPlayer } from '../components/VideoPlayer'
import { YOUTUBE_CHANNEL } from '../content/contact'
import { VIDEOS } from '../content/media'
import { usePageSetup } from '../lib/usePageSetup'

export function MediaPage() {
  usePageSetup('Audio and video')

  return (
    <>
      <PageHero title="Audio and video">Stay informed about our latest initiatives and stories.</PageHero>
      <section className="section white">
        <div className="wrap split">
          <div className="split-form">{VIDEOS.map((video) => <VideoPlayer key={video.id} {...video} />)}</div>
          <div className="split-side">
            <h2 className="heading heading-small">Watch on YouTube</h2>
            <p className="plain">More from Women Lens Africa is available on our channel.</p>
            <a href={YOUTUBE_CHANNEL} className="text-link spaced" target="_blank" rel="noopener">Visit our YouTube channel</a>
          </div>
        </div>
      </section>
    </>
  )
}
