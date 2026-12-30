import { execSync } from 'node:child_process'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const listFiles = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))

const readSource = () =>
  listFiles('src').filter((path) => /\.(tsx?|css)$/.test(path) && !path.includes('.test.')).map((path) => readFileSync(path, 'utf8')).join('\n')

const findRounded = (css) => [...css.matchAll(/border(?:-[a-z]+)*-radius:\s*([^;}]+)/g)].filter(([, value]) => value.trim() !== '0')
const findGradients = (code) => code.match(/(linear|radial|conic)-?gradient\s*[(>]/gi) ?? []
// The lens pattern behind the home page projects is the only one allowed.
const findPatterns = (code) => (code.match(/<pattern\b/g) ?? []).slice(1)
const findRetired = (code) => code.match(/womenlens\.africa|YOUR_BUTTON_ID|password\s*===|linkedin\.com\/company\/\d+\/admin|hhttps/g) ?? []

function assertClean(name, find, fixture, code) {
  if (!find(fixture).length) throw new Error(`The ${name} check cannot detect a known fault`)
  const found = find(code)
  if (found.length) throw new Error(`${name}: ${found.join(', ')}`)
}

const LIVE_SITE_FACTS = [
  '2,500+', "'45'", "'25'", "'8'", 'Target 5.5', 'info@womenlensafrica.org', 'careers@womenlensafrica.org', 'volunteer@womenlensafrica.org', 'internships@womenlensafrica.org',
  '+256 779 895 466', 'Ntinda Complex', 'Ruth Nagudi', 'Beth Rosalie Nakayenze', 'Cedric Pande', 'Lorna Nagawa', 'Lukwago Joshua Morris', 'Nathan Ochige',
  'Executive Director', 'Deputy Executive Director', 'Programme Manager', 'Head of Programmes', 'Cinematographer', 'Production Manager',
  'Women in Leadership', 'Content Creation', 'Digital Skills Training', 'Economic Empowerment', 'Edna Piyic', '2025-11-25', 'juqj2Od1UO8', '0029VaappRSGk1FqPr6u121k', 'ZMHWxDkDoLjX6-s2QDD',
]

const MAX_ASSET_BYTES = 300 * 1024

const checks = {
  build: () => execSync('npm run build', { stdio: 'inherit' }),
  test: () => execSync('npm test', { stdio: 'inherit' }),
  style: () => {
    const code = readSource()
    assertClean('Rounded corners', findRounded, 'a { border-radius: 4px }', code)
    assertClean('Background patterns', findPatterns, '<pattern id="x"><pattern id="y">', code)
    assertClean('Gradients', findGradients, 'a { background: linear-gradient(red, blue) }', code)
  },
  retired: () => assertClean('Retired content', findRetired, 'mailto:info@womenlens.africa', readSource() + readFileSync('index.html', 'utf8')),
  facts: () => {
    const code = readSource()
    const missing = LIVE_SITE_FACTS.filter((fact) => !code.includes(fact))
    if (missing.length) throw new Error(`Missing facts: ${missing.join(', ')}`)
  },
  weight: () => {
    const heavy = [...listFiles('src/assets'), ...listFiles('public')].filter((path) => statSync(path).size > MAX_ASSET_BYTES)
    if (heavy.length) throw new Error(`Files over 300 KB: ${heavy.join(', ')}`)
  },
}

const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(checks)
for (const name of names) {
  if (!checks[name]) throw new Error(`Unknown check: ${name}`)
  checks[name]()
  console.log(`${name}: verified`)
}
