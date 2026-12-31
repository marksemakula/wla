import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { Picture } from '../components/Picture'
import { ARTICLES } from '../content/news'
import { usePageSetup } from '../lib/usePageSetup'

export function NewsPage() {
  usePageSetup('News')

  return (
    <>
      <PageHero title="News and updates">Our latest initiatives, stories and developments in women’s empowerment across Africa.</PageHero>
      <section className="section white">
        <div className="wrap projects">
          {ARTICLES.map(({ slug, title, place, date, dateLabel, summary, photos: [cover] }) => (
            <article key={slug} className="project">
              <div className="project-photo"><Picture photo={cover.photo} alt={cover.alt} /></div>
              <div className="project-copy">
                <p className="meta">{place}, <time dateTime={date}>{dateLabel}</time></p>
                <h2 className="project-title"><Link to={`/news/${slug}`} className="title-link">{title}</Link></h2>
                <p className="plain">{summary}</p>
                <Link to={`/news/${slug}`} className="text-link spaced">Read the article<span className="visually-hidden">: {title}</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
