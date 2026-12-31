import { Link } from 'react-router'
import { Aperture } from '../components/Aperture'
import { CallToAction } from '../components/CallToAction'
import { LensPattern } from '../components/LensPattern'
import { Picture } from '../components/Picture'
import { ProjectStatus } from '../components/ProjectStatus'
import { CREATIVE_FORMS } from '../content/about'
import { SDG_TARGET } from '../content/impact'
import { ARTICLES } from '../content/news'
import { DIGITAL_SKILLS, FIELDWORK } from '../content/photos'
import { PROJECTS } from '../content/projects'
import { CONTACT_PATH } from '../content/site'
import { usePageSetup } from '../lib/usePageSetup'

// An SVG image cannot offer the browser a choice of files, so the size is chosen here.
const isPhone = typeof window !== 'undefined' && window.innerWidth <= 640

const HERO_PHOTO = { src: isPhone ? FIELDWORK.small : FIELDWORK.large, alt: 'Three colleagues reviewing notes outdoors', x: 26, y: 186, width: 942, height: 628 }

export function HomePage() {
  usePageSetup('Women’s and youth voices for sustainable development')
  const [latest] = ARTICLES

  return (
    <>
      <section className="hero">
        <Aperture className="hero-aperture" photo={HERO_PHOTO} />
        <div className="wrap hero-text">
          <div className="hero-copy">
            <h1 className="hero-title">Amplifying women’s and youth voices for <span className="highlight">sustainable</span> <span className="highlight">development.</span></h1>
            <p className="hero-intro">Women Lens Africa uses storytelling, arts and culture to equip women and young people with the skills and platforms to build resilient communities and lead sustainable change.</p>
            <div className="actions">
              <Link to="/projects" className="button button-green">View our projects</Link>
              <Link to={CONTACT_PATH} className="button button-outline">Get involved</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap split">
          <div className="split-half">
            <h2 className="heading">Communities are the architects of their own future.</h2>
            <p className="lede">Women Lens Africa is a women-led social impact organisation working across Uganda. It bridges the gap between communities and decision-makers, so that women and young people can take part in public dialogue and influence policy.</p>
            <p className="lede">Arts and culture are its strategic tools, not a complementary activity.</p>
            <Link to="/about" className="text-link spaced">About the organisation</Link>
          </div>
          <ul className="forms split-half" aria-label="Creative forms used">
            {CREATIVE_FORMS.map((form) => <li key={form} className="form-name">{form}</li>)}
          </ul>
        </div>
      </section>

      <section className="section dark has-lenses">
        <LensPattern />
        <div className="wrap">
          <h2 className="heading heading-light">Projects that transform lives and communities</h2>
          <ul className="project-list">
            {PROJECTS.map(({ slug, title, body, status }) => (
              <li key={slug}>
                <Link to={`/projects#${slug}`} className="project-brief">
                  <span className="project-name">{title}</span>
                  <span className="project-body">{body}</span>
                  <ProjectStatus status={status} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="feature feature-purple">
        <div className="feature-photo"><Picture photo={DIGITAL_SKILLS} alt="Participants working in small groups outdoors" isLazy /></div>
        <div className="feature-copy">
          <h2 className="heading heading-light">Voice of Youth Africa</h2>
          <p className="lede">An initiative that amplifies youth voices and connects young entrepreneurs to mentorship, investment and growth opportunities.</p>
          <Link to="/voice-of-youth-africa" className="button button-white spaced">Explore the initiative</Link>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div className="split-half">
            <h2 className="heading narrow">Latest news</h2>
            <p className="meta">{latest.place}, <time dateTime={latest.date}>{latest.dateLabel}</time></p>
            <h3 className="subheading"><Link to={`/news/${latest.slug}`} className="title-link">{latest.title}</Link></h3>
            <p className="plain">{latest.summary}</p>
            <Link to="/news" className="text-link spaced">All news</Link>
          </div>
          <div className="split-half goal">
            <h2 className="goal-title">{SDG_TARGET.name}</h2>
            <p className="goal-text">{SDG_TARGET.text}</p>
            <Link to="/impact" className="goal-link">See our impact</Link>
          </div>
        </div>
      </section>

      <CallToAction title="Join us in making a difference" body="Together, we can create a more equitable future for African women." action="Contact us" />
    </>
  )
}
