# Women Lens Africa website

A React 19 and TypeScript site, built with Vite.

## Run it

```bash
npm install
npm run dev                  # local site, usually http://localhost:5173
npm test                     # content and form tests
npm run build                # type check and production files in dist/
node scripts/verify.mjs      # every quality check
```

Node.js 22.12 or later is required.

## Where to make changes

| To change | Edit |
| --- | --- |
| Menu and organisation name | `src/content/site.ts` |
| Mission, vision, values, pillars | `src/content/about.ts` |
| Projects and their status | `src/content/projects.ts` |
| Impact figures | `src/content/impact.ts` |
| Team members and profiles | `src/content/team.ts` |
| News articles | `src/content/news.ts` |
| Videos | `src/content/media.ts` |
| Contacts, office hours, social links | `src/content/contact.ts` |
| Colours, fonts and spacing | the top of `src/styles.css` |

## Contact form

The form has no server. It validates the entries, then opens a completed email
to the address in `EMAIL` for the visitor to review and send.

## Hosting

`dist/` is a static site. `vercel.json` serves `index.html` for every path and
sends the addresses of the previous womenlensafrica.org site to their new pages.

## Photographs

Each large photograph has two files: the full one, about 2,200 pixels wide, and a
`-small` one, 1,200 pixels wide, for phones. Both are listed in `src/content/photos.ts`.

## Design rules

- Square corners on every box, flat colours only, no gradients; the only background pattern is the faint scattered lenses behind the home page projects
- Ubuntu throughout, stored in `src/fonts`
- Photographs are shown in their natural colour
- Brand colours come from the lens ring in the logo

## Impact page data

- `src/content/sampleData.ts` holds **sample data**: the yearly, project, event, story and district
  breakdowns. Only the totals (2,500 women, 45 events, 25 stories) come from the old website. Replace the
  figures with real records, then remove the notes about sample figures in `src/pages/ImpactPage.tsx`.
- `src/assets/reports/` holds three sample annual reports. Replace each PDF with the approved version.
- `src/content/census.ts` and `src/content/maps/uganda.json` hold official figures from the Uganda Bureau of
  Statistics: the 2024 census and the Labour Market Survey 2025. District boundaries come from the UBOS census
  site. Lakes and African country outlines come from Natural Earth (public domain).
