import { CallToAction } from '../components/CallToAction'
import { PageHero } from '../components/PageHero'
import { ProjectStatus } from '../components/ProjectStatus'
import { EMAIL } from '../content/contact'
import { IMPACT_AREAS, PROJECTS } from '../content/projects'
import { usePageSetup } from '../lib/usePageSetup'

export function ProjectsPage() {
  usePageSetup('Projects')

  return (
    <>
      <PageHero title="Our key projects">Discover the initiatives that are transforming lives and communities.</PageHero>

      <section className="section white">
        <div className="wrap projects">
          {PROJECTS.map(({ slug, title, body, status, photo, alt, focus }) => (
            <article key={slug} id={slug} className="project">
              <div className="project-photo"><img src={photo} alt={alt} className="photo" style={{ objectPosition: focus }} width="1152" height="768" loading="lazy" /></div>
              <div className="project-copy">
                <ProjectStatus status={status} />
                <h2 className="project-title">{title}</h2>
                <p className="plain">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="heading">Project impact areas</h2>
          <p className="lede">Our projects span multiple sectors to create comprehensive empowerment.</p>
          <div className="grid grid-3">
            {IMPACT_AREAS.map(({ title, body }) => <div key={title} className="topped"><h3 className="card-title">{title}</h3><p className="plain">{body}</p></div>)}
          </div>
        </div>
      </section>

      <CallToAction title="Support our projects" body="Your support can help us expand our reach and create greater impact in communities across Africa." action="Partner with us" email={EMAIL} />
    </>
  )
}
