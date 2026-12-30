import contentCreation from '../assets/content-creation.webp'
import { CallToAction } from '../components/CallToAction'
import { PageHero } from '../components/PageHero'
import { COMMITMENTS, CREATIVE_FORMS, FOCUS_AREAS, MISSION, PILLARS, VALUES, VISION } from '../content/about'
import { usePageSetup } from '../lib/usePageSetup'

export function AboutPage() {
  usePageSetup('About')

  return (
    <>
      <PageHero title="About Women Lens Africa">Amplifying women’s and youth leadership across Uganda through the power of arts, culture and creative expression.</PageHero>

      <section className="section white">
        <div className="wrap split">
          <div className="split-half">
            <h2 className="heading">Transforming governance through media and technology</h2>
            <p className="lede">Women Lens Africa (WLA) is a women-led social impact organisation working across Uganda to amplify the voices, leadership and agency of women and young people.</p>
            <p className="lede">Sustainable development is most effective when communities are active architects of their own future, rather than passive beneficiaries. Women and youth possess lived experience, indigenous knowledge and innovative solutions that deserve to shape the policies, programmes and investments affecting their lives.</p>
            <p className="lede">The organisation creates inclusive platforms where they participate meaningfully in public dialogue, influence policy processes and contribute to sustainable socio-economic transformation.</p>
          </div>
          <div className="split-half cut-photo"><img src={contentCreation} alt="Two women reviewing content on a mobile phone" className="photo" width="1152" height="768" /></div>
        </div>
      </section>

      <section className="statements">
        <div className="statement statement-orange"><h2 className="statement-title">Our mission</h2><p className="statement-text">{MISSION}</p></div>
        <div className="statement statement-purple"><h2 className="statement-title">Our vision</h2><p className="statement-text">{VISION}</p></div>
      </section>

      <section id="areas" className="section white">
        <div className="wrap">
          <h2 className="heading">Where this work applies</h2>
          <p className="lede">The mission directs women’s and youth participation towards four areas of development.</p>
          <ul className="areas">{FOCUS_AREAS.map((area) => <li key={area} className="area">{area}</li>)}</ul>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="heading heading-light">How we do it</h2>
          <div className="grid grid-3">
            {PILLARS.map(({ title, body }) => (
              <div key={title} className="card card-white"><h3 className="card-title">{title}</h3><p className="plain">{body}</p></div>
            ))}
          </div>
          <p className="lede">Creative advocacy draws on {CREATIVE_FORMS.slice(0, -1).join(', ').toLowerCase()} and {CREATIVE_FORMS[CREATIVE_FORMS.length - 1].toLowerCase()}.</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2 className="heading">Our values</h2>
          <div className="grid grid-3 values">
            {VALUES.map(({ title, body }) => <div key={title} className="topped"><h3 className="card-title">{title}</h3><p className="plain">{body}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="split-half"><h2 className="heading">What we commit to</h2></div>
          <ul className="ruled-list split-half">{COMMITMENTS.map((item) => <li key={item} className="ruled">{item}</li>)}</ul>
        </div>
      </section>

      <CallToAction title="Work with Women Lens Africa" body="We welcome partners, volunteers and collaborators." action="Contact us" />
    </>
  )
}
