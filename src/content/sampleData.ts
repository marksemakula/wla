import report2023 from '../assets/reports/wla-sample-annual-report-2023.pdf'
import report2024 from '../assets/reports/wla-sample-annual-report-2024.pdf'
import report2025 from '../assets/reports/wla-sample-annual-report-2025.pdf'

/* SAMPLE DATA. Replace every figure in this file with the organisation's own records before launch.
   Only the totals are real: 2,500 women trained, 45 events and 25 stories, as reported on the old website.
   The split by year, project, type and district is invented, and the page labels it as sample data. */

export interface Series {
  readonly name: string
  readonly colour: string
}

/** Logo colours, in an order that people with colour blindness can tell apart. */
export const PROGRAMMES: readonly Series[] = [
  { name: 'Women in Leadership', colour: '#036939' },
  { name: 'Content Creation', colour: '#663F9A' },
  { name: 'Digital Skills Training', colour: '#EB7023' },
  { name: 'Economic Empowerment', colour: '#C71F6B' },
]

/** Women trained each year, in the order of PROGRAMMES. */
export const TRAINED_BY_YEAR = [
  { year: '2025', counts: [220, 190, 370, 100] },
  { year: '2024', counts: [180, 150, 270, 160] },
  { year: '2023', counts: [140, 100, 170, 130] },
  { year: '2022', counts: [80, 40, 90, 110] },
] as const

export interface Slice {
  readonly name: string
  readonly count: number
}

export const EVENT_TYPES: readonly Slice[] = [
  { name: 'Training workshops', count: 18 },
  { name: 'Community dialogues', count: 12 },
  { name: 'Performances', count: 9 },
  { name: 'Media events', count: 6 },
]

export const STORY_TYPES: readonly Slice[] = [
  { name: 'Articles', count: 9 },
  { name: 'Films', count: 7 },
  { name: 'Photo stories', count: 5 },
  { name: 'Podcasts', count: 4 },
]

export interface Place {
  readonly name: string
  readonly reached: number
  readonly programmes: readonly string[]
  /** Where the name sits beside its marker on the map. */
  readonly label: { readonly dx: number, readonly dy: number, readonly anchor: 'start' | 'middle' | 'end' }
}

export const PLACES: readonly Place[] = [
  { name: 'Kampala', reached: 640, programmes: ['Women in Leadership', 'Content Creation', 'Digital Skills Training'], label: { dx: 0, dy: 24, anchor: 'middle' } },
  { name: 'Wakiso', reached: 520, programmes: ['Digital Skills Training', 'Economic Empowerment'], label: { dx: -10, dy: 2, anchor: 'end' } },
  { name: 'Jinja', reached: 310, programmes: ['Digital Skills Training', 'Economic Empowerment'], label: { dx: 11, dy: 2, anchor: 'start' } },
  { name: 'Mukono', reached: 280, programmes: ['Content Creation', 'Economic Empowerment'], label: { dx: 0, dy: -11, anchor: 'middle' } },
  { name: 'Gulu', reached: 230, programmes: ['Women in Leadership', 'Digital Skills Training'], label: { dx: 11, dy: 5, anchor: 'start' } },
  { name: 'Mbale', reached: 210, programmes: ['Women in Leadership', 'Economic Empowerment'], label: { dx: 11, dy: 5, anchor: 'start' } },
  { name: 'Zombo', reached: 160, programmes: ['Content Creation'], label: { dx: 11, dy: 5, anchor: 'start' } },
  { name: 'Mbarara', reached: 150, programmes: ['Women in Leadership'], label: { dx: 11, dy: 5, anchor: 'start' } },
]

export const ANNUAL_REPORTS = [
  { year: '2025', file: report2025, summary: '880 women trained, 18 events and 11 stories.' },
  { year: '2024', file: report2024, summary: '760 women trained, 14 events and 8 stories.' },
  { year: '2023', file: report2023, summary: '540 women trained, 8 events and 4 stories.' },
] as const
