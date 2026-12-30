import contentCreation from '../assets/content-creation.webp'
import digitalSkills from '../assets/digital-skills.webp'
import economicEmpowerment from '../assets/economic-empowerment.webp'
import womenInLeadership from '../assets/women-in-leadership.webp'
import type { TextBlock } from './site'

export interface Project {
  readonly slug: string
  readonly title: string
  readonly body: string
  readonly status: 'Active' | 'Completed'
  readonly photo: string
  readonly alt: string
  /** CSS object-position, used to keep faces in frame. */
  readonly focus: string
}

export const PROJECTS: readonly Project[] = [
  { slug: 'women-in-leadership', title: 'Women in Leadership', body: 'Leadership development and mentorship programmes.', status: 'Active', photo: womenInLeadership, alt: 'Three women listening in a meeting', focus: '50% 40%' },
  { slug: 'content-creation', title: 'Content Creation', body: 'Content that amplifies women’s voices on development issues.', status: 'Active', photo: contentCreation, alt: 'Two women reviewing content on a mobile phone', focus: '50% 30%' },
  { slug: 'digital-skills-training', title: 'Digital Skills Training', body: 'Comprehensive digital literacy programmes for women entrepreneurs.', status: 'Active', photo: digitalSkills, alt: 'Participants working in small groups outdoors', focus: '50% 60%' },
  { slug: 'economic-empowerment', title: 'Economic Empowerment', body: 'Microfinance and business development support.', status: 'Completed', photo: economicEmpowerment, alt: 'Shopkeeper at the counter of her store', focus: '50% 45%' },
]

export const IMPACT_AREAS: readonly TextBlock[] = [
  { title: 'Skills development', body: 'Building technical and life skills for sustainable empowerment.' },
  { title: 'Economic empowerment', body: 'Creating pathways to financial independence and entrepreneurship.' },
  { title: 'Community development', body: 'Strengthening communities through women’s leadership.' },
]
