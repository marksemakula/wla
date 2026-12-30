import groupWork from '../assets/digital-skills.webp'
import { CallToAction } from '../components/CallToAction'
import { PageHero } from '../components/PageHero'
import { Pattern } from '../components/Pattern'
import { usePageSetup } from '../lib/usePageSetup'

const AUDIENCES = ['Youth entrepreneurs', 'Innovators', 'Women in agribusiness'] as const

export function YouthPage() {
  usePageSetup('Voice of Youth Africa')

  return (
    <>
      <PageHero title="Voice of Youth Africa (VOYA)">Amplifying youth voices and connecting young entrepreneurs to mentorship, investment and growth opportunities.</PageHero>

      <section className="section white">
        <div className="wrap split">
          <div className="split-half">
            <h2 className="heading">Ideas and resilience need visibility and capital.</h2>
            <p className="lede">VOYA is an initiative of Women Lens Africa. It empowers young people by amplifying their voices, promoting youth entrepreneurship and connecting them to opportunities for economic growth.</p>
            <p className="lede">It was established in response to high youth unemployment and the limited opportunities open to young people in marginalised communities. Many have the creativity, resilience and ideas to build successful enterprises, yet lack visibility, mentorship and access to capital.</p>
          </div>
          <div className="split-half cut-photo"><img src={groupWork} alt="Participants working in small groups outdoors" className="photo" width="1152" height="768" /></div>
        </div>
      </section>

      <section className="section purple patterned">
        <Pattern tone="white" />
        <div className="wrap">
          <h2 className="heading heading-light">Who VOYA supports</h2>
          <ul className="audiences">{AUDIENCES.map((audience) => <li key={audience} className="audience">{audience}</li>)}</ul>
          <p className="lede">The focus is on those working at the grassroots level, who represent the majority of youth.</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div className="split-half"><h2 className="heading">Video storytelling and digital media</h2></div>
          <div className="split-half">
            <p className="plain">VOYA’s core strategy is to use video storytelling and digital media to highlight youth-led businesses, promote their work and connect them to networks of support, mentorship and investment.</p>
            <p className="lede">The aim is an ecosystem in which young people can start, grow and scale sustainable businesses that contribute to community development and economic transformation.</p>
          </div>
        </div>
      </section>

      <CallToAction title="Support a young entrepreneur" body="Speak to us about mentorship, investment or partnership with VOYA." action="Contact us" />
    </>
  )
}
