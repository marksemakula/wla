import blackLogo from '../assets/wla-logo-black.webp'
import whiteLogo from '../assets/wla-logo-white.webp'

interface LogoProps {
  readonly tone: 'white' | 'black'
}

export function Logo({ tone }: LogoProps) {
  return <img src={tone === 'white' ? whiteLogo : blackLogo} alt="" className="brand-logo" width="960" height="289" />
}
