import type { TextBlock } from './site'

/** Mission, vision and approach: wording supplied by the Executive Director, December 2026. */
export const MISSION = 'To empower girls and women with information, skills and platforms to express themselves, influence decisions and claim their rights.'

export const VISION = 'An Africa where every girl and woman is informed, heard and able to participate freely and safely in public life.'

export const APPROACH = 'We combine evidence, skills and collective action. Research informs our advocacy and programmes. Training and dedicated digital media platforms help women speak for themselves. Partnerships and sub-grants extend that work into communities.'

export const CREATIVE_FORMS = ['Theatre', 'Music', 'Dance', 'Spoken word', 'Photography', 'Film', 'Digital storytelling'] as const

export const PILLARS: readonly TextBlock[] = [
  { title: 'Human-centred design', body: 'Human-centred programming supports the equitable representation of underserved women in crucial conversations on leadership, economic empowerment and public service delivery.' },
  { title: 'Technology and media transformation', body: 'Information and digital technology transform how women engage with governance, so that they participate actively in decision-making processes.' },
  { title: 'Creative advocacy', body: 'Arts and culture are strategic tools for community engagement, storytelling and behaviour change. They turn community experience into a catalyst for accountability and action.' },
]

export const COMMITMENTS = [
  'Empowerment through education and skills development',
  'Innovation in addressing gender-specific challenges',
  'Community-driven sustainable solutions',
  'Inclusive leadership and participation',
] as const

/** Wording supplied by the Executive Director, December 2026. */
export const VALUES: readonly TextBlock[] = [
  { title: 'Inclusion', body: 'No woman is left out because of where she lives, her age, ability or status.' },
  { title: 'Truth', body: 'We stand for accurate, reliable information.' },
  { title: 'Dignity and Safety', body: 'Every girl and woman deserves to participate without abuse.' },
  { title: 'Voice and Agency', body: 'Women define their own experiences and priorities.' },
  { title: 'Accountability', body: 'We answer to the communities we serve and expect the same of leaders.' },
  { title: 'Collaboration', body: 'We are stronger working in coalition.' },
]
