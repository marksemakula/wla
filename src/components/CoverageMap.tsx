import { useState, type PointerEvent } from 'react'
import { NATIONAL, WORK_BY_REGION } from '../content/census'
import africa from '../content/maps/africa.json'
import uganda from '../content/maps/uganda.json'
import { PLACES } from '../content/sampleData'
import { SampleTag } from './SampleTag'
import { Tabs } from './Tabs'

type District = (typeof uganda.districts)[number]
type View = 'africa' | 'uganda'

const PAID_WORK = new Map(WORK_BY_REGION.map(({ label, women }) => [label, women]))
const placeOf = (district: District) => PLACES.find(({ name }) => name === district.name)
const percent = (part: number, whole: number) => (part / whole) * 100
const count = (value: number) => value.toLocaleString('en-GB')
const oneDecimal = (value: number) => `${value.toFixed(1)}%`

interface Measure {
  readonly name: string
  readonly note: string
  readonly value: (district: District) => number
  readonly show: (value: number) => string
  /** Lowest value of each band after the first. */
  readonly steps: readonly number[]
  readonly bands: readonly string[]
}

const MEASURES = {
  programmes: {
    name: 'Our programmes', note: 'Women reached in each programme district.',
    value: (district) => placeOf(district)?.reached ?? 0, show: (value) => value ? `${count(value)} women reached` : 'No programme yet',
    steps: [1, 200, 300, 500], bands: ['No programme yet', '1 to 199', '200 to 299', '300 to 499', '500 or more'],
  },
  women: {
    name: 'Women', note: 'Women and girls of all ages, Census 2024.',
    value: ({ women }) => women, show: (value) => `${count(value)} women and girls`,
    steps: [90_000, 125_000, 150_000, 200_000], bands: ['Under 90,000', '90,000 to 124,999', '125,000 to 149,999', '150,000 to 199,999', '200,000 or more'],
  },
  youth: {
    name: 'Youth', note: 'People aged 18 to 30, both sexes, as a share of everyone in the district, Census 2024.',
    value: ({ youth, people }) => percent(youth, people), show: (value) => `${oneDecimal(value)} aged 18 to 30`,
    steps: [20, 22, 24, 26], bands: ['Under 20%', '20% to 21.9%', '22% to 23.9%', '24% to 25.9%', '26% or more'],
  },
  work: {
    name: 'Women earning', note: 'Women aged 15 and above who worked for pay or profit, Labour Market Survey 2025. Published by sub-region, so neighbouring districts share a figure.',
    value: ({ region }) => PAID_WORK.get(region) ?? 0, show: (value) => `${oneDecimal(value)} of women earn an income`,
    steps: [30, 35, 40, 45], bands: ['Under 30%', '30% to 34.9%', '35% to 39.9%', '40% to 44.9%', '45% or more'],
  },
} as const satisfies Record<string, Measure>
type MeasureId = keyof typeof MEASURES

const VIEW_OPTIONS = [{ id: 'africa', name: 'Africa' }, { id: 'uganda', name: 'Uganda' }] as const
const MEASURE_OPTIONS = (Object.keys(MEASURES) as MeasureId[]).map((id) => ({ id, name: MEASURES[id].name }))
const SHADES = ['#ECE7F2', '#CDBCE2', '#A587CC', '#7C55AE', '#4B2A78'] as const
const COVERED = uganda.districts.flatMap((district) => {
  const place = placeOf(district)
  return place ? [{ district, place }] : []
})

interface Tip {
  readonly x: number
  readonly y: number
  readonly title: string
  readonly text?: string
}

function DistrictFacts({ district }: { readonly district: District }) {
  const place = placeOf(district)

  return (
    <>
      <h3 className="map-place">{district.name}</h3>
      <p className="map-region">{district.region} sub-region</p>
      <dl className="record map-record">
        <div className="record-row"><dt>Women and girls</dt><dd className="record-value">{count(district.women)}</dd></div>
        <div className="record-row"><dt>Share of population</dt><dd className="record-value">{oneDecimal(percent(district.women, district.people))}</dd></div>
        <div className="record-row"><dt>Aged 18 to 30, both sexes</dt><dd className="record-value">{oneDecimal(percent(district.youth, district.people))}</dd></div>
        <div className="record-row"><dt>Women earning, sub-region</dt><dd className="record-value">{oneDecimal(PAID_WORK.get(district.region) ?? 0)}</dd></div>
        <div className="record-row"><dt>Households in subsistence</dt><dd className="record-value">{oneDecimal(percent(district.subsistence, district.households))}</dd></div>
      </dl>
      <p className="map-programmes"><strong>Our programmes</strong> <SampleTag /></p>
      {place
        ? <p className="plain">{place.reached} women reached through {place.programmes.join(', ')}.</p>
        : <p className="plain">No programme here yet.</p>}
    </>
  )
}

