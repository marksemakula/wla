export interface NavItem {
  readonly label: string
  readonly path: string
}

export interface TextBlock {
  readonly title: string
  readonly body: string
}

export const ORGANISATION = 'Women Lens Africa'

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Voice of Youth', path: '/voice-of-youth-africa' },
  { label: 'Impact', path: '/impact' },
  { label: 'Team', path: '/team' },
  { label: 'News', path: '/news' },
  { label: 'Media', path: '/media' },
]

export const CONTACT_PATH = '/contact'

export const DEVELOPER = { name: 'Inzozi Partners', url: 'https://www.inzozi.co' } as const

/** Colours of the lens ring in the logo, clockwise from the top. */
export const RING_COLOURS = ['#EC2127', '#036939', '#EB7023', '#7A3F1D', '#663F9A', '#FFDC10'] as const
