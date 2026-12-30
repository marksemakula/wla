import { KEY_FIGURES } from '../content/impact'

export function KeyFigures() {
  return (
    <section className="figures" aria-label="Impact in numbers">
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
