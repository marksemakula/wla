import beth from '../assets/beth-rosalie-nakayenze.webp'
import cedric from '../assets/cedric-pande.webp'
import lorna from '../assets/lorna-nagawa.webp'
import ruth from '../assets/ruth-nagudi.webp'

export interface Member {
  readonly slug: string
  readonly name: string
  readonly role: string
  /** A general description of the role, shown on the team tile. */
  readonly summary: string
  /** Leave out until a portrait is supplied. The lens is shown instead. */
  readonly photo?: string
  /** The profile page and its link appear once this is supplied. */
  readonly profile?: readonly string[]
}

export const TEAM: readonly Member[] = [
  {
    slug: 'ruth-nagudi', name: 'Ruth Nagudi', role: 'Executive Director', summary: 'Provides overall leadership, sets the strategic direction and represents the organisation to partners and the public.', photo: ruth,
    profile: [
      'Ruth is a Communications Specialist and Gender Justice Advocate with eight years of experience in designing and implementing gender-responsive media projects. She is a certified Social Innovator for Reclaiming Spaces for Women and is deeply committed to advancing women’s participation in public discourse, both online and offline.',
      'Her academic background is in Information Management and in Journalism and Communication. She combines strategic communication, media advocacy and gender expertise to amplify women’s voices and promote inclusive storytelling that drives social change.',
    ],
  },
  { slug: 'beth-rosalie-nakayenze', name: 'Beth Rosalie Nakayenze', role: 'Deputy Executive Director', summary: 'Supports the Executive Director in leading the organisation and oversees its day-to-day operations.', photo: beth },
  {
    slug: 'lorna-nagawa', name: 'Lorna Nagawa', role: 'Head of Programmes', summary: 'Leads the design, delivery and quality of programmes, and ensures that they serve the mission.', photo: lorna,
    profile: [
      'Lorna is a lawyer specialising in gender and human rights law, dedicated to advancing equality and justice through legal aid and advocacy. She expands access to justice for marginalised communities, especially women, by combining legal expertise with storytelling and policy engagement.',
      'Across several human rights organisations, she has led community legal education programmes, offered legal representation and contributed to policy reforms that promote inclusion.',
    ],
  },
  {
    slug: 'cedric-pande', name: 'Cedric Pande', role: 'Programme Manager', summary: 'Plans and coordinates programme activities, budgets and partners from start to finish.', photo: cedric,
    profile: [
      'Cedric is a projects and administrative professional with over six years of experience in project management and community engagement across the NGO and government sectors. He is skilled in project planning, financial management and stakeholder coordination.',
      'He holds a Bachelor’s Degree in Environmental Science from Uganda Christian University, with certifications in Project Planning and Management, Digital Journalism, and AI in Journalism. His interests include environmental sustainability, climate change advocacy and digital transformation in development work.',
    ],
  },
  { slug: 'lukwago-joshua-morris', name: 'Lukwago Joshua Morris', role: 'Cinematographer', summary: 'Films and photographs the stories that carry the voices of women and young people.' },
  { slug: 'nathan-ochige', name: 'Nathan Ochige', role: 'Production Manager', summary: 'Coordinates the schedules, crews and resources behind every media production.' },
]
