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

## Design rules

- Square corners on every box, flat colours only, no gradients; the only background pattern is the faint scattered lenses behind the home page projects
- Ubuntu throughout, stored in `src/fonts`
- Photographs of people are shown in black and white by the stylesheet; the files keep their colour
- Brand colours come from the lens ring in the logo
