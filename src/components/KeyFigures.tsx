import { KEY_FIGURES } from '../content/impact'
import { Pattern } from './Pattern'

export function KeyFigures() {
  return (
    <section className="figures" aria-label="Impact in numbers">
      <div className="figures-drift"><Pattern tone="black" /></div>
      <dl className="wrap figures-grid">
        {KEY_FIGURES.map(({ value, label }) => (
          <div key={label} className="figure">
            <dt className="figure-label">{label}</dt>
            <dd className="figure-value">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
