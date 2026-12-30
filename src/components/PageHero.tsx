import type { ReactNode } from 'react'
import { Aperture } from './Aperture'
import { Pattern } from './Pattern'

interface PageHeroProps {
  readonly title: string
  readonly children?: ReactNode
}

export function PageHero({ title, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Pattern tone="orange" />
      <Aperture className="page-aperture" />
      <div className="wrap page-hero-text">
        <h1 className="page-title">{title}</h1>
        {children && <p className="page-intro">{children}</p>}
      </div>
    </section>
  )
}
