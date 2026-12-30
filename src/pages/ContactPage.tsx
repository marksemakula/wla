import { MessageForm } from '../components/MessageForm'
import { PageHero } from '../components/PageHero'
import { ADDRESS, EMAIL, PHONE, SOCIAL_LINKS, VISITING } from '../content/contact'
import { usePageSetup } from '../lib/usePageSetup'

export function ContactPage() {
  usePageSetup('Contact')

  return (
    <>
      <PageHero title="Contact us">We would be pleased to hear from you and explore how we can work together to empower women across the continent.</PageHero>

      <section className="section white">
        <div className="wrap split">
          <div className="split-form">
            <h2 className="heading">Send us a message</h2>
            <p className="lede">Write to us about partnership, volunteering or our work.</p>
            <MessageForm />
          </div>
          <div className="split-side">
            <h2 className="heading heading-small">Get in touch</h2>
            <div className="ruled"><h3 className="subheading">Email</h3><a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a></div>
            <div className="ruled"><h3 className="subheading">Telephone</h3><a href={PHONE.link} className="text-link">{PHONE.display}</a></div>
            <div className="ruled"><h3 className="subheading">Follow us</h3>
              <div className="inline-links">{SOCIAL_LINKS.map(({ name, url }) => <a key={name} href={url} className="text-link" target="_blank" rel="noopener">{name}</a>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark patterned">
        <div className="wrap">
          <h2 className="heading heading-light">Visit our office</h2>
          <p className="lede">Our office is open for partnerships, collaborations and community engagement.</p>
          <div className="visit">
            <div><h3 className="visit-title">Address</h3>{ADDRESS.map((line) => <p key={line} className="plain">{line}</p>)}</div>
            {VISITING.map(({ title, lines }) => <div key={title}><h3 className="visit-title">{title}</h3>{lines.map((line) => <p key={line} className="plain">{line}</p>)}</div>)}
          </div>
        </div>
      </section>
    </>
  )
}
