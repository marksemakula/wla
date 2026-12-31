import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { App } from './App'

const renderPage = (path: string) =>
  renderToString(<StaticRouter location={path}><App /></StaticRouter>)

describe('footer', () => {
  afterEach(() => vi.useRealTimers())

  test('shows the current year without an edit', () => {
    vi.useFakeTimers({ now: new Date(2027, 0, 1) })
    expect(renderPage('/')).toMatch(/©[^A-Z]*2027/)
  })

  test('credits Inzozi and links to the public social profiles', () => {
    const [, footer] = renderPage('/').split('<footer')
    expect(footer).toContain('href="https://www.inzozi.co"')
    expect(footer).toContain('href="https://www.instagram.com/womenlensafrica"')
    expect(footer).not.toContain('/admin/')
  })
})

describe('site pages', () => {
  test.each([
    ['/', 'Economic Empowerment', 'Target 5.5'],
    ['/about', 'claim their rights', 'freely and safely in public life', 'Partnerships and sub-grants', 'Voice and Agency', 'expect the same of leaders'],
    ['/projects', 'Microfinance and business development support', 'Complete', 'Community development'],
    ['/voice-of-youth-africa', 'Women in agribusiness', 'marginalised communities'],
    ['/impact', '2,500+', 'Stories produced and published', 'full and effective participation', 'breakdowns are sample data', 'numbers reached are sample figures', '23,591,128', 'Annual reports', 'annual report 2024.pdf'],
    ['/team', 'Lukwago Joshua Morris', 'Coordinates the schedules', 'internships@womenlensafrica.org'],
    ['/team/cedric-pande', 'Uganda Christian University', 'Programme Manager'],
    ['/team/nathan-ochige', 'could not be found'],
    ['/news', 'NDA donates mama kits to Alur Kingdom', '25 November 2025'],
    ['/news/nda-donates-mama-kits-to-alur-kingdom', 'Edna Piyic', '438 maternal deaths', 'Emmanuel Omirambe'],
    ['/media', 'polling stations'],
    ['/contact', '+256 779 895 466', 'Saturday, 9:00 am to 1:00 pm', 'English, Luganda and Swahili'],
    ['/news/missing', 'could not be found'],
    ['/admin', 'could not be found'],
  ])('%s shows its key facts and one main heading', (path, ...facts) => {
    const html = renderPage(path)
    facts.forEach((fact) => expect(html).toContain(fact))
    expect(html.match(/<h1/g)).toHaveLength(1)
  })
})
