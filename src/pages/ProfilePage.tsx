import { Link, useParams } from 'react-router'
import { PageHero } from '../components/PageHero'
import { TEAM, type Member } from '../content/team'
import { usePageSetup } from '../lib/usePageSetup'
import { NotFoundPage } from './NotFoundPage'

export function ProfilePage() {
  const { slug } = useParams()
  const member = TEAM.find((item) => item.slug === slug && item.profile)

  return member ? <ProfileView member={member} /> : <NotFoundPage />
}

function ProfileView({ member }: { readonly member: Member }) {
  const { name, role, photo, profile = [] } = member
  usePageSetup(name)

  return (
    <>
      <PageHero title={name}>{role}</PageHero>
      <section className="section white">
        <div className="wrap profile">
          {photo && <img src={photo} alt={`Portrait of ${name}`} className="profile-photo" />}
          <div>
            {profile.map((paragraph) => <p key={paragraph} className="article-text">{paragraph}</p>)}
            <Link to="/team" className="text-link">Meet the whole team</Link>
          </div>
        </div>
      </section>
    </>
  )
}
