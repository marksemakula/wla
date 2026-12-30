import blackLogo from '../assets/wla-logo-black.webp'
import whiteLogo from '../assets/wla-logo-white.webp'

interface LogoProps {
  /** `both` lets the stylesheet choose, so the header can change colour without a delay. */
  readonly tone: 'white' | 'both'
}

export function Logo({ tone }: LogoProps) {
  return (
    <>
      <img src={whiteLogo} alt="" className="brand-logo brand-logo-white" width="560" height="199" />
      {tone === 'both' && <img src={blackLogo} alt="" className="brand-logo brand-logo-black" width="560" height="199" />}
    </>
  )
}
