import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { usePageSetup } from '../lib/usePageSetup'

export function NotFoundPage() {
  usePageSetup('Page not found')

  return (
    <>
      <PageHero title="This page could not be found">The address may have changed.</PageHero>
      <section className="section white"><div className="wrap"><Link to="/" className="button button-black">Return to the home page</Link></div></section>
    </>
  )
}
