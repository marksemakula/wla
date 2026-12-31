import { Link } from 'react-router'
import { CallToAction } from '../components/CallToAction'
import { CoverageMap } from '../components/CoverageMap'
import { PageHero } from '../components/PageHero'
import { RingChart } from '../components/RingChart'
import { SampleTag } from '../components/SampleTag'
import { TrainingChart } from '../components/TrainingChart'
import { WorkChart } from '../components/WorkChart'
import { CENSUS_URL, LABOUR_SURVEY_URL } from '../content/census'
import { EMAIL } from '../content/contact'
import { KEY_FIGURES, SDG_TARGET } from '../content/impact'
import { ANNUAL_REPORTS } from '../content/sampleData'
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

      <section className="section mist">
        <div className="wrap">
          <h2 className="heading">Our work in numbers</h2>
          <p className="lede">The totals are the figures we have reported. The breakdowns are sample data until our records are added.</p>
          <div className="panels">
            <TrainingChart />
            <RingChart />
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2 className="heading">Where we work, and the women who live there</h2>
          <p className="lede">Start with Africa, then open Uganda to compare its districts and see where our programmes run.</p>
          <CoverageMap />
          <p className="source">Population and boundaries: <a href={CENSUS_URL} className="source-link">UBOS, National Population and Housing Census 2024</a>. Women earning an income: <a href={LABOUR_SURVEY_URL} className="source-link">UBOS, Labour Market Survey 2025</a>. Country outlines and lakes: Natural Earth.</p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="split-side">
            <h2 className="heading">Most women work. Fewer earn.</h2>
            <p className="lede">In Uganda, 45% of women aged 15 and above farm only to feed their own households, compared with 34% of men. Far fewer women than men do work that brings in an income.</p>
            <p className="lede">Closing that gap is why skills, leadership and enterprise sit at the centre of our projects.</p>
            <p className="source">Source: <a href={LABOUR_SURVEY_URL} className="source-link">UBOS, Labour Market Survey 2025</a>, tables 2.3 and 3.1.</p>
          </div>
          <div className="split-form"><WorkChart /></div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2 className="heading">Annual reports</h2>
          <p className="lede">Placeholder reports for the last three years, ready to be replaced with the approved versions.</p>
          <ul className="reports">
            {ANNUAL_REPORTS.map(({ year, file, summary }) => (
              <li key={year} className="report">
                <h3 className="report-year">{year}</h3>
                <p className="report-summary">{summary} <SampleTag /></p>
                <a href={file} download={`Women Lens Africa sample annual report ${year}.pdf`} className="text-link">Download PDF<span className="visually-hidden"> of the {year} sample report</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction title="Be part of our impact" body="Join us in creating measurable change and empowering more women across Africa to reach their full potential." action="Support our mission" email={EMAIL} />
    </>
  )
}
