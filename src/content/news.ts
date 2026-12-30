import group from '../assets/mama-kits-group.webp'
import handover from '../assets/mama-kits-handover.webp'

interface NewsPhoto {
  readonly src: string
  readonly alt: string
}

export interface Article {
  readonly slug: string
  readonly title: string
  readonly place: string
  readonly author: string
  readonly date: string
  readonly dateLabel: string
  readonly summary: string
  readonly paragraphs: readonly string[]
  readonly photos: readonly NewsPhoto[]
}

/** Newest first. */
export const ARTICLES: readonly Article[] = [
  {
    slug: 'nda-donates-mama-kits-to-alur-kingdom',
    title: 'NDA donates mama kits to Alur Kingdom',
    place: 'Zombo',
    author: 'Edna Piyic',
    date: '2025-11-25',
    dateLabel: '25 November 2025',
    summary: 'The National Drug Authority has donated 100 mama kits to Alur Kingdom to support clean and safe deliveries.',
    paragraphs: [
      'The National Drug Authority (NDA) has donated 100 mama kits to Alur Kingdom to support safe pregnancy. The kingdom still has impoverished communities that lack proper health facilities, and some facilities remain at Health Centre II level.',
      'President Museveni recently pledged, during his campaign rallies, to elevate most Health Centre IIs to Health Centre IIIs and Health Centre IVs to district hospitals. He also promised to construct a district hospital in Zombo District.',
      'However, facilities alone will mean little to mothers who have no mama kits for a clean and safe delivery. This prompted the NDA to present the kits to the Alur King on his coronation, so that his subjects may have safe deliveries.',
      'Maternal mortality remains a concern in Alur Kingdom. The Uganda Demographic and Health Survey 2011 recorded 438 maternal deaths per 100,000 live births. In Nebbi, postpartum haemorrhage was the leading cause of maternal death between July 2020 and June 2021.',
      'Fred Kalungi Kabuye, the NDA communications officer, said the kits are intended for teenage mothers who are unable to provide for themselves. He cautioned teenagers against alcohol and drug abuse, which he linked to early sex and teenage pregnancy.',
      'He said the NDA will continue its partnership with Alur Kingdom to reduce maternal mortality and the incorrect dosage of medicines. Overdosing and underdosing, he noted, can lead to drug resistance.',
      'He also called upon the community to work with the NDA to stop unlicensed clinics, drug shops and quack health operators. “It’s a collective responsibility to have people in the community report their neighbours who are having unlicensed drug shops,” he said.',
      'Emmanuel Omirambe, the NDA West Nile regional manager, cautioned the people of Alur Kingdom against taking drug concoctions that the authority has not approved.',
    ],
    photos: [
      { src: handover, alt: 'Officials present a mama kit at the Alur Kingdom ceremony' },
      { src: group, alt: 'Guests and kingdom officials at the Alur Kingdom ceremony' },
    ],
  },
]
