import { useState } from 'react'
import { WORK_BY_AGE, WORK_BY_REGION, WORK_TYPES } from '../content/census'
import { Tabs } from './Tabs'

const VIEWS = {
  type: { name: 'Type of work', rows: WORK_TYPES, max: 60, note: 'Main form of work among women and men aged 15 and above. The small remainder did unpaid training, volunteered or did not say.' },
  region: { name: 'Sub-region', rows: WORK_BY_REGION, max: 75, note: 'Share of women and men aged 15 and above who worked for pay or profit, in each sub-region.' },
  age: { name: 'Age', rows: WORK_BY_AGE, max: 75, note: 'Share of women and men who worked for pay or profit, in each age group.' },
} as const
type ViewId = keyof typeof VIEWS

const OPTIONS = (Object.keys(VIEWS) as ViewId[]).map((id) => ({ id, name: VIEWS[id].name }))

/** Women's work beside men's, from the UBOS Labour Market Survey. */
export function WorkChart() {
  const [view, setView] = useState<ViewId>('type')
  const { rows, max, note } = VIEWS[view]

  return (
    <figure className="work">
      <figcaption className="panel-title">How women and men work</figcaption>
      <Tabs label="Compare by" options={OPTIONS} current={view} onChange={setView} />
      <p className="panel-hint">{note}</p>
      <ul className="legend">
        <li><span className="swatch swatch-women" />Women</li>
        <li><span className="swatch swatch-men" />Men</li>
      </ul>
      <table className="pairs">
        <thead className="visually-hidden"><tr><th>Group</th><th>Women and men, per cent</th></tr></thead>
        <tbody>
          {rows.map(({ label, women, men }) => (
            <tr key={label} className="pair">
              <th scope="row" className="pair-label">{label}</th>
              <td className="pair-bars">
                {([['Women', women, 'bar-women'], ['Men', men, 'bar-men']] as const).map(([who, value, tone]) => (
                  <span key={who} className="pair-line">
                    <span className="visually-hidden">{who}</span>
                    <span className="pair-track"><span className={`bar ${tone}`} style={{ width: `${(value / max) * 100}%` }} /></span>
                    <span className="pair-value">{value.toFixed(1)}%</span>
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
