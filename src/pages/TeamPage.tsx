import { Aperture } from '../components/Aperture'
import { CallToAction } from '../components/CallToAction'
import { PageHero } from '../components/PageHero'
import { EMAIL, OPPORTUNITIES } from '../content/contact'
import { TEAM, type Member } from '../content/team'
import { usePageSetup } from '../lib/usePageSetup'

function MemberCard({ slug, name, role, photo, profile }: Member) {
  return (
    <article id={slug} className="member">
      <div className="member-photo">
        {photo
          ? <img src={photo} alt={`Portrait of ${name}`} className="photo photo-face" loading="lazy" />
          : <Aperture className="member-lens" />}
      </div>
      <h3 className="member-name">{name}</h3>
      <p className="member-role">{role}</p>
      {profile && (
        <details className="member-profile">
          <summary className="member-summary">Read profile<span className="visually-hidden"> of {name}</span></summary>
          {profile.map((paragraph) => <p key={paragraph} className="member-text">{paragraph}</p>)}
        </details>
      )}
    </article>
  )
}

export function TeamPage() {
  usePageSetup('Team')

  return (
    <>
      <PageHero title="Our team">A passionate, multidisciplinary team of digital innovators, civic educators and gender advocates.</PageHero>

      <section className="section white">
        <div className="wrap">
          <h2 className="heading">Diverse backgrounds, one shared vision</h2>
          <p className="lede">The team is committed to creating a more inclusive and equitable Uganda through media and digital technology.</p>
          <div className="members">{TEAM.map((member) => <MemberCard key={member.slug} {...member} />)}</div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="heading">Join our mission</h2>
          <p className="lede">We are always looking for passionate individuals to contribute to women’s empowerment across Africa.</p>
          <div className="grid grid-3">
            {OPPORTUNITIES.map(({ title, body, email }) => (
              <div key={email} className="topped">
                <h3 className="card-title">{title}</h3>
                <p className="plain">{body}</p>
                <a href={`mailto:${email}`} className="text-link spaced">{email}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction title="Ready to make a difference?" body="If you are considering a career change or wish to contribute your skills, we would be pleased to hear from you." action="Contact us today" email={EMAIL} />
    </>
  )
}
