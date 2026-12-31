import { useState } from 'react'
import { EVENT_TYPES, PROGRAMMES, STORY_TYPES } from '../content/sampleData'
import { SampleTag } from './SampleTag'
import { Tabs } from './Tabs'

const SETS = {
  events: { name: 'Events', unit: 'events held', slices: EVENT_TYPES },
  stories: { name: 'Stories', unit: 'stories published', slices: STORY_TYPES },
} as const
type SetId = keyof typeof SETS

const OPTIONS = (Object.keys(SETS) as SetId[]).map((id) => ({ id, name: SETS[id].name }))
const RADIUS = 80
const LENGTH = 2 * Math.PI * RADIUS
const GAP = 3

/** Events and stories by type. Pointing at a slice or its name puts its share in the middle. */
export function RingChart() {
  const [current, setCurrent] = useState<SetId>('events')
  const [active, setActive] = useState<number | null>(null)
  const { slices, unit } = SETS[current]
  const total = slices.reduce((count, slice) => count + slice.count, 0)
  const starts = slices.map((_, index) => slices.slice(0, index).reduce((count, slice) => count + slice.count, 0))
  const share = (count: number) => `${Math.round((count / total) * 100)}%`

  return (
    <figure className="panel">
      <figcaption className="panel-title">Events and stories by type <SampleTag /></figcaption>
      <Tabs label="Show" options={OPTIONS} current={current} onChange={(id) => { setCurrent(id); setActive(null) }} />
      <div className="ring-row">
        <svg viewBox="0 0 220 220" className="ring" aria-hidden="true">
          {slices.map(({ name, count }, index) => (
            <circle
              key={name} cx="110" cy="110" r={RADIUS} fill="none" stroke={PROGRAMMES[index].colour}
              strokeWidth={active === index ? 46 : 38}
              strokeDasharray={`${(count / total) * LENGTH - GAP} ${LENGTH}`}
              strokeDashoffset={-(starts[index] / total) * LENGTH}
              transform="rotate(-90 110 110)"
              onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(null)}
            />
          ))}
          <text x="110" y="112" textAnchor="middle" className="ring-value">{active === null ? total : share(slices[active].count)}</text>
          <text x="110" y="133" textAnchor="middle" className="ring-unit">{active === null ? unit : `${slices[active].count} of ${total}`}</text>
        </svg>
        <ul className="ring-list">
          {slices.map(({ name, count }, index) => (
            <li key={name} className={active === index ? 'ring-item is-active' : 'ring-item'} onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(null)}>
              <span className="swatch" style={{ background: PROGRAMMES[index].colour }} />
              <span>{name}</span>
              <span className="key-value">{count} ({share(count)})</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
