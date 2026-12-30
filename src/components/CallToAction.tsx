import { Link } from 'react-router'
import { CONTACT_PATH } from '../content/site'

interface CallToActionProps {
  readonly title: string
  readonly body: string
  readonly action: string
  /** An email address to write to. Leave out to link to the contact page. */
  readonly email?: string
}

export function CallToAction({ title, body, action, email }: CallToActionProps) {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <div className="cta-text">
          <h2 className="cta-title">{title}</h2>
          <p className="cta-body">{body}</p>
        </div>
        {email
          ? <a href={`mailto:${email}`} className="button button-black">{action}</a>
          : <Link to={CONTACT_PATH} className="button button-black">{action}</Link>}
      </div>
    </section>
  )
}
