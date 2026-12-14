# Project memory

## Product intent & audience

- Marketing website for **Dr. Naveen's Dental Centre**, a dental clinic in Talap, Kannur, Kerala (lead dentist: Dr. Naveen Kodoth).
- Mobile-first, frontend-only (React + Vite + Tailwind + React Router). English only; no auth, no database, no booking forms.
- Booking is **phone-only**: "Book Appointment"/call buttons dial `tel:+914972766721`; mobile header has "Call Reception"; desktop shows the number next to call buttons.
- Contact also via WhatsApp: `https://wa.me/918943401414` (opens in a new tab).
- Six routed pages: Home, About, Services (12 treatments), Our Team, Gallery (grid + lightbox), Contact (map, directions).
- Audience: local patients in Kannur searching for a dentist; SEO page titles/meta target "dentist in Kannur". Hero H1 is "Your Smile in Expert Hands"; SEO title/meta unchanged.
- Content rules: no testimonials/reviews, no invented stats, awards, prices, or offers — experience claims are user-supplied exceptions.
- Verified facts usable in UI: 4.7 rating from 21 Google reviews; hours "Mon–Sat, closes 7 PM"; Dr. Naveen's qualification **MDS**, speciality **Orthodontics and Dentofacial Orthopedics**; second contact number **8943401414** (footer contact column, below primary number).
- Experience claims: hero subtitle "30+ Years of Caring for Kannur"; lead doctor section shows a "35 Years of Experience" line under qualification/speciality (user-supplied, scoped edit).

## Brand personality & voice

- Gentle, calm, trustworthy, professional medical tone.
- Hero headline: "Your Smile in Expert Hands" with subtitle "30+ Years of Caring for Kannur" (user-provided).

## Visual design & UX direction

- Palette from clinic logo: bright clinic blue for buttons/links/active nav; deep blue for headings/footer/dark sections; light cyan section backgrounds; blue-tinted shadows, geometric dot pattern.
- Browser accent color and favicon use the logo; logo visually cropped within header slot (asset unchanged).
- Typography: modern sans-serif, large headings, generous white space. Hero subtitle uses same family/color as title, lighter weight, ~half the title size, mobile-friendly.
- Components: rounded cards, soft shadows, lucide-react line icons; scroll-reveal fade-in hook.
- Floating contact cluster, fixed bottom-right: stacked circular buttons — WhatsApp (green `#25D366`, white icon, wa.me new tab) above blue call button; identical size/shape/shadow; touch-friendly. Footer has extra bottom padding so buttons don't cover links on mobile.
- Decorative language: dot pattern + circular shapes, inspired by clinic's textured wall and round ceiling lights.
- Patterns: single data file `src/data/clinic.ts`; labelled image placeholders/stock photos for easy swap; `@/` imports; SEO helper sets per-page titles/descriptions.
- Accessibility: keyboard-navigable lightbox, semantic tappable phone links.
- Footer: consistent number styling; secondary number is a `tel:` link with green WhatsApp icon beside it; hours line below both numbers.
- Lead doctor section: experience line ("35 Years of Experience") styled to match existing profile text, responsive on mobile.

## Decisions, constraints & rationale

- All editable content centralized in `src/data/clinic.ts` so staff can update without touching components.
- Palette re-themed via theme config, not per-component restyling.
- Floating WhatsApp button matches call button exactly except color/icon/link; call button untouched per user request.
- Gallery uses clean stock dental images as stand-ins.
- Edits are scoped tightly per request (hero edit, lead-doctor experience line) — only targeted changes, nothing else touched.
- Build, type check, and lint pass cleanly.

## Open questions & assumptions

- Real clinic photos not yet provided — stock placeholders in hero, gallery, team, about need replacement.
- Four team members are placeholders pending real names/qualifications/specialities.
- FAQ content in data file may need clinic review.
- Experience figures (hero "30+", doctor section "35 years") both user-supplied; consistency between them may need confirmation.
- Assumed Google Maps embed searching "Dr. Naveen's Dental Centre Talap Kannur" is acceptable vs. a pinned embed URL.
- Logo may be wanted in footer/other brand spots — only favicon/header confirmed.
- Exact logo hex values inferred visually; may need tuning if brand guidelines arrive.
- WhatsApp number assumed to be the clinic's active business WhatsApp; confirm it's monitored.