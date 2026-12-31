import { INSTAGRAM, LINKEDIN, TIKTOK, WHATSAPP, YOUTUBE } from './socialIcons'

export const EMAIL = 'info@womenlensafrica.org'
export const PHONE = { display: '+256 779 895 466', link: 'tel:+256779895466' } as const
export const ADDRESS = ['Ntinda Complex, Block C, Second Floor', 'Kampala, Uganda'] as const

export const VISITING = [
  { title: 'Office hours', lines: ['Monday to Friday, 9:00 am to 5:00 pm', 'Saturday, 9:00 am to 1:00 pm'] },
  { title: 'Meetings', lines: ['Appointments are recommended', 'Walk-in visitors are welcome'] },
  { title: 'Languages', lines: ['English, Luganda and Swahili'] },
] as const

export const YOUTUBE_CHANNEL = 'https://youtube.com/@womenlensafrica'

export const SOCIAL_LINKS = [
  { name: 'WhatsApp channel', icon: WHATSAPP, url: 'https://whatsapp.com/channel/0029VaappRSGk1FqPr6u121k' },
  { name: 'Instagram', icon: INSTAGRAM, url: 'https://www.instagram.com/womenlensafrica' },
  { name: 'YouTube', icon: YOUTUBE, url: YOUTUBE_CHANNEL },
  { name: 'LinkedIn', icon: LINKEDIN, url: 'https://www.linkedin.com/company/103590439/' },
  { name: 'TikTok', icon: TIKTOK, url: 'https://vm.tiktok.com/ZMHWxDkDoLjX6-s2QDD/' },
] as const

export const OPPORTUNITIES = [
  { title: 'Full-time positions', body: 'Join the core team and make a lasting contribution to women’s empowerment.', email: 'careers@womenlensafrica.org' },
  { title: 'Volunteering', body: 'Contribute your skills and time in support of our programmes and initiatives.', email: 'volunteer@womenlensafrica.org' },
  { title: 'Internships', body: 'Gain valuable experience while contributing to meaningful change.', email: 'internships@womenlensafrica.org' },
] as const