function CountryFacts({ onOpen }: { readonly onOpen: () => void }) {
  return (
    <>
      <h3 className="map-place">Uganda</h3>
      <p className="map-region">East Africa</p>
      <dl className="record map-record">
        <div className="record-row"><dt>Women and girls</dt><dd className="record-value">{count(NATIONAL.women)}</dd></div>
        <div className="record-row"><dt>Share of population</dt><dd className="record-value">{oneDecimal(percent(NATIONAL.women, NATIONAL.people))}</dd></div>
        <div className="record-row"><dt>Women aged 18 to 30</dt><dd className="record-value">{oneDecimal(percent(NATIONAL.youngWomen, NATIONAL.women))}</dd></div>
        <div className="record-row"><dt>Women earning an income</dt><dd className="record-value">{oneDecimal(NATIONAL.paidWork)}</dd></div>
        <div className="record-row"><dt>Programme districts <SampleTag /></dt><dd className="record-value">{PLACES.length}</dd></div>
      </dl>
      <button type="button" className="button button-black map-open" onClick={onOpen}>Explore the districts</button>
    </>
  )
}

/** Africa with Uganda picked out, and Uganda by district. Every district is also in the list, for keyboards and small screens. */
export function CoverageMap() {
  const [view, setView] = useState<View>('africa')
  const [measureId, setMeasureId] = useState<MeasureId>('programmes')
  const [chosenId, setChosenId] = useState('102')
  const [tip, setTip] = useState<Tip | null>(null)
  const measure: Measure = MEASURES[measureId]
  const chosen = uganda.districts.find(({ id }) => id === chosenId) ?? uganda.districts[0]
  const bandOf = (district: District) => measure.steps.filter((step) => measure.value(district) >= step).length

  const showTip = (event: PointerEvent<SVGElement>, title: string, text?: string) => {
    if (event.pointerType === 'touch') return
    const box = event.currentTarget.ownerSVGElement?.parentElement?.getBoundingClientRect()
    // Half the widest tip, so that it stays inside the map.
    const edge = 110
    if (box) setTip({ x: Math.min(Math.max(event.clientX - box.left, edge), box.width - edge), y: event.clientY - box.top, title, text })
  }
  const openView = (next: View) => { setView(next); setTip(null) }

  return (
    <div className="map">
      <div className="map-controls">
        <Tabs label="Map" options={VIEW_OPTIONS} current={view} onChange={openView} />
        {view === 'uganda' && <Tabs label="Colour the districts by" options={MEASURE_OPTIONS} current={measureId} onChange={setMeasureId} />}
      </div>
      <div className="map-body">
        <div className="map-canvas" onPointerLeave={() => setTip(null)}>
          {view === 'africa' ? (
            <svg viewBox={`0 0 ${africa.width} ${africa.height}`} className="map-svg" role="img" aria-label="Map of Africa with Uganda highlighted">
              {africa.countries.map(({ name, path }) => name === 'Uganda'
                ? <path key={name} d={path} className="country country-home" onClick={() => openView('uganda')} onPointerMove={(event) => showTip(event, 'Uganda', 'Select to see the districts')} />
                : <path key={name} d={path} className="country" onPointerMove={(event) => showTip(event, name)} />)}
              <path d={`M${africa.uganda[0]} ${africa.uganda[1]}L${africa.uganda[0] + 92} ${africa.uganda[1] + 84}`} className="map-leader" />
              <text x={africa.uganda[0] + 98} y={africa.uganda[1] + 98} className="map-country-name">Uganda</text>
            </svg>
          ) : (
            <svg viewBox={`-4 -4 ${uganda.width + 8} ${uganda.height + 8}`} className="map-svg" role="img" aria-label={`Map of Uganda by district. ${measure.note}`}>
              {uganda.districts.map((district) => (
                <path
                  key={district.id} d={district.path} className="district" fill={SHADES[bandOf(district)]}
                  onClick={() => setChosenId(district.id)}
                  onPointerMove={(event) => showTip(event, district.name, measure.show(measure.value(district)))}
                />
              ))}
              <path d={uganda.lakes} className="lake" />
              <path d={chosen.path} className="district-chosen" />
              {COVERED.map(({ district, place }) => (
                <g key={district.id} className="pin" transform={`translate(${district.x} ${district.y})`} onClick={() => setChosenId(district.id)} onPointerMove={(event) => showTip(event, district.name, measure.show(measure.value(district)))}>
                  <path d="M0 -8L7 -4L7 4L0 8L-7 4L-7 -4Z" className="pin-mark" />
                  <text x={place.label.dx} y={place.label.dy} textAnchor={place.label.anchor} className="pin-name">{place.name}</text>
                </g>
              ))}
            </svg>
          )}
          {tip && <div className="map-tip" style={{ left: tip.x, top: tip.y }}><strong>{tip.title}</strong>{tip.text && <span>{tip.text}</span>}</div>}
          {view === 'uganda' && (
            <div className="map-legend">
              <p className="map-legend-title">{measure.note} {measureId === 'programmes' && <SampleTag />}</p>
              <ul className="legend">
                {measure.bands.map((band, index) => <li key={band}><span className="swatch" style={{ background: SHADES[index] }} />{band}</li>)}
                <li><svg viewBox="-8 -9 16 18" className="legend-pin" aria-hidden="true"><path d="M0 -8L7 -4L7 4L0 8L-7 4L-7 -4Z" className="pin-mark" /></svg>Programme district</li>
              </ul>
            </div>
          )}
        </div>
        <div className="map-side" aria-live="polite">
          {view === 'africa' ? <CountryFacts onOpen={() => openView('uganda')} /> : (
            <>
              <label className="map-choose">
                <span className="map-choose-label">Choose a district or city</span>
                <select className="field-input" value={chosenId} onChange={(event) => setChosenId(event.target.value)}>
                  {uganda.districts.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
              </label>
              <DistrictFacts district={chosen} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
