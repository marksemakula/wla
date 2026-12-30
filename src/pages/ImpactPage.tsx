import { Link } from 'react-router'
import { CallToAction } from '../components/CallToAction'
import { PageHero } from '../components/PageHero'
import { EMAIL } from '../content/contact'
import { KEY_FIGURES, SDG_TARGET } from '../content/impact'
import { usePageSetup } from '../lib/usePageSetup'

export function ImpactPage() {
  usePageSetup('Impact')

  return (
    <>
      <PageHero title="Our impact">Measurable progress for women and young people in the communities we serve.</PageHero>

      <section className="section white">
        <div className="wrap split">
          <div className="split-half"><h2 className="heading">{SDG_TARGET.name}</h2></div>
          <div className="split-half">
            <p className="quote-text">{SDG_TARGET.text}</p>
            <p className="lede">Our training, events and published stories contribute to this target.</p>
            <dl className="record">
              {KEY_FIGURES.map(({ value, label }) => (
                <div key={label} className="record-row"><dt>{label}</dt><dd className="record-value">{value}</dd></div>
              ))}
            </dl>
            <Link to="/projects" className="text-link spaced">See the projects behind this work</Link>
          </div>
        </div>
      </section>

      <CallToAction title="Be part of our impact" body="Join us in creating measurable change and empowering more women across Africa to reach their full potential." action="Support our mission" email={EMAIL} />
    </>
  )
}
