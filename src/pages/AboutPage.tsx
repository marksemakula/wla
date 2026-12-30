import { CallToAction } from '../components/CallToAction'
import { PageHero } from '../components/PageHero'
import { Picture } from '../components/Picture'
import { APPROACH, COMMITMENTS, CREATIVE_FORMS, MISSION, PILLARS, VALUES, VISION } from '../content/about'
import { OUR_STORY } from '../content/photos'
import { usePageSetup } from '../lib/usePageSetup'

export function AboutPage() {
  usePageSetup('About')

  return (
    <>
      <PageHero title="About Women Lens Africa">Amplifying women’s and youth leadership across Uganda through the power of arts, culture and creative expression.</PageHero>

      <section className="section white">
        <div className="wrap split">
          <div className="split-half">
            <h2 className="heading">Transforming Governance and Amplifying Women’s Voices Through Media and Technology</h2>
            <p className="lede">Women Lens Africa (WLA) is a women-led social impact organisation working across Uganda to amplify the voices, leadership and agency of women and young people.</p>
            <p className="lede">Sustainable development is most effective when communities are active architects of their own future, rather than passive beneficiaries. Women and youth possess lived experience, indigenous knowledge and innovative solutions that deserve to shape the policies, programmes and investments affecting their lives.</p>
            <p className="lede">The organisation creates inclusive platforms where they participate meaningfully in public dialogue, influence policy processes and contribute to sustainable socio-economic transformation.</p>
          </div>
          <div className="split-half cut-photo"><Picture photo={OUR_STORY} alt="Handwoven African baskets in bright colours and patterns" /></div>
        </div>
      </section>

      <section className="statements">
        <div className="statement statement-orange"><h2 className="statement-title">Our mission</h2><p className="statement-text">{MISSION}</p></div>
        <div className="statement statement-purple"><h2 className="statement-title">Our vision</h2><p className="statement-text">{VISION}</p></div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="heading heading-light">Our approach</h2>
          <p className="approach">{APPROACH}</p>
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
