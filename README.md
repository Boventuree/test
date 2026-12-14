# Jacob & George: website redesign

A static site with no framework. The published files are in `site/`, and you can upload that folder to any host (Netlify, cPanel, or the existing server).

## Edit and build

- Content (services, team, students, due dates, the Knowledge Bank library, calculators list) lives in `src/data.mjs`.
- Page templates live in `src/build.mjs`.
- Rebuild after any change: `node src/build.mjs` (Node 18 or newer).
- Preview locally with `node src/serve.mjs`, then open http://localhost:4321.

Hand-written assets that the build does not touch:
- `site/assets/css/site.css` (design system), `site/assets/css/calculators.css`
- `site/assets/js/site.js` (menus, search, due-date states, forms), `site/assets/js/calculators.js` (17 calculators)

## Monthly upkeep

Update `dueDates` and `dueSummary` in `src/data.mjs` each month, then rebuild. The home page and the calendar mark each date as due today, upcoming or passed automatically.

## Before going live: read this

1. **Knowledge Bank library links.** Bulletins, Utilities, Links, Acts, Rules and Forms link to the existing ASP.NET pages on jacobandgeorge.com (that content is syndicated). If this new site replaces the old one on the same domain, keep the old server running on a subdomain (for example `kb.jacobandgeorge.com`), set `OLD` at the top of `src/data.mjs` to it, and rebuild.
2. **Forms** (Query, Careers, Contact) are ready for Netlify Forms. On another host, connect a form service (for example Formspree) or a small backend; until then the forms open the visitor's e-mail app with the message filled in.
3. **Redirects.** `site/_redirects` maps the old `.aspx` URLs to the new pages (Netlify format). Other hosts need the same rules in their own format.
4. Set `SITE_URL` when you build if the domain differs: `$env:SITE_URL='https://www.example.com'; node src/build.mjs`.
