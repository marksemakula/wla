/* Uganda Bureau of Statistics (UBOS) figures, collected on 31 December 2026.
   Census: National Population and Housing Census 2024, statistics.ubos.org/nphc. The district figures
   were read from its data service. District totals fall about 4,000 short of the national female total.
   Work: Labour Market Survey 2025, tables 2.3 and 3.1, people aged 15 and above. */

export const CENSUS_URL = 'https://statistics.ubos.org/nphc/'
export const LABOUR_SURVEY_URL = 'https://www.ubos.org/wp-content/uploads/publications/05_2026Labour_Market_Survey_Report_y2025.pdf'

export const NATIONAL = { people: 45_905_417, women: 23_591_128, youngWomen: 5_702_139, paidWork: 37.4 } as const

export interface WomenAndMen {
  readonly label: string
  readonly women: number
  readonly men: number
}

/** Main form of work, as a share of each sex. */
export const WORK_TYPES: readonly WomenAndMen[] = [
  { label: 'Paid work or business', women: 38.5, men: 55.5 },
  { label: 'Farming for own use only', women: 45.0, men: 34.0 },
  { label: 'Other work for own use', women: 15.8, men: 9.4 },
]

/** Employment-to-population ratio: people who worked for pay or profit. */
export const WORK_BY_AGE: readonly WomenAndMen[] = [
  { label: '15 to 19', women: 16.8, men: 21.3 },
  { label: '20 to 24', women: 34.9, men: 51.6 },
  { label: '25 to 29', women: 43.8, men: 68.3 },
  { label: '30 to 34', women: 52.7, men: 70.4 },
  { label: '35 to 39', women: 50.8, men: 70.4 },
  { label: '40 to 44', women: 50.1, men: 68.8 },
  { label: '45 to 49', women: 53.0, men: 68.3 },
  { label: '50 to 54', women: 39.7, men: 64.7 },
  { label: '55 to 59', women: 36.7, men: 61.4 },
  { label: '60 to 64', women: 32.8, men: 53.0 },
  { label: '65 and over', women: 20.2, men: 33.1 },
]

/** The same ratio for each survey sub-region, highest for women first. */
export const WORK_BY_REGION: readonly WomenAndMen[] = [
  { label: 'Karamoja', women: 51.0, men: 42.4 },
  { label: 'Bunyoro', women: 49.2, men: 67.1 },
  { label: 'West Nile', women: 44.3, men: 47.8 },
  { label: 'Kampala', women: 43.4, men: 58.7 },
  { label: 'Lango', women: 40.9, men: 47.5 },
  { label: 'Ankole', women: 40.0, men: 58.8 },
  { label: 'Buganda', women: 39.6, men: 60.5 },
  { label: 'Tooro', women: 38.1, men: 58.3 },
  { label: 'Kigezi', women: 34.1, men: 53.5 },
  { label: 'Teso', women: 30.2, men: 41.3 },
  { label: 'Acholi', women: 29.5, men: 39.1 },
  { label: 'Busoga', women: 29.2, men: 49.2 },
  { label: 'Elgon', women: 28.2, men: 42.0 },
  { label: 'Bukedi', women: 21.7, men: 36.1 },
]
