import { useState } from 'react'
import { PROGRAMMES, TRAINED_BY_YEAR } from '../content/sampleData'
import { SampleTag } from './SampleTag'

const sum = (counts: readonly number[]) => counts.reduce((total, count) => total + count, 0)
const TOTALS = PROGRAMMES.map((_, index) => sum(TRAINED_BY_YEAR.map(({ counts }) => counts[index])))
const WIDEST_YEAR = Math.max(...TRAINED_BY_YEAR.map(({ counts }) => sum(counts)))

/** Women trained each year. Choosing a project shows that project alone. */
export function TrainingChart() {
  const [chosen, setChosen] = useState<number | null>(null)
  const scale = chosen === null ? WIDEST_YEAR : Math.max(...TRAINED_BY_YEAR.map(({ counts }) => counts[chosen]))

  return (
    <figure className="panel">
      <figcaption className="panel-title">Women trained each year <SampleTag /></figcaption>
      <p className="panel-hint">Choose a project to see it on its own.</p>
      <div className="years">
        {TRAINED_BY_YEAR.map(({ year, counts }) => (
          <div key={year} className="year">
            <span className="year-name">{year}</span>
            <span className="year-bar">
              {counts.map((count, index) => (chosen === null || chosen === index) && (
                <span
                  key={PROGRAMMES[index].name}
                  className="year-part"
                  title={`${PROGRAMMES[index].name}, ${year}: ${count} women`}
                  style={{ width: `${(count / scale) * 100}%`, background: PROGRAMMES[index].colour }}
                />
              ))}
            </span>
            <span className="year-total">{(chosen === null ? sum(counts) : counts[chosen]).toLocaleString('en-GB')}</span>
          </div>
        ))}
      </div>
      <div className="keys" role="group" aria-label="Projects">
        {PROGRAMMES.map(({ name, colour }, index) => (
          <button key={name} type="button" className="key" aria-pressed={chosen === index} onClick={() => setChosen(chosen === index ? null : index)}>
            <span className="swatch" style={{ background: colour }} />
            <span>{name}</span>
            <span className="key-value">{TOTALS[index]}</span>
          </button>
        ))}
      </div>
    </figure>
  )
}
