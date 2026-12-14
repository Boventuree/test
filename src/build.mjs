// Static site generator for jacobandgeorge.com redesign. Run: node src/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from './data.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dparts = (iso) => { const d = new Date(iso + 'T00:00:00'); return { d: d.getDate(), m: MONTHS[d.getMonth()], y: d.getFullYear(), w: DAYS[d.getDay()] }; };

/* ---------- Icons (one stroke family) ---------- */
const I = {
  arrow: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  ne: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  ext: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  phone: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>',
  pin: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  search: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
  info: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  file: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>',
};

/* ---------- Seal + brand mark ---------- */
let sealN = 0;
const seal = (cls = '') => { const id = 'sealpath' + (++sealN); return `<svg class="seal ${cls}" viewBox="0 0 140 140" aria-hidden="true" focusable="false">
<circle cx="70" cy="70" r="68" fill="#b93a26"/><circle cx="70" cy="70" r="63" fill="none" stroke="#e9a08f" stroke-width=".8"/><circle cx="70" cy="70" r="44" fill="none" stroke="#e9a08f" stroke-width=".8"/>
<g stroke="#8f2a1a" stroke-width=".6" fill="none" opacity=".7">${Array.from({length:48},(_,i)=>{const a=i*Math.PI/24;return `<line x1="${(70+45*Math.cos(a)).toFixed(1)}" y1="${(70+45*Math.sin(a)).toFixed(1)}" x2="${(70+47*Math.cos(a)).toFixed(1)}" y2="${(70+47*Math.sin(a)).toFixed(1)}"/>`}).join('')}</g>
<defs><path id="${id}" d="M70 70m-53 0a53 53 0 1 1 106 0a53 53 0 1 1-106 0"/></defs>
<text font-family="Martian Mono, monospace" font-size="7.6" letter-spacing="2.1" fill="#f6dcd2"><textPath href="#${id}">JACOB &amp; GEORGE · CHARTERED ACCOUNTANTS · KANNUR · EST 1991 ·</textPath></text>
<text x="70" y="80" text-anchor="middle" font-family="Bodoni Moda, Didot, serif" font-size="30" fill="#f6dcd2">J&amp;G</text></svg>`; };
const brandMark = `<svg class="brand-mark" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#b93a26"/><circle cx="22" cy="22" r="17.5" fill="none" stroke="#e9a08f" stroke-width=".7"/><text x="22" y="27.5" text-anchor="middle" font-family="Bodoni Moda, Didot, serif" font-size="15" fill="#f6dcd2">J&amp;G</text></svg>`;

/* ---------- Navigation model ---------- */
const svcLinks = D.services.map((s) => ({ name: s.name, href: `services/${s.slug}.html`, small: s.short }));
const libKeys = Object.keys(D.library);

