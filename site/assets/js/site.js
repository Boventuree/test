/* Jacob & George — site behaviour */
(function () {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Desktop menus ---------- */
  const items = [...document.querySelectorAll('.nav-item')];
  const closeAll = (except) => items.forEach((it) => {
    if (it === except) return;
    it.classList.remove('open');
    const b = it.querySelector(':scope > button'); if (b) b.setAttribute('aria-expanded', 'false');
  });
  items.forEach((it) => {
    const btn = it.querySelector(':scope > button');
    if (!btn) return;
    let t, hoverAt = 0;
    const open = () => { clearTimeout(t); closeAll(it); it.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); };
    const close = () => { it.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => { if (Date.now() - hoverAt < 600) return; it.classList.contains('open') ? close() : open(); });
    it.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) { if (!it.classList.contains('open')) hoverAt = Date.now(); open(); } });
    it.addEventListener('mouseleave', () => { if (matchMedia('(hover:hover)').matches) t = setTimeout(close, 180); });
    it.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); btn.focus(); } });
    it.addEventListener('focusout', (e) => { if (!it.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav-item')) closeAll(); });

  /* ---------- Mobile drawer ---------- */
  const drawer = document.getElementById('drawer');
  const burger = document.querySelector('.burger');
  if (drawer && burger) {
    const closeBtn = drawer.querySelector('[data-close]');
    const setOpen = (o) => {
      drawer.classList.toggle('open', o);
      burger.setAttribute('aria-expanded', String(o));
      drawer.setAttribute('aria-hidden', String(!o));
      document.body.style.overflow = o ? 'hidden' : '';
      if (o) (closeBtn || drawer).focus(); else burger.focus();
    };
    burger.addEventListener('click', () => setOpen(true));
    closeBtn && closeBtn.addEventListener('click', () => setOpen(false));
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; } });
    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        const f = [...drawer.querySelectorAll('a,button,summary,input,[tabindex]:not([tabindex="-1"])')].filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---------- Header shadow ---------- */
  const head = document.querySelector('.site-head');
  if (head) {
    const onScroll = () => head.classList.toggle('scrolled', window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Guilloche rosettes (engraved hairlines) ---------- */
  function rosette(svg) {
    const kind = svg.dataset.rosette || 'full';
    const NS = 'http://www.w3.org/2000/svg';
    svg.setAttribute('viewBox', '-300 -300 600 600');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    // Each band: N rings, each a sine wave wrapped round the centre, phase-shifted by 1/N of a cycle.
    // Interlaced, they form the lattice of security engraving. `petal` modulates amplitude for lobes.
    const bands = kind === 'mini'
      ? [{ base: 190, amp: 60, m: 12, n: 14, petal: 0 }, { base: 90, amp: 40, m: 8, n: 10, petal: 0 }]
      : [
          { base: 258, amp: 22, m: 44, n: 22, petal: 0 },
          { base: 182, amp: 46, m: 20, n: 30, petal: 4 },
          { base: 104, amp: 38, m: 12, n: 24, petal: 0 },
          { base: 44, amp: 20, m: 8, n: 14, petal: 0 },
        ];
    const frag = document.createDocumentFragment();
    bands.forEach((b) => {
      const steps = Math.max(360, b.m * 18);
      for (let k = 0; k < b.n; k++) {
        const ph = (k / b.n) * Math.PI * 2;
        let d = '';
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const env = b.petal ? 0.62 + 0.38 * Math.cos(b.petal * t) : 1;
          const r = b.base + b.amp * env * Math.sin(b.m * t + ph);
          d += (i ? 'L' : 'M') + (r * Math.cos(t)).toFixed(1) + ' ' + (r * Math.sin(t)).toFixed(1);
        }
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d + 'Z');
        p.setAttribute('opacity', '0.55');
        frag.appendChild(p);
      }
    });
    svg.appendChild(frag);
    if (!reduce && svg.dataset.draw !== undefined) {
      svg.querySelectorAll('path').forEach((p, i) => {
        const len = Math.ceil(p.getTotalLength());
        p.style.setProperty('--len', len);
        p.style.animationDelay = (i * 0.018).toFixed(3) + 's';
      });
      svg.classList.add('draw');
    }
  }
  document.querySelectorAll('svg[data-rosette]').forEach(rosette);

  /* ---------- Due dates: live state from today's date ---------- */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayDiff = (iso) => Math.round((new Date(iso + 'T00:00:00') - today) / 86400000);
  const frankText = (d) => d < 0 ? 'Passed' : d === 0 ? 'Due today' : d === 1 ? 'Due tomorrow' : 'Due in ' + d + ' days';
  document.querySelectorAll('[data-due]').forEach((el) => {
    const d = dayDiff(el.dataset.due);
    el.classList.toggle('is-past', d < 0);
    el.classList.toggle('is-today', d === 0);
    const f = el.querySelector('.frank');
    if (f) { f.textContent = frankText(d); f.classList.toggle('today', d <= 1 && d >= 0); f.hidden = d < 0 && !el.closest('.cal'); }
  });
  // Hero slip: show the next upcoming dates only, frank the nearest
  document.querySelectorAll('[data-due-slip]').forEach((slip) => {
    const rows = [...slip.querySelectorAll('.due')];
    const upcoming = rows.filter((r) => dayDiff(r.dataset.due) >= 0);
    const show = (upcoming.length ? upcoming : rows.slice(-4)).slice(0, 4);
    rows.forEach((r) => { r.hidden = !show.includes(r); });
    const f = slip.querySelector('.slip-frank');
    if (f) {
      if (upcoming.length) { const d = dayDiff(upcoming[0].dataset.due); f.textContent = frankText(d); f.classList.toggle('today', d <= 1); }
      else f.textContent = 'See the calendar';
    }
  });

  /* ---------- Due-date filters ---------- */
  const filters = document.querySelector('.cal-filters');
  if (filters) {
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const tag = b.dataset.tag;
      document.querySelectorAll('.cal-day').forEach((day) => {
        let any = false;
        day.querySelectorAll('li').forEach((li) => { const ok = tag === 'all' || li.dataset.tag === tag; li.hidden = !ok; any = any || ok; });
        day.hidden = !any;
      });
      const live = document.getElementById('cal-live');
      if (live) live.textContent = 'Showing ' + (tag === 'all' ? 'all due dates' : tag + ' due dates');
    });
  }

  /* ---------- Knowledge Bank search ---------- */
  document.querySelectorAll('[data-search]').forEach((wrap) => {
    const input = wrap.querySelector('input');
    const out = wrap.querySelector('.search-results');
    const src = document.getElementById(wrap.dataset.search);
    const scope = wrap.dataset.scope; // filter in-page lists instead of dropdown
    const sstat = wrap.querySelector('[data-search-status]'); const say = (m) => { if (sstat) sstat.textContent = m; };
    let index = [];
    try { index = src ? JSON.parse(src.textContent) : []; } catch (e) { index = []; }
    const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, ' ');
    input.addEventListener('input', () => {
      const q = norm(input.value).trim();
      if (scope) {
        const root = document.querySelector(scope);
        let shown = 0;
        root.querySelectorAll('li[data-name]').forEach((li) => { const ok = !q || norm(li.dataset.name).includes(q); li.hidden = !ok; if (ok) shown++; });
        root.querySelectorAll('.lib-group').forEach((g) => { g.hidden = ![...g.querySelectorAll('li')].some((li) => !li.hidden); });
        const live = document.getElementById(wrap.dataset.live); if (live) live.textContent = q ? shown + ' results' : '';
        const empty = document.getElementById('lib-empty'); if (empty) empty.hidden = shown !== 0;
        return;
      }
      out.innerHTML = '';
      if (q.length < 2) { say(''); return; }
      const terms = q.split(/\s+/);
      const hits = index.filter((x) => { const n = norm(x.n + ' ' + x.s); return terms.every((t) => n.includes(t)); }).slice(0, 12);
      if (!hits.length) { out.innerHTML = '<li class="search-empty">Nothing matches “' + input.value.replace(/[<>&]/g, '') + '”. Try “GST”, “TDS” or “Companies Act”.</li>'; say('No results'); return; }
      say(hits.length + (hits.length === 1 ? ' result' : ' results'));
      hits.forEach((x) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = x.u; if (/^https?:/.test(x.u)) { a.target = '_blank'; a.rel = 'noopener'; }
        a.textContent = x.n;
        const s = document.createElement('small'); s.textContent = x.s; a.appendChild(s);
        li.appendChild(a); out.appendChild(li);
      });
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { const f = out && out.querySelector('a'); if (f) { e.preventDefault(); f.focus(); } }
      if (e.key === 'Escape') { input.value = ''; input.dispatchEvent(new Event('input')); }
    });
    out && out.addEventListener('keydown', (e) => {
      const links = [...out.querySelectorAll('a')]; const i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? links[i - 1] : input).focus(); }
      if (e.key === 'Escape') { input.value = ''; input.dispatchEvent(new Event('input')); input.focus(); }
    });
  });

  /* ---------- Gallery arrows ---------- */
  document.querySelectorAll('[data-gallery]').forEach((g) => {
    const track = document.getElementById(g.dataset.gallery);
    g.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      track.scrollBy({ left: (b.dataset.dir === 'prev' ? -1 : 1) * track.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
    }));
  });

  /* ---------- Forms: validate, then Netlify Forms POST or e-mail fallback ---------- */
  document.querySelectorAll('form[data-form]').forEach((form) => {
    const status = form.querySelector('.form-status');
    const check = (field) => {
      const ctl = field.querySelector('input:not([type=radio]),select,textarea') || field.querySelector('input[type=radio]');
      if (!ctl) return true;
      let ok = true, msg = '';
      if (ctl.type === 'radio') { ok = !ctl.required || !!field.querySelector('input:checked'); msg = 'Please choose one.'; }
      else if (ctl.type === 'file' && ctl.files && ctl.files[0] && ctl.files[0].size > 1048576) { ok = false; msg = 'The file must be 1 MB or smaller.'; }
      else if (!ctl.checkValidity()) { ok = false; msg = ctl.validity.valueMissing ? 'This field is required.' : ctl.type === 'email' ? 'Enter an e-mail address like name@example.com.' : ctl.type === 'tel' ? 'Enter a phone number with 10 or more digits.' : 'Please check this value.'; }
      field.classList.toggle('invalid', !ok);
      const err = field.querySelector('.err'); if (err) err.textContent = msg;
      if (ctl.type !== 'radio') ctl.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    form.querySelectorAll('.field').forEach((f) => f.addEventListener('change', () => f.classList.contains('invalid') && check(f)));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bad = [...form.querySelectorAll('.field')].filter((f) => !check(f));
      if (bad.length) {
        status.textContent = bad.length === 1 ? 'One field needs attention.' : bad.length + ' fields need attention.';
        const c = bad[0].querySelector('input,select,textarea'); c && c.focus();
        return;
      }
      const btn = form.querySelector('[type=submit]'); btn.disabled = true; const label = btn.textContent; btn.textContent = 'Sending…';
      status.textContent = '';
      const data = new FormData(form);
      let sent = false;
      if (location.protocol.startsWith('http')) {
        try {
          const hasFile = !!form.querySelector('input[type=file]');
          const res = await fetch('/', hasFile ? { method: 'POST', body: data } : { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() });
          sent = res.ok && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
        } catch (err) { sent = false; }
      }
      btn.disabled = false; btn.textContent = label;
      if (sent) { form.classList.add('sent'); const done = form.nextElementSibling; done && done.focus && done.focus(); return; }
      // Fallback: open the visitor's e-mail app with the details filled in.
      const to = form.dataset.mailto || 'contact@jacobandgeorge.com';
      const lines = [];
      for (const [k, v] of data.entries()) { if (k === 'form-name' || k === 'bot-field' || v instanceof File || !String(v).trim()) continue; const lab = form.querySelector('label[for="f-' + k + '"]'); lines.push((lab ? lab.firstChild.textContent.trim() : k) + ': ' + v); }
      const subj = (form.dataset.subject || 'Website enquiry') + ((data.get('name') || [data.get('first-name'), data.get('last-name')].filter(Boolean).join(' ')) ? ' from ' + (data.get('name') || [data.get('first-name'), data.get('last-name')].filter(Boolean).join(' ')) : '');
      const fileIn = form.querySelector('input[type=file]');
      const attach = fileIn && fileIn.files.length ? ' <strong>Please attach your résumé to that e-mail before sending; it cannot be added automatically.</strong>' : '';
      let body = lines.join('\n'); if (body.length > 1800) body = body.slice(0, 1800) + '\n[…message shortened; please paste the rest]';
      status.innerHTML = 'Our form service is not reachable from here, so we’ve opened your e-mail app with your message filled in.' + attach + ' If nothing opened, write to <a class="link" href="mailto:' + to + '">' + to + '</a>.';
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
    });
  });

  /* ---------- Year ---------- */
  document.querySelectorAll('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });
})();
