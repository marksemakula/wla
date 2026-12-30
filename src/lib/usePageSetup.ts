import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { ORGANISATION } from '../content/site'

/** Sets the browser title, then shows the linked section or the top of the page. */
export function usePageSetup(title: string): void {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = `${title} | ${ORGANISATION}`
    const section = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [title, hash])
}