function header(r, active) {
  const cur = (k) => (active === k ? ' aria-current="page"' : '');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap"><span>${D.firm.hours} <span class="hide-sm">· ${D.firm.hoursNote}</span></span><span><a class="num" href="tel:+914972706744">Kannur 0497 270 6744</a><span class="hide-sm"> · <a href="mailto:contact@jacobandgeorge.com">contact@jacobandgeorge.com</a></span></span></div></div>
<header class="site-head"><div class="wrap">
<a class="brand" href="${r}index.html" aria-label="Jacob &amp; George, Chartered Accountants: home">${brandMark}<span><span class="brand-name">Jacob &amp; George</span><span class="brand-sub">Chartered Accountants · Kannur</span></span></a>
<nav class="nav" aria-label="Main"><ul>
<li class="nav-item"><button class="nav-link" aria-expanded="false" aria-controls="m-firm"${active==='firm'?' aria-current="page"':''}>Firm ${I.chev}</button>
<div class="menu" id="m-firm"><a href="${r}about.html">About the firm<small>Since 1991: background, vision and strengths</small></a><a href="${r}team.html">Our team<small>Partners and professionals</small></a><a href="${r}students.html">Students<small>Chartered Accountants trained with us</small></a><a href="${r}careers.html">Careers<small>Apply to join the firm</small></a></div></li>
<li class="nav-item"><button class="nav-link" aria-expanded="false" aria-controls="m-svc"${active==='services'?' aria-current="page"':''}>Services ${I.chev}</button>
<div class="menu" id="m-svc" style="min-width:380px"><a href="${r}services.html">All services<small>Seven practice areas under one roof</small></a>${svcLinks.map((s)=>`<a href="${r}${s.href}">${esc(s.name)}</a>`).join('')}</div></li>
<li class="nav-item"><button class="nav-link" aria-expanded="false" aria-controls="m-kb"${active==='kb'?' aria-current="page"':''}>Knowledge Bank ${I.chev}</button>
<div class="menu mega" id="m-kb">
<div class="col"><p class="mega-h">Calculators</p>${D.calculators.slice(0,9).map((c)=>`<a href="${r}calculators/${c.slug}.html">${esc(c.name)}</a>`).join('')}</div>
<div class="col"><p class="mega-h" aria-hidden="true">&nbsp;</p>${D.calculators.slice(9).map((c)=>`<a href="${r}calculators/${c.slug}.html">${esc(c.name)}</a>`).join('')}<a href="${r}knowledge-bank.html#calculators"><b>All 17 calculators</b></a></div>
<div class="col"><p class="mega-h">Library</p><a href="${r}due-dates.html">Due dates</a><a href="${r}updates.html">Updates &amp; Budget</a>${libKeys.map((k)=>`<a href="${r}library/${k}.html">${D.library[k].title}</a>`).join('')}<a href="${r}knowledge-bank.html"><b>Knowledge Bank home</b></a></div>
</div></li>
<li class="nav-item"><a class="nav-link" href="${r}due-dates.html"${cur('due')}>Due dates</a></li>
<li class="nav-item"><a class="nav-link" href="${r}contact.html"${cur('contact')}>Contact</a></li>
</ul><a class="btn btn-solid head-cta" href="${r}query.html">Send a query</a></nav>
<button class="burger" aria-expanded="false" aria-controls="drawer" aria-label="Open menu">${I.menu}</button>
</div></header>
<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true" tabindex="-1">
<div class="drawer-top"><span class="brand">${brandMark}<span class="brand-name">Jacob &amp; George</span></span><button class="burger" style="display:inline-flex" data-close aria-label="Close menu">${I.close}</button></div>
<a class="d-link" href="${r}index.html">Home</a>
<details><summary>Firm ${I.chev}</summary><ul><li><a href="${r}about.html">About the firm</a></li><li><a href="${r}team.html">Our team</a></li><li><a href="${r}students.html">Students</a></li><li><a href="${r}careers.html">Careers</a></li></ul></details>
<details><summary>Services ${I.chev}</summary><ul><li><a href="${r}services.html">All services</a></li>${svcLinks.map((s)=>`<li><a href="${r}${s.href}">${esc(s.name)}</a></li>`).join('')}</ul></details>
<details><summary>Calculators ${I.chev}</summary><ul>${D.calculators.map((c)=>`<li><a href="${r}calculators/${c.slug}.html">${esc(c.name)}</a></li>`).join('')}</ul></details>
<details><summary>Library ${I.chev}</summary><ul><li><a href="${r}knowledge-bank.html">Knowledge Bank home</a></li><li><a href="${r}updates.html">Updates &amp; Budget</a></li>${libKeys.map((k)=>`<li><a href="${r}library/${k}.html">${D.library[k].title}</a></li>`).join('')}</ul></details>
<a class="d-link" href="${r}due-dates.html">Due dates</a>
<a class="d-link" href="${r}contact.html">Contact</a>
<a class="btn btn-solid" href="${r}query.html">Send a query ${I.arrow}</a>
<p class="muted" style="margin-top:28px"><a class="num" href="tel:+914972706744">0497 270 6744</a><br><a href="mailto:contact@jacobandgeorge.com">contact@jacobandgeorge.com</a></p>
</div>`;
}

function footer(r) {
  return `<footer class="site-foot"><div class="wrap">
<div class="foot-top">
<div class="foot-brand"><span class="brand-name">Jacob &amp; George</span><p>Chartered Accountants since 1991. Audit, assurance, tax advisory and compliance from J&amp;G Tower, South Bazar, Kakkad Road, Kannur 670 002.</p>
<p class="num" style="font-size:.85rem;margin-top:22px"><a href="tel:+914972706744">0497 270 6744</a> / <a href="tel:+914972701413">270 1413</a><br><a href="mailto:contact@jacobandgeorge.com">contact@jacobandgeorge.com</a></p></div>
<div class="foot-col"><h2>Firm</h2><ul><li><a href="${r}about.html">About</a></li><li><a href="${r}team.html">Team</a></li><li><a href="${r}students.html">Students</a></li><li><a href="${r}careers.html">Careers</a></li><li><a href="${r}contact.html">Contact</a></li></ul></div>
<div class="foot-col"><h2>Services</h2><ul>${D.services.slice(0,5).map((s)=>`<li><a href="${r}services/${s.slug}.html">${esc(s.name)}</a></li>`).join('')}<li><a href="${r}services.html">All services</a></li></ul></div>
<div class="foot-col"><h2>Knowledge Bank</h2><ul><li><a href="${r}knowledge-bank.html#calculators">Calculators</a></li><li><a href="${r}due-dates.html">Due dates</a></li><li><a href="${r}library/acts.html">Acts &amp; Rules</a></li><li><a href="${r}library/forms.html">Forms</a></li><li><a href="${r}updates.html">Updates</a></li></ul></div>
<div class="foot-col"><h2>Write to us</h2><ul><li><a href="${r}query.html">Send a query</a></li><li><a href="mailto:contact@jacobandgeorge.com">Kannur</a></li><li><a href="mailto:jerald@jacobandgeorge.com">Thalassery</a></li><li><a href="mailto:george@jacobandgeorge.com">Kanhangad</a></li></ul></div>
</div>
<div class="foot-base"><span>© <span data-year>2026</span> Jacob &amp; George, Chartered Accountants. All rights reserved.</span><span>Calculators and updates are for general guidance, not professional advice.</span></div>
</div></footer>`;
}

function page({ path, title, desc, active, body, extraHead = '', extraScripts = '', root }) {
  const depth = path.split('/').length - 1;
  const r = root ?? '../'.repeat(depth);
  const SITE_ = (process.env.SITE_URL || 'https://jacobandgeorge.com').replace(/\/$/, '');
  if (desc.length < 100) desc = desc.replace(/\.?$/, '.') + ' From Jacob & George, Chartered Accountants in Kannur since 1991.';
  const html = `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0f3a31">
${path==='404.html'?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${SITE_}/${path.replace(/index\.html$/,'')}">`}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Jacob &amp; George, Chartered Accountants"><meta property="og:url" content="${SITE_}/${path.replace(/index\.html$/,'')}"><meta property="og:image" content="${SITE_}/assets/img/b0.jpg"><meta name="twitter:card" content="summary_large_image">
${path==='index.html'||path==='contact.html'?`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"AccountingService","name":"Jacob & George, Chartered Accountants","url":SITE_+"/","email":"contact@jacobandgeorge.com","telephone":"+91-497-2706744","foundingDate":"1991","address":{"@type":"PostalAddress","streetAddress":"J&G Tower, South Bazar, Kakkad Road","addressLocality":"Kannur","postalCode":"670002","addressRegion":"Kerala","addressCountry":"IN"},"openingHours":"Mo-Sa 09:30-17:30"})}</script>`:''}
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${r}assets/fonts/bodoni-moda-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
${path==='index.html'?`<link rel="preload" href="${r}assets/fonts/bodoni-moda-italic-latin.woff2" as="font" type="font/woff2" crossorigin>`:''}
<link rel="stylesheet" href="${r}assets/css/site.css">
${extraHead}</head>
<body>
${header(r, active)}
<main id="main">
${body(r)}
</main>
${footer(r)}
<script src="${r}assets/js/site.js" defer></script>
${extraScripts}</body>
</html>
`;
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

/* ---------- Shared pieces ---------- */
const pageHero = (r, { crumbs, serial, title, lede, extra = '' }) => `<section class="page-hero on-paper"><svg class="rosette" data-rosette></svg><div class="wrap"><div class="inner">
<ol class="crumbs" aria-label="Breadcrumb"><li><a href="${r}index.html">Home</a></li>${crumbs.map(([n,h])=>h?`<li><a href="${r}${h}">${esc(n)}</a></li>`:`<li aria-current="page">${esc(n)}</li>`).join('')}</ol>
<p class="serial" style="margin-top:28px">${serial || 'Nº JG–1991 · ' + esc(crumbs[crumbs.length-1][0])}</p><h1 class="display">${title}</h1>${lede?`<p class="lede" style="margin-top:18px">${lede}</p>`:''}${extra}</div></div></section>`;

const dueRow = ([iso, tag, text]) => { const p = dparts(iso); return `<li class="due" data-due="${iso}"><div class="due-date"><strong>${p.d}</strong>${p.w} · ${p.m}</div><div><span class="tag">${esc(tag)}</span><p>${esc(text)}</p></div></li>`; };

const ctaBand = (r) => `<section class="cta-band section"><div class="wrap"><div class="cta-inner">
<h2 class="h2">A question on tax, audit or compliance? <em class="ital">Write to us,</em> or call the office nearest you.</h2>
<div class="acts"><a class="btn btn-solid" href="${r}query.html">Send a query ${I.arrow}</a><a class="btn" href="tel:+914972706744"><span>Call Kannur · <span class="num">0497 270 6744</span></span>${I.phone}</a><a class="btn" href="${r}contact.html">All offices &amp; map ${I.pin}</a></div>
</div></div></section>`;

const searchIndex = () => {
  const items = [];
  D.calculators.forEach((c) => items.push({ n: c.name, s: 'Calculator', u: `calculators/${c.slug}.html` }));
  D.services.forEach((s) => items.push({ n: s.name, s: 'Service', u: `services/${s.slug}.html` }));
  for (const k of libKeys) D.library[k].groups.forEach(([g, list]) => list.forEach((x) => items.push({ n: x.name, s: D.library[k].title + (g !== D.library[k].title && g !== 'Links' && g !== 'Forms' && g !== 'General' ? ' · ' + g : ''), u: x.url })));
  items.push({ n: 'Due dates / compliance calendar', s: 'Calendar', u: 'due-dates.html' });
  items.push({ n: 'Budget 2025 amendments (PDF)', s: 'Updates', u: 'assets/Budget_Amendments_2025.pdf' });
  return items;
};
const searchJSON = (r) => `<script type="application/json" id="kb-index">${JSON.stringify(searchIndex().map((x) => ({ ...x, u: /^https?:/.test(x.u) ? x.u : r + x.u }))).replace(/</g,'\\u003c')}</script>`;
const kbSearch = (r, label = 'Search the Knowledge Bank') => `<div class="search" data-search="kb-index"><label class="sr-only" for="kbq">${label}</label>${I.search}<input id="kbq" type="search" placeholder="Search acts, rules, forms, calculators…" autocomplete="off" aria-controls="kbq-results"><ul class="search-results" id="kbq-results" role="list"></ul><p class="sr-only" aria-live="polite" data-search-status></p></div>${searchJSON(r)}`;

const countItems = (k) => D.library[k].groups.reduce((a, [, l]) => a + l.length, 0);

/* ================= HOME ================= */
page({ path: 'index.html', title: 'Jacob & George · Chartered Accountants, Kannur', active: 'home',
  desc: 'Jacob & George, Chartered Accountants since 1991. Audit, tax advisory, GST and corporate services from Kannur, Thalassery, Kanhangad and Ernakulam.',
  body: (r) => `
<section class="hero"><svg class="rosette" data-rosette data-draw></svg>
<div class="wrap grid">
<div class="hero-copy">
<p class="serial">Nº JG–1991 · Empanelled with ICAI, RBI &amp; CAG</p>
<h1 class="display h1">Accuracy,<br><em class="ital">redefined</em> since&nbsp;1991.</h1>
<p class="lede">Audit, tax and advisory for businesses, banks and institutions across North Kerala, from J&amp;G Tower, Kannur.</p>
<div class="hero-actions"><a class="btn btn-solid" href="${r}query.html">Send a query ${I.arrow}</a><a class="btn" href="${r}services.html">Our services</a></div>
<ul class="offices-rail" role="list" aria-label="Call an office">
${D.offices.filter(o=>o.phones.length).map((o)=>`<li><a href="tel:${o.phones[0][1]}"><b>${o.city}</b><span class="num">${o.phones[0][0]}</span></a></li>`).join('')}
</ul>
</div>
<div class="hero-side">
<div class="slip" data-due-slip><div class="slip-body">
<div class="slip-head" style="align-items:center"><span>Due dates · <span class="num">${dparts(D.dueDates[0][0]).m} ${dparts(D.dueDates[0][0]).y}</span></span><span class="frank slip-frank">Due soon</span></div>
<ul class="dues" role="list">${D.dueSummary.map(([iso,t])=>{const p=dparts(iso);const n=D.dueDates.filter(d=>d[0]===iso).length;return `<li class="due" data-due="${iso}"><div class="due-date"><strong>${p.d}</strong>${p.w} · ${p.m}</div><div><span class="tag">${n} item${n>1?'s':''}</span><p>${esc(t)}</p></div></li>`}).join('')}</ul>
<div class="dues-foot"><span class="muted">${D.dueDates.length} dates this month</span><a class="link" href="${r}due-dates.html">Full calendar</a></div>
</div></div>
${seal('seal-press')}
</div>
</div></section>

<section class="on-paper section"><div class="wrap grid firm-grid">
<div class="firm-copy" data-reveal>
<h2 class="h2">Three decades of <em class="ital">accounts that stand</em> up to scrutiny.</h2>
<div class="prose"><p class="lede">Founded in 1991 by CA P J Jacob and CA George Thomas, Jacob &amp; George serves clients from its head office in Kannur and branches in Ernakulam, Kanhangad and Thalassery.</p>
<p style="margin-top:18px" class="muted">The team brings together Chartered Accountants, a Company Secretary, advocates, experienced staff and more than 50 article assistants. Three partners besides the founders have been with the firm for more than a decade.</p></div>
<p style="margin-top:28px"><a class="btn" href="${r}about.html">About the firm ${I.arrow}</a></p>
</div>
<div class="firm-photos" data-reveal>
<figure class="plate plate-frame"><img src="${r}assets/img/hm-abt-front.jpg" alt="At the Jacob &amp; George office" loading="lazy" width="600" height="800"></figure>
<figure class="plate plate-frame"><img src="${r}assets/img/hm-abt-back1.jpg" alt="The Jacob &amp; George team at work" loading="lazy" width="600" height="800"></figure>
</div>
<div class="firm-stamps stamps" data-reveal>
${[['1991','Founded in Kannur by CA P J Jacob and CA George Thomas','Est.'],['7','Partners, three of them with the firm for over a decade','Partners'],['50<sup>+</sup>','Article assistants training with the firm','Articles'],['4','Offices: Kannur, Ernakulam, Kanhangad and Thalassery','Offices']].map(([v,t,k])=>`<div class="slip stamp"><div class="slip-body"><svg class="mini-rose" data-rosette="mini"></svg><span class="tiny">${k}</span><div><div class="denom">${v}</div><p class="what">${t}</p></div></div></div>`).join('')}
</div>
</div></section>

<section class="on-paper section" style="padding-top:0"><div class="wrap">
<div class="sec-head"><h2 class="h2">Seven practices, <em class="ital">one roof.</em></h2><p>From the statutory audit of a bank branch to an NRI’s tax return, every engagement is handled by a partner-led team.</p></div>
<ol class="register" role="list">
${D.services.map((s,i)=>`<li><a href="${r}services/${s.slug}.html"><span class="no">Nº ${pad(i+1)}</span><span class="nm">${esc(s.name)}</span><span class="ds">${esc(s.short)}</span><span class="ar" aria-hidden="true">${I.arrow}</span></a></li>`).join('')}
</ol>
</div></section>

<section class="section"><div class="wrap">
<div class="sec-head"><h2 class="h2">Who we <em class="ital">work for.</em></h2><p>Statutory and institutional audit sits beside close, local work for businesses and families.</p></div>
<div class="grid" style="row-gap:40px">
<div class="aud" data-reveal><h3 class="h3">Banks, PSUs, trusts and dioceses</h3><p class="muted">Statutory, branch and concurrent audits, run to the regulator’s timetable.</p><ul role="list"><li>Statutory, branch and concurrent audit of banks</li><li>Statutory and internal audits of public sector undertakings</li><li>Societies, the Kannur Diocese, churches and trusts</li><li>FCRA audits and returns</li></ul></div>
<div class="aud" data-reveal><h3 class="h3">Companies, firms and LLPs</h3><p class="muted">Incorporation to annual filings, and the books in between.</p><ul role="list"><li>Statutory audit of private limited companies</li><li>GST registration, returns and planning</li><li>ROC filings and secretarial compliance</li><li>Internal audit, costing and MIS</li></ul></div>
<div class="aud" data-reveal><h3 class="h3">Families, professionals and NRIs</h3><p class="muted">Returns filed on time and planned a year ahead.</p><ul role="list"><li>Income-tax returns, assessments and appeals</li><li>Tax planning and executive pay structuring</li><li>FEMA and NRI advisory</li><li>Representation before tax authorities</li></ul></div>
</div>
<div class="sector-roll"><h3>Industries we serve</h3><ul role="list">${D.services.find(s=>s.slug==='industrial-verticals').groups[0][1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
</div></section>

<section class="on-paper section"><div class="wrap grid kb-grid">
<div class="kb-intro" data-reveal>
<h2 class="h2">Tools we use every day, <em class="ital">open to you.</em></h2>
<p class="muted">Seventeen calculators, a live compliance calendar, and a library of bulletins, utilities, acts, rules and forms.</p>
${kbSearch(r)}
<p style="margin-top:24px"><a class="link" href="${r}knowledge-bank.html">Open the Knowledge Bank</a></p>
</div>
<div class="kb-tools" data-reveal>
<div class="slip"><div class="slip-body"><div class="calc-index" id="calculators">
${[...new Set(D.calculators.map(c=>c.group))].map(g=>`<h3>${g}</h3>${D.calculators.filter(c=>c.group===g).map(c=>`<a href="${r}calculators/${c.slug}.html">${esc(c.name)}${I.arrow}</a>`).join('')}`).join('')}
<a class="all" href="${r}knowledge-bank.html#calculators">All 17 calculators${I.arrow}</a>
</div></div></div>
</div>
<div class="shelves" style="grid-column:1/-1">
${libKeys.map((k,i)=>`<a class="shelf" href="${r}library/${k}.html"><span class="num">Shelf ${pad(i+1)} · ${countItems(k)} items</span><strong>${D.library[k].title}</strong></a>`).join('')}
</div>
</div></section>

<section class="on-paper section" style="padding-top:0"><div class="wrap">
<div class="sec-head" style="align-items:center"><h2 class="h2">Meetings, seminars <em class="ital">&amp; the firm.</em></h2><div style="grid-column:9/13;display:flex;justify-content:flex-end" class="gallery-nav" data-gallery="gal"><button class="icon-btn" data-dir="prev" aria-label="Previous photos">${I.left}</button><button class="icon-btn" data-dir="next" aria-label="Next photos">${I.right}</button></div></div>
</div>
<div class="wrap"><div class="gallery" id="gal" tabindex="0" role="region" aria-label="Event photographs">
${Array.from({length:12},(_,i)=>`<figure class="plate plate-frame"><img src="${r}assets/img/events/ent-img${i+1}.jpg" alt="Jacob &amp; George event photograph ${i+1}" loading="lazy" width="640" height="480"></figure>`).join('')}
</div></div></section>

<section class="on-paper section"><div class="wrap">
<div class="sec-head"><h2 class="h2">Four offices across <em class="ital">North Kerala.</em></h2><p>${D.firm.hours}. ${D.firm.hoursNote}.</p></div>
<div class="office-grid">
${D.offices.map(o=>`<div class="office"><h3 class="h3">${o.city}</h3><p class="serial" style="margin:-8px 0 14px">${o.role}</p>${o.address?`<p class="muted" style="font-size:.95rem;margin-bottom:10px">${esc(o.address)}</p>`:''}${o.phones.map(p=>`<a class="num" href="tel:${p[1]}">${p[0]}</a>`).join('')}${o.phones.length?'':'<p class="muted" style="font-size:.95rem">Reach us through the Kannur head office.</p>'}<a href="mailto:${o.email}">${o.email}</a></div>`).join('')}
</div>
</div></section>
${ctaBand(r)}`,
});

/* ================= ABOUT ================= */
page({ path: 'about.html', title: 'About the firm · Jacob & George', active: 'firm',
  desc: 'Founded in 1991 by CA P J Jacob and CA George Thomas. Head office in Kannur, branches in Ernakulam, Kanhangad and Thalassery.',
  body: (r) => `${pageHero(r,{crumbs:[['Firm','about.html'],['About']],title:'A Kannur firm, <em class="ital">since 1991.</em>',serial:'Nº JG–1991 · ICAI · RBI · CAG',lede:'More than three decades of audit, assurance, tax advisory and compliance work for businesses, institutions and families.'})}
<section class="on-paper section"><div class="wrap split">
<div class="main prose">
<h2 class="h3">Background</h2>
<p style="margin-top:16px">Founded in 1991 by CA P J Jacob and CA George Thomas, Jacob &amp; George is a Chartered Accountancy firm providing audit, assurance, tax advisory and compliance services. The firm has its head office in Kannur and branches in Ernakulam, Kanhangad and Thalassery.</p>
<p>The firm has seven partners. Apart from the founders, three have been with the firm for more than a decade. The team includes Chartered Accountants, a Company Secretary, advocates, well-trained and experienced staff, and more than 50 article assistants.</p>
<h2 class="h3" style="margin-top:56px">Our vision</h2>
<p style="margin-top:16px">To provide the best solutions in accounting, auditing and finance; to strive for excellence through the highest quality standards; and to build enduring relationships with clients through cost-efficient, professional service, guided by ethical business principles.</p>
<p class="h3" style="margin-top:32px;font-style:italic;color:var(--seal-deep);line-height:1.35">“Accuracy redefined: your trusted partner in business.”</p>
</div>
<aside class="side"><figure><div class="plate plate-frame" style="aspect-ratio:4/5"><img src="${r}assets/img/hm-abt-back.jpg" alt="Inside the Jacob &amp; George office" width="600" height="750"></div><figcaption>J&amp;G Tower, South Bazar, Kannur.</figcaption></figure></aside>
</div></section>
<section class="on-paper section" style="padding-top:0"><div class="wrap">
<div class="sec-head"><h2 class="h2">Our <em class="ital">strengths.</em></h2><p>Four commitments that shape every engagement.</p></div>
<div class="values">${D.strengths.map(([n,t],i)=>`<div class="value" data-reveal><h3 class="h3">${n}</h3><p class="muted">${t}</p></div>`).join('')}</div>
</div></section>
<section class="section"><div class="wrap split">
<div class="main"><h2 class="h2">Where our experience <em class="ital">runs deepest.</em></h2>
<ol class="check" role="list" style="margin-top:32px;--paper-rule:rgba(231,237,228,.2)">${D.experience.map(x=>`<li style="color:var(--on-ink)">${esc(x)}</li>`).join('')}</ol></div>
<aside class="side">${seal()}<p class="muted" style="margin-top:24px">Empanelled with and registered by statutory authorities including ICAI, RBI and the CAG.</p><p style="margin-top:24px"><a class="btn" href="${r}team.html">Meet the team ${I.arrow}</a></p></aside>
</div></section>
${ctaBand(r)}` });

/* ================= TEAM ================= */
page({ path: 'team.html', title: 'Our team · Jacob & George', active: 'firm',
  desc: 'Partners and professionals at Jacob & George, Chartered Accountants, Kannur.',
  body: (r) => `${pageHero(r,{crumbs:[['Firm','about.html'],['Team']],title:'The people who <em class="ital">sign off.</em>',lede:'Partners, Chartered Accountants, a Company Secretary and advisers who stand behind every report we issue.'})}
<section class="on-paper section"><div class="wrap">
<ol class="signatories" role="list">${D.team.map(([n,q,role])=>`<li><span class="nm">${esc(n)}</span><span class="q">${esc(q)}</span><span class="rl">${esc(role)}</span>${role==='Founder partner'?brandMark.replace('class="brand-mark"','class="mark"'):'<span></span>'}</li>`).join('')}</ol>
<p class="note" style="margin-top:48px">${I.info}<span>FCA: Fellow Chartered Accountant · ACA: Associate Chartered Accountant · DISA: Diploma in Information Systems Audit (ICAI) · FCS: Fellow Company Secretary.</span></p>
</div></section>${ctaBand(r)}` });

/* ================= STUDENTS ================= */
page({ path: 'students.html', title: 'Students · Jacob & George', active: 'firm',
  desc: 'Chartered Accountants who completed their articleship at Jacob & George, Kannur.',
  body: (r) => `${pageHero(r,{crumbs:[['Firm','about.html'],['Students']],title:'A register of those <em class="ital">who trained here.</em>',lede:`${D.students.length} students who completed their CA articleship with the firm. More than 50 article assistants train with us today.`,extra:`<p style="margin-top:28px"><a class="btn btn-solid" href="${r}careers.html">Apply for articleship ${I.arrow}</a></p>`})}
<section class="on-paper section"><div class="wrap">
<div class="sec-head"><h2 class="h2">The <em class="ital">roll.</em></h2><p>Listed in the order the firm records them.</p></div>
<ol class="roll" role="list">${D.students.map((s,i)=>`<li><span class="num">Nº ${pad(i+1)}</span><span>${esc(s)}</span></li>`).join('')}</ol>
</div></section>${ctaBand(r)}` });

/* ================= SERVICES ================= */
page({ path: 'services.html', title: 'Services · Jacob & George', active: 'services',
  desc: 'Audit & assurance, tax advisory, GST, corporate advisory, management consultancy and setup services.',
  body: (r) => `${pageHero(r,{crumbs:[['Services']],title:'All services, <em class="ital">under one roof.</em>',lede:'Seven practice areas, each led by a partner. Choose one to see the full range of work.'})}
<section class="on-paper section"><div class="wrap"><div class="svc-cards">
${D.services.map((s,i)=>`<a class="svc-card" href="${r}services/${s.slug}.html" data-reveal><div class="plate"><img src="${r}assets/img/${s.img}" alt="" loading="lazy" width="640" height="360"></div><div class="body"><h2 class="h3">${esc(s.name)}</h2><p class="muted">${esc(s.short)}</p><span class="more">View services ${I.arrow}</span></div></a>`).join('')}
</div></div></section>${ctaBand(r)}` });

D.services.forEach((s, idx) => page({ path: `services/${s.slug}.html`, title: `${s.name} · Jacob & George`, active: 'services', desc: s.intro,
  body: (r) => `${pageHero(r,{crumbs:[['Services','services.html'],[s.name]],title:esc(s.name),serial:`Practice Nº ${pad(idx+1)} of ${D.services.length}`,lede:esc(s.intro)})}
<section class="on-paper section"><div class="wrap split">
<div class="main">${s.groups.map(([g,list])=>`<div class="group"><h2 class="h3">${esc(g)}</h2><ol class="check" role="list">${list.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>
<aside class="side"><div class="slip"><div class="slip-body">
<h2 class="h3">Talk to us about this</h2>
<p style="margin:14px 0 20px">Tell us what you need. A partner will reply, usually within one working day.</p>
<p><a class="btn btn-solid" style="width:100%;justify-content:space-between" href="${r}query.html">Send a query ${I.arrow}</a></p>
<p style="margin-top:12px"><a class="btn" style="width:100%;justify-content:space-between" href="tel:+914972706744"><span class="num">0497 270 6744</span>${I.phone}</a></p>
</div></div>
</aside></div>
<nav class="wrap related" aria-labelledby="rel-h"><h2 class="h3" id="rel-h">Other services</h2><div class="chips">${D.services.filter(o=>o!==s).map(o=>`<a class="chip" href="${r}services/${o.slug}.html">${esc(o.name)}</a>`).join('')}</div></nav></section>${ctaBand(r)}` }));

/* ================= DUE DATES ================= */
const byDate = {}; D.dueDates.forEach((d) => (byDate[d[0]] ||= []).push(d));
const tags = [...new Set(D.dueDates.map((d) => d[1]))];
page({ path: 'due-dates.html', title: 'Due dates · Compliance calendar · Jacob & George', active: 'due',
  desc: 'Compliance due dates for income tax, TDS, GST, ROC, PF, ESI and more.',
  body: (r) => `${pageHero(r,{crumbs:[['Knowledge Bank','knowledge-bank.html'],['Due dates']],title:'The compliance <em class="ital">calendar.</em>',serial:'December 2026 · Updated by the firm',lede:'Income tax, TDS, GST, ROC, labour and FEMA deadlines for the month. Each date is marked live: due today, upcoming, or passed.'})}
<section class="on-paper section cal"><div class="wrap">
<div class="cal-filters" role="group" aria-label="Filter by law"><button aria-pressed="true" data-tag="all">All</button>${tags.map(t=>`<button aria-pressed="false" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}</div>
<p id="cal-live" class="sr-only" aria-live="polite"></p>
<p class="cal-legend" aria-hidden="true"><span><i></i>Due today</span><span><i class="up"></i>Upcoming</span><span><i class="past"></i>Passed</span></p>
${Object.entries(byDate).map(([iso,list])=>{const p=dparts(iso);return `<div class="cal-day" data-due="${iso}"><div class="when"><strong>${p.d}</strong><span>${p.w} · ${p.m} ${p.y}</span><br><span class="frank">Upcoming</span></div><ul role="list">${list.map(([,t,x])=>`<li data-tag="${esc(t)}"><span class="tag">${esc(t)}</span><p>${esc(x)}</p></li>`).join('')}</ul></div>`}).join('')}
<p class="note" style="margin-top:40px">${I.info}<span>Dates are compiled for general guidance and may be extended by notification. Confirm before you file, or <a class="link" href="${r}query.html">ask us</a>.</span></p>
</div></section>${ctaBand(r)}` });

/* ================= UPDATES ================= */
page({ path: 'updates.html', title: 'Updates · Jacob & George', active: 'kb',
  desc: 'Budget amendments and regulatory updates from Jacob & George.',
  body: (r) => `${pageHero(r,{crumbs:[['Knowledge Bank','knowledge-bank.html'],['Updates']],title:'Updates &amp; <em class="ital">budget notes.</em>',lede:'Summaries the firm prepares when the law changes.'})}
<section class="on-paper section"><div class="wrap split">
<div class="main"><a class="slip" style="display:block;text-decoration:none" href="${r}assets/Budget_Amendments_2025.pdf" target="_blank" rel="noopener"><div class="slip-body pdf-card">
<span style="width:64px;height:64px;display:grid;place-items:center;background:var(--ink);color:var(--paper)">${I.file}</span>
<span><span class="serial">PDF · 380 KB</span><span class="h3" style="display:block;margin-top:6px">Budget 2025: amendments</span><span class="muted">Key changes from the Union Budget 2025.</span></span>
<span class="icon-btn" aria-hidden="true">${I.ne}</span></div></a>
<div style="margin-top:48px" class="grid">
<a class="shelf" style="grid-column:span 6;border-color:var(--paper-rule)" href="${r}library/bulletins.html"><span class="num">Library</span><strong>Bulletins</strong></a>
<a class="shelf" style="grid-column:span 6;border-color:var(--paper-rule)" href="${r}due-dates.html"><span class="num">This month</span><strong>Due dates</strong></a>
</div></div>
<aside class="side"><p class="muted">Need to know how a change affects you? <a class="link" href="${r}query.html">Send us a query</a> and a partner will reply.</p></aside>
</div></section>${ctaBand(r)}` });

/* ================= KNOWLEDGE BANK HUB ================= */
page({ path: 'knowledge-bank.html', title: 'Knowledge Bank · Jacob & George', active: 'kb',
  desc: '17 calculators, a compliance calendar and a library of bulletins, utilities, acts, rules and forms.',
  body: (r) => `${pageHero(r,{crumbs:[['Knowledge Bank']],title:'The Knowledge <em class="ital">Bank.</em>',lede:'Calculators, due dates and a reference library, the same ones our team works with.',extra:`<div style="max-width:640px">${kbSearch(r,'Search the Knowledge Bank')}</div>`})}
<section class="on-paper section" id="calculators"><div class="wrap">
<div class="sec-head"><h2 class="h2">Seventeen <em class="ital">calculators.</em></h2><p>Each one shows its answer with the working beside it, so you can check the figure.</p></div>
<div class="svc-cards">${[...new Set(D.calculators.map(c=>c.group))].map(g=>`<div class="slip"><div class="slip-body"><p class="slip-head"><span>${g}</span><span class="num">${D.calculators.filter(c=>c.group===g).length}</span></p><ul role="list" style="list-style:none;padding:0;margin:8px 0 0">${D.calculators.filter(c=>c.group===g).map(c=>`<li><a href="${r}calculators/${c.slug}.html" style="display:block;padding:12px 0;border-bottom:1px solid var(--paper-rule);text-decoration:none"><span class="h4" style="display:flex;justify-content:space-between;gap:8px">${esc(c.name)}${I.arrow}</span><span class="muted" style="font-size:.88rem">${esc(c.blurb)}</span></a></li>`).join('')}</ul></div></div>`).join('')}
<a class="cal-tile" href="${r}due-dates.html"><span class="frank">Live</span><span><span class="h3" style="display:block">Compliance calendar</span><span class="muted">This month’s due dates, marked due today, upcoming or passed.</span></span></a>
</div></div></section>
<section class="section"><div class="wrap">
<div class="sec-head"><h2 class="h2">The <em class="ital">library.</em></h2><p>Bulletins, utilities, links, bare acts, rules and statutory forms. Library documents open on jacobandgeorge.com.</p></div>
<div class="shelves wide" style="margin-top:0">${libKeys.map((k,i)=>`<a class="shelf" href="${r}library/${k}.html"><span class="num">Shelf ${pad(i+1)} · ${countItems(k)} items</span><span><strong>${D.library[k].title}</strong><p style="margin-top:10px">${D.library[k].blurb}</p></span></a>`).join('')}</div>
</div></section>${ctaBand(r)}` });

/* ================= LIBRARY PAGES ================= */
libKeys.forEach((k, ki) => { const L = D.library[k]; page({ path: `library/${k}.html`, title: `${L.title} · Knowledge Bank · Jacob & George`, active: 'kb', desc: L.blurb,
  body: (r) => `${pageHero(r,{crumbs:[['Knowledge Bank','knowledge-bank.html'],[L.title]],title:`${L.title}<em class="ital">.</em>`,serial:`Shelf ${pad(ki+1)} · ${countItems(k)} items`,lede:L.blurb,extra:`<nav class="lib-nav" aria-label="Library shelves" style="margin-top:32px">${libKeys.map(x=>`<a href="${r}library/${x}.html"${x===k?' aria-current="page"':''}>${D.library[x].title}</a>`).join('')}</nav>`})}
<section class="on-paper section"><div class="wrap">
<div class="lib-tools"><div class="search" data-search="" data-scope="#lib" data-live="lib-live"><label class="sr-only" for="libq">Filter ${L.title.toLowerCase()}</label>${I.search}<input id="libq" type="search" placeholder="Filter ${L.title.toLowerCase()}…" autocomplete="off"></div><span id="lib-live" class="muted" aria-live="polite"></span></div>
<div id="lib">${L.groups.map(([g,list])=>`<div class="lib-group"><h2>${esc(g)}<span class="num">${list.length} items</span></h2><ul role="list">${list.map(x=>`<li data-name="${esc(x.name)}"><a href="${x.url}" target="_blank" rel="noopener">${esc(x.name)}${I.ext}<span class="sr-only"> (opens on jacobandgeorge.com in a new tab)</span></a></li>`).join('')}</ul></div>`).join('')}</div>
<p id="lib-empty" class="muted" hidden style="padding:24px 0">Nothing on this shelf matches. Try another shelf, or <a class="link" href="${r}knowledge-bank.html">search the whole Knowledge Bank</a>.</p>
<p class="note" style="margin-top:40px">${I.info}<span>Library documents are maintained on jacobandgeorge.com and open in a new tab. Laws change often; for advice on your situation, <a class="link" href="${r}query.html">send us a query</a>.</span></p>
</div></section>${ctaBand(r)}` }); });

/* ================= CALCULATOR PAGES ================= */
D.calculators.forEach((c, i) => page({ path: `calculators/${c.slug}.html`, title: `${c.name} · Knowledge Bank · Jacob & George`, active: 'kb', desc: c.blurb,
  extraHead: `<link rel="stylesheet" href="../assets/css/calculators.css">\n`,
  extraScripts: `<script src="../assets/js/calculators.js" defer></script>\n`,
  body: (r) => `${pageHero(r,{crumbs:[['Knowledge Bank','knowledge-bank.html'],['Calculators','knowledge-bank.html#calculators'],[c.name]],title:esc(c.name),serial:`Calculator Nº ${pad(i+1)} of ${D.calculators.length} · ${c.group}`,lede:esc(c.blurb)})}
<section class="on-paper section"><div class="wrap">
<div class="calc-app" data-calc="${c.slug}"><noscript><p class="note">This calculator needs JavaScript. Please enable it, or <a class="link" href="${r}query.html">send us a query</a>.</p></noscript></div>
<p class="note" style="margin-top:48px">${I.info}<span>For general guidance only; results are estimates based on the rules noted beside them. Confirm with us before you act on them: <a class="link" href="${r}query.html">send a query</a>.</span></p>
<nav aria-label="Other calculators" style="margin-top:56px"><p class="label muted" style="margin-bottom:12px">Other ${c.group} calculators</p><div class="chips" style="margin-top:0">${D.calculators.filter(o=>o.group===c.group&&o!==c).concat(D.calculators.filter(o=>o.group!==c.group).slice(0,3)).map(o=>`<a class="chip" style="text-decoration:none;color:var(--text)" href="${r}calculators/${o.slug}.html">${esc(o.name)}</a>`).join('')}</div></nav>
</div></section>` }));

/* ================= FORMS ================= */
const F = {
  text: (name, label, { req, type = 'text', full, auto, hint, attrs = '' } = {}) => `<div class="field${full?' full':''}"><label for="f-${name}">${label}${req?'<span class="req" aria-hidden="true">*</span>':''}</label>${hint?`<span class="hint" id="h-${name}">${hint}</span>`:''}<input id="f-${name}" name="${name}" type="${type}"${req?' required':''}${auto?` autocomplete="${auto}"`:''} aria-describedby="${hint?`h-${name} `:''}e-${name}" ${attrs}><span class="err" id="e-${name}"></span></div>`,
  area: (name, label, { req, full = true } = {}) => `<div class="field${full?' full':''}"><label for="f-${name}">${label}${req?'<span class="req" aria-hidden="true">*</span>':''}</label><textarea id="f-${name}" name="${name}"${req?' required':''} aria-describedby="e-${name}"></textarea><span class="err" id="e-${name}"></span></div>`,
  select: (name, label, opts, { req, full } = {}) => `<div class="field${full?' full':''}"><label for="f-${name}">${label}${req?'<span class="req" aria-hidden="true">*</span>':''}</label><select id="f-${name}" name="${name}"${req?' required':''} aria-describedby="e-${name}"><option value="">Please select</option>${opts.map(o=>`<option>${esc(o)}</option>`).join('')}</select><span class="err" id="e-${name}"></span></div>`,
  radio: (name, label, opts, { req } = {}) => `<div class="field"><fieldset aria-describedby="e-${name}"><legend>${label}${req?'<span class="req" aria-hidden="true">*</span>':''}</legend><div class="radios">${opts.map((o,i)=>`<label><input type="radio" name="${name}" value="${esc(o)}"${req&&i===0?' required':''}> ${esc(o)}</label>`).join('')}</div></fieldset><span class="err" id="e-${name}"></span></div>`,
};
const formShell = (name, subject, mailto, fields, submit, done, { file } = {}) => `<div class="slip form-sheet"><div class="slip-body"><form class="form" name="${name}" method="POST" data-netlify="true" netlify-honeypot="bot-field"${file?' enctype="multipart/form-data"':''} data-form data-subject="${esc(subject)}" data-mailto="${mailto}" novalidate>
<input type="hidden" name="form-name" value="${name}"><p class="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
${fields}
<div class="form-actions"><button class="btn btn-solid" type="submit">${submit}</button><span class="muted" style="font-size:.88rem"><span class="req" style="color:var(--seal-deep)">*</span> Required</span><p class="form-status" role="status" aria-live="polite"></p></div>
</form><div class="form-done" tabindex="-1"><div><span class="frank" style="transform:rotate(-4deg)">Received</span><h2 class="h3" style="margin-top:18px">${done[0]}</h2><p class="muted" style="margin-top:10px">${done[1]}</p></div></div></div></div>`;

page({ path: 'query.html', title: 'Send a query · Jacob & George', active: 'query',
  desc: 'Ask Jacob & George a question on income tax, GST, audit, company law, FEMA and more.',
  body: (r) => `${pageHero(r,{crumbs:[['Send a query']],title:'Send us <em class="ital">a query.</em>',lede:'Ask about income tax, GST, audit, company law, FEMA or anything else. A partner reads every query.'})}
<section class="on-paper section"><div class="wrap split"><div class="main">
${formShell('query','Query','contact@jacobandgeorge.com',
 F.text('name','Name',{req:true,auto:'name'})+F.text('designation','Designation',{auto:'organization-title'})+F.text('organization','Organisation',{auto:'organization'})+F.text('city','City',{req:true,auto:'address-level2'})+F.text('address','Office address',{full:true,auto:'street-address'})+F.text('email','E-mail address',{req:true,type:'email',auto:'email'})+F.text('mobile','Mobile',{req:true,type:'tel',auto:'tel',attrs:'pattern="[0-9+ \\-]{10,}"'})+F.text('telephone','Telephone',{type:'tel',attrs:'pattern="[0-9+ \\-]{6,}"'})+F.radio('updates','Send me other professional updates?',['Yes','No'],{req:true})+F.select('subject','Subject of query',D.querySubjects,{req:true,full:true})+F.area('query','Your query',{req:true}),
 'Send query',[ 'Thank you. Your query has reached us.','A member of our team will reply by e-mail or phone, usually within one working day.' ])}
</div><aside class="side"><div class="slip"><div class="slip-body"><h2 class="h3" style="margin-bottom:4px">Prefer to talk?</h2>
${D.offices.filter(o=>o.phones.length).map(o=>`<p style="padding:12px 0;border-bottom:1px solid var(--paper-rule)"><span class="label muted">${o.city}</span><br><a class="num" href="tel:${o.phones[0][1]}">${o.phones[0][0]}</a></p>`).join('')}
<p style="padding-top:14px;font-size:.92rem" class="muted">${D.firm.hours}. ${D.firm.hoursNote}.</p></div></div></aside></div></section>` });

page({ path: 'careers.html', title: 'Careers · Jacob & George', active: 'firm',
  desc: 'Join Jacob & George, Chartered Accountants, Kannur. Apply for positions and articleship.',
  body: (r) => `${pageHero(r,{crumbs:[['Firm','about.html'],['Careers']],title:'Build a career <em class="ital">in practice.</em>',lede:'We hire Chartered Accountants, semi-qualified professionals, staff and article assistants. Apply below; shortlisted candidates are invited for a face-to-face interview.'})}
<section class="on-paper section"><div class="wrap split"><div class="main">
<h2 class="h3" style="margin-bottom:28px">Apply here</h2>
${formShell('careers','Job application','contact@jacobandgeorge.com',
 F.text('first-name','First name',{req:true,auto:'given-name'})+F.text('last-name','Last name',{req:true,auto:'family-name'})+F.text('email','E-mail',{req:true,type:'email',auto:'email'})+F.text('mobile','Mobile number',{req:true,type:'tel',auto:'tel',attrs:'pattern="[0-9+ \\-]{10,}"'})+F.radio('gender','Gender',['Male','Female','Other'],{req:true})+F.text('dob','Date of birth',{req:true,type:'date',auto:'bday'})+F.text('position','Position applied for')+F.text('qualification','Highest qualification')+F.text('portfolio','Portfolio website',{type:'url',hint:'Optional. Include https://'})+F.text('last-company','Last company worked for')+F.select('exp-years','Experience: years',Array.from({length:31},(_,i)=>String(i)))+F.select('exp-months','Experience: months',Array.from({length:12},(_,i)=>String(i)))+`<div class="field full"><label for="f-resume">Upload résumé<span class="req" aria-hidden="true">*</span></label><span class="hint" id="h-resume">PDF or Word, up to 1 MB.</span><input id="f-resume" name="resume" type="file" accept=".pdf,.doc,.docx" required aria-describedby="h-resume e-resume"><span class="err" id="e-resume"></span></div>`+F.area('comments','References, comments or questions'),
 'Submit application',['Thank you. Your application has reached us.','If your profile matches an opening, we will call you to arrange a face-to-face interview.'],{file:true})}
</div><aside class="side"><div class="slip"><div class="slip-body"><h2 class="h3">Articleship</h2><p style="margin-top:12px">${D.students.length} Chartered Accountants have trained with the firm.</p><p style="margin-top:16px"><a class="link" href="${r}students.html">See the register</a></p></div></div></aside></div></section>` });

page({ path: 'contact.html', title: 'Contact · Jacob & George', active: 'contact',
  desc: 'Contact Jacob & George: Kannur head office, Thalassery, Kanhangad and Ernakulam.',
  body: (r) => `${pageHero(r,{crumbs:[['Contact']],title:'Visit, call <em class="ital">or write.</em>',lede:`${D.firm.hours}. ${D.firm.hoursNote}.`})}
<section class="on-paper section"><div class="wrap">
<div class="office-grid">${D.offices.map(o=>`<div class="office"><h2 class="h3">${o.city}</h2><p class="serial" style="margin:-8px 0 14px">${o.role}</p>${o.address?`<p class="muted" style="font-size:.95rem;margin-bottom:10px">${esc(o.address)}</p>`:''}${o.phones.map(p=>`<a class="num" href="tel:${p[1]}">${p[0]}</a>`).join('')}${o.phones.length?'':'<p class="muted" style="font-size:.95rem">Reach us through the Kannur head office.</p>'}<a href="mailto:${o.email}">${o.email}</a></div>`).join('')}</div>
<div class="split" style="margin-top:72px">
<div class="main"><h2 class="h2" style="margin-bottom:32px">Write to <em class="ital">us.</em></h2>
${formShell('contact','Website message','contact@jacobandgeorge.com',
 F.text('name','Name',{req:true,auto:'name'})+F.text('email','E-mail',{req:true,type:'email',auto:'email'})+F.text('phone','Phone',{type:'tel',auto:'tel',attrs:'pattern="[0-9+ \\-]{10,}"'})+F.select('office','Office',D.offices.map(o=>o.city))+F.area('message','Message',{req:true}),
 'Send message',['Thank you. Your message has reached us.','We will reply by e-mail or phone, usually within one working day.'])}
</div>
<aside class="side"><figure><div class="plate plate-frame" style="aspect-ratio:auto;background:var(--paper-hi)"><iframe class="map" src="${D.firm.map}" title="Map: Jacob &amp; George, J&amp;G Tower, Kannur" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
<figcaption>J&amp;G Tower, South Bazar, Kakkad Road, Kannur 670 002 · <a class="link" href="${D.firm.mapLink}" target="_blank" rel="noopener">Open in Google Maps</a></figcaption></figure></aside>
</div></div></section>` });

/* ================= 404 ================= */
page({ path: '404.html', root: process.env.BASE_PATH || '/', title: 'Page not found · Jacob & George', active: '', desc: 'Page not found.',
  body: (r) => `<section class="section notfound"><div class="wrap"><p class="serial">Error Nº 404</p><h1 class="display h1" style="margin:20px 0">Not on <em class="ital">our books.</em></h1><p class="lede" style="margin-inline:auto">That page has moved or never existed. Try the home page or the Knowledge Bank.</p><p class="hero-actions" style="justify-content:center"><a class="btn btn-solid" href="${r}index.html">Home</a><a class="btn" href="${r}knowledge-bank.html">Knowledge Bank</a></p></div></section>` });

/* ---------- Favicon + redirects for old URLs ---------- */
writeFileSync(join(OUT, 'assets/img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21" fill="#b93a26"/><circle cx="22" cy="22" r="17.5" fill="none" stroke="#e9a08f" stroke-width=".8"/><text x="22" y="27.5" text-anchor="middle" font-family="Didot, Georgia, serif" font-size="15" fill="#f6dcd2">J&amp;G</text></svg>`);
const redirects = [
  ['/resource/home.aspx','/'],['/resource/about.aspx','/about.html'],['/resource/Partners.aspx','/team.html'],['/resource/Students.aspx','/students.html'],['/resource/Career.aspx','/careers.html'],['/resource/Contact_Us.aspx','/contact.html'],['/NewThemeQuerysheet.aspx','/query.html'],
  ['/resource/Services/Audit-Assurance.aspx','/services/audit-assurance.html'],['/resource/Services/Tax-Advisory-Compliance.aspx','/services/tax-advisory-compliance.html'],['/resource/Services/Financial-Corporate-Advisory.aspx','/services/financial-corporate-advisory.html'],['/resource/Services/Management-Consultancy.aspx','/services/management-consultancy.html'],['/resource/Services/Setup-Administrative.aspx','/services/setup-administrative.html'],['/resource/Services/Impact-Implementation-Compliance.aspx','/services/gst-implementation-compliance.html'],['/resource/Services/Industrial_Verticals.aspx','/services/industrial-verticals.html'],
];
const oldCalc = { 'Gst_mrp_calculator/Gst_mrp_calculator':'gst-mrp','Gst_rate_calculator/Gst_rate_calculator':'gst-rate','GST_CALCULATOR/GST_CALCULATOR':'gst','Tax_Calculator/cal_Income_Tax':'income-tax','TDS_Calculator/TDSCalculator2026':'tds','Calculate_Net_Profit/Calculate_Net_Profit':'net-profit','Calculate_Net_Worth/Calculate_Net_Worth':'net-worth','Calculate_Effective_Capital/Calculate_Effective_Capital':'effective-capital','HRA/HRA':'hra','NSC/Cal_NSC':'nsc','EMI/EMI':'emi','Auto_Loan_Calculator/AutoLoan':'auto-loan','Home_Loan_Calculator/HomeLoanCalculator':'home-loan','Get_No._Of_Instalment/Get_No_Of_Instalment':'instalments','RERA_Calculator/Developers_Calculator/RERADEVELOPER':'rera-developer','RERA_Calculator/HomeBuyerDelayIntrest_Calculator/HomeBuyerDelayIntrest':'rera-delay-interest','RERA_Calculator/HomeBuyerRefund/HomeBuyerRefund':'rera-refund' };
Object.entries(oldCalc).forEach(([a, b]) => redirects.push([`/resources/Calculators/${a}.aspx`, `/calculators/${b}.html`]));
redirects.push(['/newthemebulletin.aspx', '/updates.html'], ['/image/Budget_Amendments_2025.pdf', '/assets/Budget_Amendments_2025.pdf']);
writeFileSync(join(OUT, '_redirects'), redirects.map(([a,b])=>`${a}  ${b}  301`).join('\n') + '\n');
// Sitemap + robots (set SITE_URL when the domain is final)
const SITE = process.env.SITE_URL || 'https://jacobandgeorge.com';
const pages = ['', 'about.html','team.html','students.html','services.html',...D.services.map(s=>`services/${s.slug}.html`),'due-dates.html','updates.html','knowledge-bank.html',...libKeys.map(k=>`library/${k}.html`),...D.calculators.map(c=>`calculators/${c.slug}.html`),'query.html','careers.html','contact.html'];
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p=>`  <url><loc>${SITE}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('Built', OUT);
