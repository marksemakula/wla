import { Link, useParams } from 'react-router'
import { PageHero } from '../components/PageHero'
import { ARTICLES, type Article } from '../content/news'
import { usePageSetup } from '../lib/usePageSetup'
import { NotFoundPage } from './NotFoundPage'

export function ArticlePage() {
  const { slug } = useParams()
  const article = ARTICLES.find((item) => item.slug === slug)

  return article ? <ArticleView article={article} /> : <NotFoundPage />
}

function ArticleView({ article }: { readonly article: Article }) {
  const { title, place, author, date, dateLabel, paragraphs, photos } = article
  usePageSetup(title)

  return (
    <>
      <PageHero title={title}>{place}. By {author}, <time dateTime={date}>{dateLabel}</time>.</PageHero>
      <article className="section white">
        <div className="wrap split">
          <div className="split-form">
            {paragraphs.map((paragraph) => <p key={paragraph} className="article-text">{paragraph}</p>)}
            <Link to="/news" className="text-link">All news</Link>
          </div>
          <div className="split-side article-photos">
            {photos.map(({ src, alt }) => <img key={src} src={src} alt={alt} className="photo-mono article-photo" width="1024" height="681" loading="lazy" />)}
          </div>
        </div>
      </article>
    </>
  )
}
