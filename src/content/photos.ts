import contentCreation from '../assets/content-creation.webp'
import contentCreationSmall from '../assets/content-creation-small.webp'
import digitalSkills from '../assets/digital-skills.webp'
import digitalSkillsSmall from '../assets/digital-skills-small.webp'
import economicEmpowerment from '../assets/economic-empowerment.webp'
import economicEmpowermentSmall from '../assets/economic-empowerment-small.webp'
import ourStory from '../assets/our-story.webp'
import ourStorySmall from '../assets/our-story-small.webp'
import mamaKitsGroup from '../assets/mama-kits-group.webp'
import mamaKitsGroupSmall from '../assets/mama-kits-group-small.webp'
import mamaKitsHandover from '../assets/mama-kits-handover.webp'
import mamaKitsHandoverSmall from '../assets/mama-kits-handover-small.webp'
import womenInLeadership from '../assets/women-in-leadership.webp'
import womenInLeadershipSmall from '../assets/women-in-leadership-small.webp'
import fieldwork from '../assets/fieldwork.webp'
import fieldworkSmall from '../assets/fieldwork-small.webp'

/** One photograph at two sizes, so that phones do not download the large file. */
export interface Photo {
  readonly large: string
  readonly small: string
  readonly largeWidth: number
}

/** Width in pixels of every small file. */
export const SMALL_WIDTH = 1200

export const CONTENT_CREATION: Photo = { large: contentCreation, small: contentCreationSmall, largeWidth: 2200 }
export const DIGITAL_SKILLS: Photo = { large: digitalSkills, small: digitalSkillsSmall, largeWidth: 2200 }
export const ECONOMIC_EMPOWERMENT: Photo = { large: economicEmpowerment, small: economicEmpowermentSmall, largeWidth: 2200 }
export const WOMEN_IN_LEADERSHIP: Photo = { large: womenInLeadership, small: womenInLeadershipSmall, largeWidth: 2200 }
export const OUR_STORY: Photo = { large: ourStory, small: ourStorySmall, largeWidth: 2200 }
export const FIELDWORK: Photo = { large: fieldwork, small: fieldworkSmall, largeWidth: 2048 }
export const MAMA_KITS_GROUP: Photo = { large: mamaKitsGroup, small: mamaKitsGroupSmall, largeWidth: 2160 }
export const MAMA_KITS_HANDOVER: Photo = { large: mamaKitsHandover, small: mamaKitsHandoverSmall, largeWidth: 2160 }
