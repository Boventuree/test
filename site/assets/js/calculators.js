/* Jacob & George: calculators. One registry, one renderer.
   Each page holds <div class="calc-app" data-calc="slug"></div>. */
(function () {
  'use strict';

  /* ---------- numbers, money, dates ---------- */
  const ok = (x) => typeof x === 'number' && isFinite(x);
  const pos = (x) => ok(x) && x > 0;
  const z = (x) => (ok(x) ? x : 0);
  const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
  const fmtCache = {};
  function nf(dp) {
    return fmtCache[dp] || (fmtCache[dp] = new Intl.NumberFormat('en-IN', { minimumFractionDigits: dp, maximumFractionDigits: dp }));
  }
  function num(x, dp) {
    dp = dp || 0;
    if (!ok(x)) return '—';
    const v = dp ? r2(x) : Math.round(x);
    return (v < 0 ? '−' : '') + nf(dp).format(Math.abs(v)).replace(/^-/, '');
  }
  function inr(x, dp) {
    if (!ok(x)) return '—';
    const v = dp ? r2(x) : Math.round(x);
    return (v < 0 ? '−' : '') + '₹' + nf(dp || 0).format(Math.abs(v));
  }
  const pct = (x, dp) => (ok(x) ? num(x, dp == null ? 2 : dp) + '%' : '—');
  function parseNum(s) {
    if (s == null) return NaN;
    s = String(s).replace(/[₹,\s]/g, '').replace(/[−–]/g, '-');
    if (s === '' || s === '-' || s === '.') return NaN;
    if (!/^-?\d*\.?\d*$/.test(s)) return NaN;
    return parseFloat(s);
  }
  function parseDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return isNaN(d) ? null : d;
  }
  const DAY = 86400000;
  const days = (a, b) => Math.round((b - a) / DAY);
  const fmtDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  function isoToday() {
    const t = new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }
  // calendar difference a -> b (a <= b) as years, months, days
  function ymd(a, b) {
    let y = b.getUTCFullYear() - a.getUTCFullYear();
    let m = b.getUTCMonth() - a.getUTCMonth();
    let d = b.getUTCDate() - a.getUTCDate();
    if (d < 0) { m--; d += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate(); }
    if (m < 0) { y--; m += 12; }
    return { y, m, d };
  }
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  function spanText(o) {
    const p = [];
    if (o.y) p.push(plural(o.y, 'year'));
    if (o.m) p.push(plural(o.m, 'month'));
    if (o.d || !p.length) p.push(plural(o.d, 'day'));
    return p.join(' ');
  }
  function tenureText(n) {
    const y = Math.floor(n / 12), m = n % 12;
    return [y ? plural(y, 'year') : '', m ? plural(m, 'month') : ''].filter(Boolean).join(' ') || '0 months';
  }

  /* ---------- result helpers ---------- */
  const T = (...a) => Object.assign(a, { total: true }); // emphasised total row
  const S = (...a) => Object.assign(a, { sub: true });   // indented "less/add" row
  const H = (label) => Object.assign([label], { head: true }); // section heading row
  const hint = (msg, basis) => ({ hint: msg, basis });

  /* ---------- input spec builders ---------- */
  const money = (id, label, value, o) => Object.assign({ id, label, type: 'money', value: value == null ? '' : value }, o);
  const numIn = (id, label, value, suffix, o) => Object.assign({ id, label, type: 'number', value: value == null ? '' : value, suffix }, o);
  const select = (id, label, options, value, o) => Object.assign({ id, label, type: 'select', options, value }, o);
  const radio = (id, label, options, value, o) => Object.assign({ id, label, type: 'radio', options, value }, o);
  const dateIn = (id, label, value, o) => Object.assign({ id, label, type: 'date', value }, o);
  const rateIn = (value, o) => numIn('rate', 'Interest rate', value, '% p.a.', Object.assign({ half: true }, o));
  const tenureIns = (years) => [
    numIn('tenure', 'Tenure', years, null, { half: true }),
    radio('unit', 'Tenure in', [['y', 'Years'], ['m', 'Months']], 'y', { half: true }),
  ];
  const monthsOf = (v) => (ok(v.tenure) && v.tenure > 0 ? Math.round(v.unit === 'm' ? v.tenure : v.tenure * 12) : NaN);

  /* ---------- loans ---------- */
  function emiOf(P, annual, n) {
    const r = annual / 1200;
    if (r === 0) return P / n;
    const f = Math.pow(1 + r, n);
    return (P * r * f) / (f - 1);
  }
  function amortise(P, annual, n, emi) {
    const r = annual / 1200, years = [];
    let bal = P;
    for (let m = 1; m <= n && bal > 0.005; m++) {
      const int = bal * r;
      const prin = m === n ? bal : Math.min(emi - int, bal);
      const yi = Math.ceil(m / 12) - 1;
      if (!years[yi]) years[yi] = { year: yi + 1, open: bal, prin: 0, int: 0 };
      bal -= prin;
      years[yi].prin += prin;
      years[yi].int += int;
      years[yi].close = Math.max(0, bal);
    }
    return years;
  }
  function loanSchedule(P, R, n, emi) {
    const ys = amortise(P, R, n, emi);
    let tp = 0, ti = 0;
    const rows = ys.map((y) => {
      tp += y.prin; ti += y.int;
      return ['Year ' + y.year, inr(y.open, 2), inr(y.prin, 2), inr(y.int, 2), inr(y.prin + y.int, 2), inr(y.close, 2)];
    });
    return {
      title: 'Year-by-year amortisation',
      head: ['Loan year', 'Opening balance', 'Principal', 'Interest', 'Paid in year', 'Closing balance'],
      rows,
      foot: ['Total', '', inr(tp, 2), inr(ti, 2), inr(tp + ti, 2), ''],
    };
  }
  function loanCheck(P, R, n, what) {
    if (!pos(P)) return hint('Enter the ' + (what || 'loan amount') + ' to see the instalment.');
    if (!ok(R) || R < 0) return hint('Enter the annual interest rate (0 or more).');
    if (!(n >= 1)) return hint('Enter a tenure of at least one month.');
    if (n > 600) return hint('Tenure looks too long; keep it within 50 years.');
    return null;
  }
  const EMI_BASIS = 'Reducing balance with monthly rests: EMI = P·r·(1+r)ⁿ ÷ ((1+r)ⁿ − 1), where r is the annual rate ÷ 12 and n the number of months.';

  /* ---------- income tax ---------- */
  const NEW_SLABS = [[4e5, 0], [8e5, 5], [12e5, 10], [16e5, 15], [20e5, 20], [24e5, 25], [Infinity, 30]];
  const OLD_EXEMPT = { u60: 2.5e5, s60: 3e5, s80: 5e5 };
  const oldSlabs = (age) => [[OLD_EXEMPT[age] || 2.5e5, 0], [5e5, 5], [10e5, 20], [Infinity, 30]];
  function slabTax(ti, slabs) {
    let tax = 0, prev = 0;
    const parts = [];
    for (const [upto, rate] of slabs) {
      if (ti > prev && upto > prev) {
        const top = Math.min(ti, upto), t = ((top - prev) * rate) / 100;
        parts.push([prev, top, rate, t]);
        tax += t;
      }
      prev = Math.max(prev, upto);
    }
    return { tax, parts };
  }
  function surchargeRate(ti, regime) {
    if (ti > 5e7) return regime === 'old' ? 37 : 25;
    if (ti > 2e7) return 25;
    if (ti > 1e7) return 15;
    if (ti > 5e6) return 10;
    return 0;
  }
  function regimeTax(ti, regime, age) {
    const slabs = regime === 'new' ? NEW_SLABS : oldSlabs(age);
    const limit = regime === 'new' ? 12e5 : 5e5, maxRebate = regime === 'new' ? 60000 : 12500;
    const s = slabTax(ti, slabs);
    const rebate = ti <= limit ? Math.min(s.tax, maxRebate) : 0;
    let net = s.tax - rebate, relief = 0;
    if (regime === 'new' && ti > limit && net > ti - limit) { relief = net - (ti - limit); net = ti - limit; }
    const sr = surchargeRate(ti, regime);
    let sur = (net * sr) / 100, surRelief = 0;
    if (sr) {
      const T = [5e7, 2e7, 1e7, 5e6].find((t) => ti > t && surchargeRate(t, regime) < sr);
      if (T) { const at = regimeTax(T, regime, age); const cap = at.net + at.sur + (ti - T); if (net + sur > cap) { surRelief = net + sur - cap; sur = Math.max(0, cap - net); } }
    }
    const cess = ((net + sur) * 4) / 100;
    const total = Math.round((net + sur + cess) / 10) * 10; // sec. 288B
    return { slab: s.tax, parts: s.parts, rebate, relief, sr, sur, surRelief, net, cess, total };
  }
  const round10 = (x) => Math.round(x / 10) * 10; // sec. 288A
  function incomeTax(v) {
    const salary = z(v.salary), other = z(v.other);
    if (!(salary > 0 || other > 0)) return hint('Enter your salary or other income to compare the two regimes.');
    const age = v.age;
    // New regime
    const sdN = Math.min(75000, salary);
    const tiN = round10(Math.max(0, salary - sdN + other));
    // Old regime
    const hra = Math.min(z(v.hra), salary);
    const sdO = Math.min(50000, salary - hra);
    const hp = Math.min(z(v.int24b), 2e5);
    const gti = Math.max(0, salary - hra - sdO + other - hp);
    const c80 = Math.min(z(v.d80c), 1.5e5);
    const via = Math.min(gti, c80 + z(v.d80d) + z(v.dother));
    const tiO = round10(gti - via);
    const n = regimeTax(tiN, 'new', age), o = regimeTax(tiO, 'old', age);
    const lower = n.total <= o.total ? 'new' : 'old', diff = Math.abs(n.total - o.total);
    const dash = '—';
    const rows = [
      H('Income'),
      ['Gross salary', inr(salary), inr(salary)],
      S('Less: HRA exemption', dash, inr(hra)),
      S('Less: standard deduction', inr(sdN), inr(sdO)),
      ['Other income', inr(other), inr(other)],
      S('Less: home-loan interest, sec. 24(b)', dash, inr(hp)),
      S('Less: deductions, Chapter VI-A', dash, inr(via)),
      T('Total income', inr(tiN), inr(tiO)),
      H('Tax'),
      ['Tax on slabs', inr(n.slab), inr(o.slab)],
      S('Less: rebate, sec. 87A', inr(n.rebate), inr(o.rebate)),
      S('Less: marginal relief on rebate', inr(n.relief), dash),
      ['Surcharge', n.sr ? inr(n.sur) + ' @ ' + n.sr + '%' + (n.surRelief ? ' after relief' : '') : inr(0), o.sr ? inr(o.sur) + ' @ ' + o.sr + '%' + (o.surRelief ? ' after relief' : '') : inr(0)],
      ['Health & education cess @ 4%', inr(n.cess), inr(o.cess)],
      T('Tax payable', inr(n.total), inr(o.total)),
      ['Effective rate on gross income', pct((n.total / (salary + other)) * 100), pct((o.total / (salary + other)) * 100)],
    ];
    const slabRows = (r) => r.parts.map((p) => [inr(p[0]) + ' – ' + inr(p[1]), p[2] + '%', inr(p[3])]);
    const notes = [
      'Old-regime deductions are capped where the law caps them: 80C at ₹1,50,000 and home-loan interest on a self-occupied house at ₹2,00,000. Enter 80D and other deductions at the amounts you are entitled to.',
      'The new-regime rebate (up to ₹60,000) is not available against tax on special-rate income such as capital gains under sec. 111A, 112 and 112A; this calculator treats all income at slab rates.',
      'Marginal relief on surcharge is applied: just above ₹50 lakh, ₹1 crore, ₹2 crore or ₹5 crore, tax plus surcharge cannot exceed the tax at the threshold plus the income above it.',
    ];
    if (age !== 'u60') notes.push('Age changes only the old-regime exemption limit; the new regime has the same slabs for every age.');
    return {
      answer: inr(Math.min(n.total, o.total)),
      label: 'Tax payable for Tax Year 2026-27 under the ' + (lower === 'new' ? 'new' : 'old') + ' regime, the lower of the two.',
      frank: diff ? (lower === 'new' ? 'New' : 'Old') + ' regime saves ' + inr(diff) : 'Both regimes equal',
      head: ['', 'New regime', 'Old regime'],
      rows,
      basis: 'Slabs per Finance Act 2025 (sec. 115BAC new regime as amended), carried to Tax Year 2026-27 under the Income-tax Act, 2025; standard deduction ₹75,000 new / ₹50,000 old; rebate u/s 87A up to ₹60,000 (income to ₹12 lakh) new / ₹12,500 (income to ₹5 lakh) old; 4% health & education cess; income and tax rounded to the nearest ₹10.',
      notes,
      schedules: [
        { title: 'Slab-wise tax, new regime', head: ['Slab', 'Rate', 'Tax'], rows: slabRows(n), foot: ['Total', '', inr(n.slab)] },
        { title: 'Slab-wise tax, old regime', head: ['Slab', 'Rate', 'Tax'], rows: slabRows(o), foot: ['Total', '', inr(o.slab)] },
      ],
    };
  }

  /* ---------- TDS ---------- */
  // limit: threshold; per: wording; excess: TDS only on amount above limit; gte: threshold is "or more"
  const TDS = {
    '194C-i': { sec: '194C', label: 'Contractor: individual or HUF', rate: 1, limit: 30000, th: 'Single payment above ₹30,000, or aggregate above ₹1,00,000 in the year.' },
    '194C-o': { sec: '194C', label: 'Contractor: others', rate: 2, limit: 30000, th: 'Single payment above ₹30,000, or aggregate above ₹1,00,000 in the year.' },
    '194J-p': { sec: '194J', label: 'Professional fees', rate: 10, limit: 50000, th: 'Above ₹50,000 in the year (no threshold for director fees).' },
    '194J-t': { sec: '194J', label: 'Fees for technical services', rate: 2, limit: 50000, th: 'Above ₹50,000 in the year.' },
    '194I-b': { sec: '194-I', label: 'Rent: land, building or furniture', rate: 10, limit: 50000, th: 'Above ₹50,000 for a month or part of a month.', per: 'month' },
    '194I-m': { sec: '194-I', label: 'Rent: plant, machinery or equipment', rate: 2, limit: 50000, th: 'Above ₹50,000 for a month or part of a month.', per: 'month' },
    '194H': { sec: '194H', label: 'Commission or brokerage', rate: 2, limit: 20000, th: 'Above ₹20,000 in the year.' },
    '194A-o': { sec: '194A', label: 'Interest (non-bank payer)', rate: 10, limit: 10000, th: 'Above ₹10,000 in the year.' },
    '194A-b': { sec: '194A', label: 'Interest from bank, co-op bank or post office', rate: 10, limit: 50000, th: 'Above ₹50,000 in the year (₹1,00,000 for senior citizens).' },
    '194Q': { sec: '194Q', label: 'Purchase of goods', rate: 0.1, limit: 5e6, excess: true, noPan: 5, th: 'On the amount above ₹50 lakh paid to one seller in the year; only for buyers with turnover above ₹10 crore in the previous year.' },
    '194IA': { sec: '194-IA', label: 'Purchase of immovable property', rate: 1, limit: 5e6, gte: true, th: 'Consideration of ₹50 lakh or more (on the higher of consideration and stamp-duty value).' },
    '194IB': { sec: '194-IB', label: 'Rent paid by individual or HUF (not under audit)', rate: 2, limit: 50000, th: 'Rent above ₹50,000 a month; deducted once, from the last month’s rent of the year or tenancy.', per: 'month' },
    '194D': { sec: '194D', label: 'Insurance commission (payee not a company)', rate: 2, limit: 20000, th: 'Above ₹20,000 in the year.' },
    '194T': { sec: '194T', label: 'Payments by a firm to its partner', rate: 10, limit: 20000, th: 'Salary, remuneration, commission, bonus or interest above ₹20,000 in the year.' },
  };
  function tds(v) {
    const t = TDS[v.type], amt = v.amount;
    if (!t) return hint('Choose a payment type.');
    if (!pos(amt)) return hint('Enter the payment amount to see the TDS.');
    const crossed = v.crossed === 'yes';
    let base;
    const ib = v.type === '194IB', months = ib ? Math.min(12, Math.max(1, Math.round(z(v.months) || 12))) : 1;
    if (ib) base = amt > t.limit ? amt * months : 0;
    else if (t.excess) base = crossed ? amt : Math.max(0, amt - t.limit);
    else base = crossed || (t.gte ? amt >= t.limit : amt > t.limit) ? amt : 0;
    const pan = v.pan === 'yes';
    const rate = pan ? t.rate : t.noPan || Math.max(20, t.rate);
    let tax = Math.round((base * rate) / 100);
    if (ib && !pan) tax = Math.min(tax, Math.round(amt));
    const notes = [
      'Threshold: ' + t.th,
      'From 1 April 2026 the Income-tax Act, 2025 consolidates these provisions in sec. 393 (tables of payments to residents); rates and thresholds shown follow the old-Act section in brackets, as carried over.',
      'No surcharge or cess is added to TDS on payments to residents. Salary (sec. 192) is excluded: it depends on the employee’s full-year tax.',
    ];
    if (!pan) notes.push(t.sec === '194-IB' ? 'Without PAN, TDS at 20% under sec. 206AA, but not more than the last month’s rent.' : t.sec === '194Q' ? 'Without PAN, sec. 206AA sets 5% for purchase of goods.' : 'Without PAN, sec. 206AA requires the higher of the normal rate and 20%.');
    if (t.sec === '194C') notes.push('No TDS on payments to a transporter owning ten or fewer goods carriages who furnishes PAN and a declaration.');
    if (!base) notes.push('This payment is within the threshold, so no TDS is due unless the year’s aggregate crosses it.');
    return {
      answer: inr(tax),
      label: (ib ? 'TDS for ' + months + ' month' + (months > 1 ? 's' : '') + ' of rent, deducted from the last month’s rent, under sec. ' : 'TDS on this payment under sec. ') + t.sec + (base ? '' : ' (within the threshold)'),
      frank: pan ? null : 'Higher rate: no PAN',
      rows: [
        ['Payment', t.label],
        ['Section (old Act)', t.sec],
        [ib ? 'Monthly rent' : 'Amount of payment', inr(amt, 2)],
        ...(ib ? [['Months', String(months)]] : []),
        ['Threshold crossed for the year', crossed ? 'Yes, already' : t.excess ? 'Applied to the excess' : base ? 'Yes, by this payment' : 'No'],
        ['Amount subject to TDS', inr(base, 2)],
        ['Rate', pct(rate, rate % 1 ? 1 : 0) + (pan ? '' : ' (no PAN, sec. 206AA)')],
        T('TDS to deduct', inr(tax)),
        [ib ? 'Last month’s rent after TDS' : 'Net payable to payee', inr(Math.max(0, amt - tax), 2)],
      ],
      basis: 'Rates and thresholds for FY 2026-27 under sec. ' + t.sec + ' of the Income-tax Act, 1961 as amended by Finance Act 2025, now in sec. 393 of the Income-tax Act, 2025; TDS rounded to the nearest rupee.',
      notes,
    };
  }

  /* ---------- registry ---------- */
  const CALCS = {
    'income-tax': {
      inputs: [
        select('age', 'Age during the year', [['u60', 'Below 60'], ['s60', '60 to 79 (senior citizen)'], ['s80', '80 and above (super senior)']], 'u60'),
        money('salary', 'Gross salary income (annual)', '20,00,000', { hint: 'Before any exemption or deduction.' }),
        money('other', 'Other income (annual)', '0', { hint: 'Interest, rent and the like, taxed at slab rates.' }),
        { divider: 'Old-regime deductions' },
        money('hra', 'HRA exemption', '0', { half: true }),
        money('d80c', '80C investments', '1,50,000', { half: true, hint: 'Capped at ₹1,50,000.' }),
        money('d80d', '80D health insurance', '25,000', { half: true }),
        money('int24b', 'Home-loan interest, 24(b)', '0', { half: true, hint: 'Capped at ₹2,00,000.' }),
        money('dother', 'Other deductions (80E, 80G, 80TTA, professional tax)', '0'),
      ],
      compute: incomeTax,
    },

    tds: {
      inputs: [
        select('type', 'Payment type', Object.keys(TDS).map((k) => [k, TDS[k].label + ' · ' + TDS[k].sec + ' · ' + TDS[k].rate + '%']), '194J-p'),
        money('amount', 'Amount of payment', '75,000', { hint: 'For rent, the monthly rent; for 194Q, the year’s purchases from the seller.' }),
        radio('pan', 'Payee has furnished PAN', [['yes', 'Yes'], ['no', 'No']], 'yes', { half: true }),
        radio('crossed', 'Year’s threshold already crossed', [['no', 'No'], ['yes', 'Yes']], 'no', { half: true }),
        numIn('months', 'Months of rent in the year or tenancy', '12', 'months', { half: true, showIf: (v) => v.type === '194IB' }),
      ],
      compute: tds,
    },

    hra: {
      inputs: [
        money('basic', 'Basic salary (per month)', '50,000', { half: true }),
        money('da', 'Dearness allowance (per month)', '0', { half: true, hint: 'Only the part that counts for retirement benefits.' }),
        money('hra', 'HRA received (per month)', '20,000', { half: true }),
        money('rent', 'Rent paid (per month)', '25,000', { half: true }),
        radio('metro', 'City where you live', [['yes', 'Delhi, Mumbai, Kolkata, Chennai'], ['no', 'Elsewhere']], 'yes'),
        numIn('months', 'Months in the year', '12', 'months', { hint: 'Months you received HRA and paid rent.' }),
      ],
      compute(v) {
        const months = Math.round(z(v.months));
        if (!pos(v.basic)) return hint('Enter your basic salary to work out the exemption.');
        if (!pos(v.hra)) return hint('Enter the HRA you receive each month.');
        if (!(months >= 1 && months <= 12)) return hint('Months should be between 1 and 12.');
        const sal = v.basic + z(v.da), rent = z(v.rent), metro = v.metro === 'yes';
        const a = v.hra, b = Math.max(0, rent - 0.1 * sal), c = sal * (metro ? 0.5 : 0.4);
        const ex = Math.min(a, b, c), least = ex === a ? 'actual HRA' : ex === b ? 'rent less 10% of salary' : (metro ? '50%' : '40%') + ' of salary';
        return {
          answer: inr(ex * months),
          label: 'HRA exempt for ' + plural(months, 'month') + ' (old regime), limited by ' + least + '.',
          head: ['', 'Per month', 'For the period'],
          rows: [
            ['Salary (basic + DA)', inr(sal), inr(sal * months)],
            H('Least of'),
            S('(a) Actual HRA received', inr(a), inr(a * months)),
            S('(b) Rent paid less 10% of salary', inr(b), inr(b * months)),
            S('(c) ' + (metro ? '50%' : '40%') + ' of salary', inr(c), inr(c * months)),
            T('HRA exempt', inr(ex), inr(ex * months)),
            ['HRA taxable', inr(a - ex), inr((a - ex) * months)],
          ],
          basis: 'Sec. 10(13A) with rule 2A of the Income-tax Rules (carried into the Income-tax Act, 2025); salary means basic plus DA forming part of retirement benefits, for the period of occupation.',
          notes: [
            'Available only under the old regime; the new regime allows no HRA exemption.',
            'With no rent paid, the whole HRA is taxable. Rent above ₹1,00,000 a year needs the landlord’s PAN.',
            'The draft Income-tax Rules, 2026 propose adding Bengaluru, Hyderabad, Pune and Ahmedabad to the 50% cities; until notified, they take 40%.',
          ],
        };
      },
    },

    gst: {
      inputs: [
        money('amount', 'Amount', '10,000'),
        select('rate', 'GST rate', [['0.25', '0.25% (rough precious stones)'], ['3', '3% (gold, silver, jewellery)'], ['5', '5%'], ['12', '12% (legacy)'], ['18', '18%'], ['28', '28% (legacy)'], ['40', '40% (luxury and sin goods)']], '18'),
        radio('mode', 'The amount is', [['add', 'Before GST: add GST'], ['remove', 'Including GST: remove GST']], 'add'),
        radio('supply', 'Supply', [['intra', 'Within the state (CGST + SGST)'], ['inter', 'Between states (IGST)']], 'intra'),
      ],
      compute(v) {
        const amt = v.amount, rate = parseFloat(v.rate);
        if (!pos(amt)) return hint('Enter an amount to add or remove GST.');
        const add = v.mode === 'add';
        const taxable = add ? amt : (amt * 100) / (100 + rate);
        const gst = add ? (amt * rate) / 100 : amt - taxable, total = taxable + gst;
        const intra = v.supply === 'intra';
        const rows = [['Taxable value', inr(taxable, 2)]];
        if (intra) rows.push(S('CGST @ ' + rate / 2 + '%', inr(gst / 2, 2)), S('SGST @ ' + rate / 2 + '%', inr(gst / 2, 2)));
        else rows.push(S('IGST @ ' + rate + '%', inr(gst, 2)));
        rows.push(['Total GST', inr(gst, 2)], T('Value including GST', inr(total, 2)));
        if (!add) rows.push(['Taxable value = amount × 100 ÷ (100 + ' + rate + ')', inr(taxable, 2)]);
        return {
          answer: inr(add ? total : taxable, 2),
          label: add ? 'Price including ' + rate + '% GST' : 'Taxable value, excluding ' + rate + '% GST',
          rows,
          basis: 'CGST Act and IGST Act, 2017; rate structure as rationalised from 22 September 2025 (GST 2.0) to 5%, 18% and 40% slabs, with 0.25% and 3% for precious stones and metals.',
          notes: [
            'The 12% and 28% rates survive only for a few items and for supplies before 22 September 2025; check the current rate for your HSN or SAC code.',
            'Within a state, tax splits equally into CGST and SGST (or UTGST); between states, the whole is IGST.',
          ],
        };
      },
    },

    'gst-mrp': {
      inputs: [
        money('mrp', 'MRP (inclusive of GST)', '1,180'),
        select('rate', 'GST rate', [['0.25', '0.25%'], ['3', '3%'], ['5', '5%'], ['12', '12% (legacy)'], ['18', '18%'], ['28', '28% (legacy)'], ['40', '40%']], '18'),
        numIn('qty', 'Quantity', '1', 'units', { half: true }),
        radio('supply', 'Supply', [['intra', 'Within the state'], ['inter', 'Between states']], 'intra', { half: true }),
      ],
      compute(v) {
        const rate = parseFloat(v.rate), qty = pos(v.qty) ? v.qty : 1;
        if (!pos(v.mrp)) return hint('Enter the MRP printed on the pack.');
        const mrp = v.mrp * qty, taxable = (mrp * 100) / (100 + rate), gst = mrp - taxable;
        const intra = v.supply === 'intra';
        const rows = [
          ['MRP × quantity', inr(mrp, 2)],
          ['Taxable value = MRP × 100 ÷ (100 + ' + rate + ')', inr(taxable, 2)],
        ];
        if (intra) rows.push(S('CGST @ ' + rate / 2 + '%', inr(gst / 2, 2)), S('SGST @ ' + rate / 2 + '%', inr(gst / 2, 2)));
        else rows.push(S('IGST @ ' + rate + '%', inr(gst, 2)));
        rows.push(T('GST included in the MRP', inr(gst, 2)), ['GST as share of MRP', pct((gst / mrp) * 100)]);
        return {
          answer: inr(taxable, 2),
          label: 'Taxable value inside an MRP of ' + inr(mrp, 2),
          rows,
          basis: 'MRP is treated as fully inclusive of GST: taxable value = MRP × 100 ÷ (100 + rate). Rates as rationalised from 22 September 2025.',
          notes: ['Retail sale at MRP must not exceed the printed price; any trade discount on the invoice reduces the taxable value further (sec. 15, CGST Act).'],
        };
      },
    },

    'gst-rate': {
      inputs: [
        money('taxable', 'Taxable value (excluding GST)', '1,000'),
        money('total', 'Price including GST', '1,180'),
      ],
      compute(v) {
        if (!pos(v.taxable) || !pos(v.total)) return hint('Enter both the taxable value and the GST-inclusive price.');
        if (v.total < v.taxable) return hint('The GST-inclusive price should be at least the taxable value.');
        const gst = v.total - v.taxable, rate = (gst / v.taxable) * 100;
        const slabs = [0, 0.25, 3, 5, 12, 18, 28, 40];
        const near = slabs.reduce((a, b) => (Math.abs(b - rate) < Math.abs(a - rate) ? b : a));
        return {
          answer: pct(rate),
          label: 'GST rate implied by the two figures',
          frank: Math.abs(near - rate) < 0.01 ? 'Matches ' + near + '% slab' : null,
          rows: [
            ['Price including GST', inr(v.total, 2)],
            S('Less: taxable value', inr(v.taxable, 2)),
            T('GST amount', inr(gst, 2)),
            ['Rate = GST ÷ taxable value × 100', pct(rate, 4)],
            ['Nearest notified rate', near + '%'],
          ],
          basis: 'Rate = (inclusive price − taxable value) ÷ taxable value × 100. Notified rates: 0.25%, 3%, 5%, 18% and 40%, with legacy 12% and 28%.',
          notes: Math.abs(near - rate) >= 0.01 ? ['The figures do not match a notified rate; check for rounding, discounts or cess in the price.'] : [],
        };
      },
    },

    'net-profit': {
      inputs: [
        money('revenue', 'Revenue from operations', '50,00,000'),
        money('cogs', 'Cost of goods sold', '30,00,000', { half: true }),
        money('opex', 'Operating expenses', '8,00,000', { half: true }),
        money('otherinc', 'Other income', '50,000', { half: true }),
        money('dep', 'Depreciation and amortisation', '1,50,000', { half: true }),
        money('interest', 'Finance costs (interest)', '2,00,000', { half: true }),
        numIn('tax', 'Tax rate', '25.17', '%', { half: true, hint: '25.17% for companies under sec. 115BAA.' }),
      ],
      compute(v) {
        const rev = v.revenue;
        if (!pos(rev)) return hint('Enter revenue from operations to work down to net profit.');
        const gp = rev - z(v.cogs), ebitda = gp - z(v.opex) + z(v.otherinc), ebit = ebitda - z(v.dep), pbt = ebit - z(v.interest);
        const rate = Math.min(100, z(v.tax)), tax = pbt > 0 ? (pbt * rate) / 100 : 0, np = pbt - tax;
        const m = (x) => pct((x / rev) * 100, 1);
        return {
          answer: inr(np),
          label: 'Net profit after tax · ' + m(np) + ' of revenue',
          head: ['', 'Amount', 'Margin'],
          rows: [
            ['Revenue from operations', inr(rev), '100.0%'],
            S('Less: cost of goods sold', inr(z(v.cogs)), ''),
            T('Gross profit', inr(gp), m(gp)),
            S('Less: operating expenses', inr(z(v.opex)), ''),
            S('Add: other income', inr(z(v.otherinc)), ''),
            T('EBITDA', inr(ebitda), m(ebitda)),
            S('Less: depreciation and amortisation', inr(z(v.dep)), ''),
            T('EBIT', inr(ebit), m(ebit)),
            S('Less: finance costs', inr(z(v.interest)), ''),
            T('Profit before tax', inr(pbt), m(pbt)),
            S('Less: tax @ ' + pct(rate), inr(tax), ''),
            T('Net profit', inr(np), m(np)),
          ],
          basis: 'Statement of profit and loss in the Schedule III order; tax applied at the rate you enter on positive profit before tax (no tax on a loss).',
          notes: ['Actual tax follows taxable income, not book profit: disallowances, tax depreciation and MAT (where applicable) can change it.'],
        };
      },
    },

    'net-worth': {
      inputs: [
        money('capital', 'Paid-up share capital', '10,00,000'),
        money('reserves', 'Free reserves (excluding securities premium)', '25,00,000'),
        money('premium', 'Securities premium', '5,00,000'),
        money('losses', 'Accumulated losses', '0', { half: true }),
        money('deferred', 'Deferred expenditure', '0', { half: true }),
        money('misc', 'Miscellaneous expenditure not written off', '50,000'),
      ],
      compute(v) {
        if (!pos(v.capital)) return hint('Enter paid-up share capital to work out net worth.');
        const add = v.capital + z(v.reserves) + z(v.premium), less = z(v.losses) + z(v.deferred) + z(v.misc), nw = add - less;
        return {
          answer: inr(nw),
          label: nw < 0 ? 'Net worth is negative: losses exceed capital and reserves.' : 'Net worth under sec. 2(57), Companies Act 2013',
          rows: [
            ['Paid-up share capital', inr(v.capital)],
            S('Add: free reserves', inr(z(v.reserves))),
            S('Add: securities premium', inr(z(v.premium))),
            T('Aggregate of capital and reserves', inr(add)),
            S('Less: accumulated losses', inr(z(v.losses))),
            S('Less: deferred expenditure', inr(z(v.deferred))),
            S('Less: miscellaneous expenditure not written off', inr(z(v.misc))),
            T('Net worth', inr(nw)),
          ],
          basis: 'Sec. 2(57), Companies Act 2013: paid-up share capital + all reserves created out of profits + securities premium − accumulated losses − deferred expenditure − miscellaneous expenditure not written off, per the audited balance sheet.',
          notes: ['Exclude reserves created out of revaluation of assets, write-back of depreciation and amalgamation.'],
        };
      },
    },

    'effective-capital': {
      inputs: [
        money('capital', 'Paid-up share capital', '50,00,000', { hint: 'Excluding share application money and advances against shares.' }),
        money('reserves', 'Reserves and surplus', '1,20,00,000', { hint: 'Excluding revaluation reserve and securities premium.' }),
        money('premium', 'Securities premium', '10,00,000'),
        money('loans', 'Long-term loans and deposits', '40,00,000', { hint: 'Repayable after one year.' }),
        money('invest', 'Investments', '15,00,000', { half: true }),
        money('losses', 'Accumulated losses', '0', { half: true }),
        money('prelim', 'Preliminary expenses not written off', '0'),
        radio('invco', 'Is it an investment company?', [['no', 'No'], ['yes', 'Yes']], 'no'),
      ],
      compute(v) {
        if (!pos(v.capital)) return hint('Enter paid-up share capital to work out effective capital.');
        const invco = v.invco === 'yes', inv = invco ? 0 : z(v.invest);
        const add = v.capital + z(v.reserves) + z(v.premium) + z(v.loans), ec = add - inv - z(v.losses) - z(v.prelim);
        return {
          answer: inr(ec),
          label: ec < 0 ? 'Effective capital is negative; Section II of Schedule V then allows the lowest remuneration band.' : 'Effective capital for managerial remuneration under Schedule V',
          rows: [
            ['Paid-up share capital', inr(v.capital)],
            S('Add: reserves and surplus', inr(z(v.reserves))),
            S('Add: securities premium', inr(z(v.premium))),
            S('Add: long-term loans and deposits', inr(z(v.loans))),
            T('Sub-total', inr(add)),
            S('Less: investments' + (invco ? ' (not deducted: investment company)' : ''), inr(inv)),
            S('Less: accumulated losses', inr(z(v.losses))),
            S('Less: preliminary expenses not written off', inr(z(v.prelim))),
            T('Effective capital', inr(ec)),
          ],
          basis: 'Explanation I to Section II, Part II of Schedule V, Companies Act 2013; computed as on the last day of the financial year before the year of appointment.',
          notes: ['An investment company is one whose principal business is acquiring shares, stock, debentures or other securities; companies whose objects include financing industrial enterprises or infrastructure also keep their investments.'],
        };
      },
    },

    nsc: {
      inputs: [
        money('principal', 'Amount invested', '1,00,000'),
        numIn('rate', 'Interest rate', '7.7', '% p.a.', { half: true }),
        numIn('years', 'Term', '5', 'years', { half: true }),
      ],
      compute(v) {
        const P = v.principal, R = v.rate, Y = Math.round(z(v.years));
        if (!pos(P)) return hint('Enter the amount invested in NSC.');
        if (!pos(R)) return hint('Enter the interest rate (7.7% for NSC VIII issue).');
        if (!(Y >= 1 && Y <= 10)) return hint('Enter a term between 1 and 10 years.');
        let bal = P, tot = 0, ded = 0;
        const rows = [];
        for (let y = 1; y <= Y; y++) {
          const int = (bal * R) / 100;
          tot += int;
          if (y < Y) ded += int;
          rows.push(['Year ' + y, inr(bal, 2), inr(int, 2), inr(bal + int, 2), y < Y ? 'Yes, deemed reinvested' : 'No, taxable']);
          bal += int;
        }
        return {
          answer: inr(bal, 2),
          label: 'Maturity value after ' + plural(Y, 'year'),
          rows: [
            ['Amount invested', inr(P, 2)],
            ['Rate, compounded annually', pct(R) + ' p.a.'],
            ['Maturity = P × (1 + r)ⁿ', inr(bal, 2)],
            T('Total interest', inr(tot, 2)),
            ['Interest of years 1 to ' + (Y - 1) + ', eligible for 80C', inr(ded, 2)],
            ['Interest of the final year', inr(tot - ded, 2)],
          ],
          basis: 'National Savings Certificate (VIII Issue) Scheme, 2019: interest compounded annually, payable on maturity after five years; 7.7% p.a. as notified for 2023-24 onward. Check the rate for your purchase quarter.',
          notes: [
            'Interest accrued in years 1 to 4 is deemed reinvested and qualifies for the 80C deduction under the old regime, while still being taxable as income each year.',
            'Declare the accrued interest each year as income from other sources; the final year’s interest is taxable and not deductible.',
          ],
          schedules: [{ title: 'Year-by-year accrual', head: ['Year', 'Opening value', 'Interest accrued', 'Closing value', '80C eligible'], rows, foot: ['Total', '', inr(tot, 2), inr(bal, 2), ''] }],
        };
      },
    },

    emi: {
      inputs: [money('principal', 'Loan amount', '10,00,000'), rateIn('8.5'), ...tenureIns('20')],
      compute(v) {
        const P = v.principal, R = v.rate, n = monthsOf(v);
        const bad = loanCheck(P, R, n);
        if (bad) return bad;
        const emi = emiOf(P, R, n), total = emi * n;
        return {
          answer: inr(emi, 2),
          label: 'Monthly instalment over ' + tenureText(n),
          rows: [
            ['Loan amount (P)', inr(P, 2)],
            ['Monthly rate (r)', num(R / 12, 4) + '%'],
            ['Instalments (n)', num(n)],
            T('EMI', inr(emi, 2)),
            ['Total of instalments', inr(total, 2)],
            ['Total interest', inr(total - P, 2)],
            ['Interest as share of total paid', pct(((total - P) / total) * 100)],
          ],
          basis: EMI_BASIS,
          notes: ['Lenders round the EMI, usually to the rupee, and adjust the last instalment; the schedule assumes no prepayment or rate change.'],
          schedules: [loanSchedule(P, R, n, emi)],
        };
      },
    },

    'auto-loan': {
      inputs: [
        money('price', 'On-road price of the vehicle', '12,00,000'),
        money('down', 'Down payment', '2,00,000', { half: true }),
        numIn('fee', 'Processing fee', '0.5', '%', { half: true, hint: 'Of the loan amount; 0 if none.' }),
        rateIn('9.25'),
        ...tenureIns('5'),
      ],
      compute(v) {
        if (!pos(v.price)) return hint('Enter the price of the vehicle.');
        const P = v.price - z(v.down);
        if (P <= 0) return hint('The down payment covers the whole price; there is no loan.');
        const R = v.rate, n = monthsOf(v);
        const bad = loanCheck(P, R, n);
        if (bad) return bad;
        const emi = emiOf(P, R, n), total = emi * n, fee = (P * z(v.fee)) / 100;
        return {
          answer: inr(emi, 2),
          label: 'Monthly instalment on a loan of ' + inr(P) + ' over ' + tenureText(n),
          rows: [
            ['Vehicle price', inr(v.price, 2)],
            S('Less: down payment', inr(z(v.down), 2)),
            T('Loan amount', inr(P, 2)),
            ['Loan-to-price', pct((P / v.price) * 100, 1)],
            T('EMI', inr(emi, 2)),
            ['Total of instalments', inr(total, 2)],
            ['Total interest', inr(total - P, 2)],
            ['Processing fee @ ' + pct(z(v.fee)), inr(fee, 2)],
            T('Total cost of the vehicle', inr(z(v.down) + total + fee, 2)),
          ],
          basis: EMI_BASIS + ' Processing fee charged once on the loan amount; GST on the fee is not included.',
          notes: ['Total cost adds the down payment, all instalments and the processing fee; insurance and registration are taken as part of the on-road price.'],
          schedules: [loanSchedule(P, R, n, emi)],
        };
      },
    },

    'home-loan': {
      inputs: [
        money('value', 'Property value', '60,00,000'),
        radio('basis', 'Loan set by', [['ltv', 'Loan-to-value %'], ['amt', 'Loan amount']], 'ltv'),
        numIn('ltv', 'Loan-to-value', '80', '%', { showIf: (v) => v.basis === 'ltv' }),
        money('amount', 'Loan amount', '48,00,000', { showIf: (v) => v.basis === 'amt' }),
        rateIn('8.5'),
        numIn('tenure', 'Tenure', '20', 'years', { half: true }),
      ],
      compute(v) {
        if (!pos(v.value)) return hint('Enter the property value.');
        const P = v.basis === 'ltv' ? (v.value * z(v.ltv)) / 100 : z(v.amount);
        const R = v.rate, n = ok(v.tenure) && v.tenure > 0 ? Math.round(v.tenure * 12) : NaN;
        const bad = loanCheck(P, R, n);
        if (bad) return bad;
        const emi = emiOf(P, R, n), total = emi * n, ltv = (P / v.value) * 100;
        const cap = P <= 3e6 ? 90 : P <= 7.5e6 ? 80 : 75;
        const notes = ['Interest up to ₹2,00,000 a year on a self-occupied house is deductible under sec. 24(b), and principal within 80C, in the old regime only.'];
        if (ltv > cap) notes.unshift('A loan-to-value of ' + pct(ltv, 1) + ' is above the RBI ceiling of ' + cap + '% for a loan of this size; lenders will expect a larger own contribution.');
        return {
          answer: inr(emi, 2),
          label: 'Monthly instalment on ' + inr(P) + ' over ' + tenureText(n),
          frank: ltv > cap ? 'Above RBI LTV cap' : null,
          rows: [
            ['Property value', inr(v.value)],
            T('Loan amount', inr(P)),
            ['Loan-to-value', pct(ltv, 1) + ' (RBI cap ' + cap + '%)'],
            ['Own contribution', inr(Math.max(0, v.value - P))],
            T('EMI', inr(emi, 2)),
            ['Total of instalments', inr(total, 2)],
            ['Total interest', inr(total - P, 2)],
            ['Interest as share of total paid', pct(((total - P) / total) * 100)],
          ],
          basis: EMI_BASIS + ' LTV ceilings per RBI: 90% for loans up to ₹30 lakh, 80% for loans up to ₹75 lakh, 75% above.',
          notes,
          schedules: [loanSchedule(P, R, n, emi)],
        };
      },
    },

    instalments: {
      inputs: [money('principal', 'Loan amount', '5,00,000'), rateIn('10'), money('emi', 'Instalment you can pay (per month)', '10,000', { half: true })],
      compute(v) {
        const P = v.principal, R = v.rate, E = v.emi;
        if (!pos(P)) return hint('Enter the loan amount.');
        if (!ok(R) || R < 0) return hint('Enter the annual interest rate (0 or more).');
        if (!pos(E)) return hint('Enter the monthly instalment you plan to pay.');
        const r = R / 1200, mi = P * r;
        if (r > 0 && E <= mi) {
          return {
            answer: 'Never',
            label: 'An instalment of ' + inr(E, 2) + ' does not cover the first month’s interest of ' + inr(mi, 2) + '; the loan would never be repaid.',
            rows: [['Loan amount', inr(P, 2)], ['Monthly interest (P × r)', inr(mi, 2)], ['Your instalment', inr(E, 2)], T('Shortfall each month', inr(mi - E, 2))],
            basis: 'An instalment must exceed P × r, the interest for the first month, for the balance to fall.',
            notes: ['Raise the instalment above ' + inr(mi, 2) + ' a month to start repaying principal.'],
          };
        }
        const nExact = r === 0 ? P / E : -Math.log(1 - (P * r) / E) / Math.log(1 + r);
        let full = Math.floor(nExact + 1e-9);
        const g = Math.pow(1 + r, full);
        const bal = r === 0 ? P - E * full : P * g - (E * (g - 1)) / r;
        const last = bal > 0.005 ? bal * (1 + r) : 0;
        const count = full + (last ? 1 : 0), paid = E * full + last;
        return {
          answer: num(count),
          label: 'Monthly instalments to repay the loan, about ' + tenureText(count) + '.',
          rows: [
            ['Loan amount (P)', inr(P, 2)],
            ['Monthly rate (r)', num(R / 12, 4) + '%'],
            ['Instalment (EMI)', inr(E, 2)],
            ['n = −log(1 − P·r ÷ EMI) ÷ log(1 + r)', num(nExact, 2)],
            ['Full instalments', num(full)],
            ['Last, smaller instalment', last ? inr(last, 2) : 'None'],
            T('Total paid', inr(paid, 2)),
            ['Total interest', inr(paid - P, 2)],
          ],
          basis: 'Reducing balance with monthly rests; n = −log(1 − P·r ÷ EMI) ÷ log(1 + r), r = annual rate ÷ 12; any fraction becomes a smaller final instalment.',
          notes: [],
        };
      },
    },

    'rera-developer': {
      inputs: [
        money('realised', 'Amount realised from allottees', '10,00,00,000'),
        money('estimate', 'Estimated total project cost (land + construction)', '12,00,00,000'),
        money('incurred', 'Cost incurred to date', '5,00,00,000', { half: true }),
        numIn('completion', 'Completion as certified', '40', '%', { half: true, hint: 'Leave blank to use cost incurred ÷ estimated cost.' }),
        money('withdrawn', 'Already withdrawn from the designated account', '0'),
      ],
      compute(v) {
        if (!pos(v.realised)) return hint('Enter the amount realised from allottees so far.');
        const deposit = v.realised * 0.7;
        let comp = v.completion, derived = false;
        if (!ok(comp)) {
          if (!pos(v.estimate)) return hint('Enter the certified completion %, or the estimated cost and cost incurred.');
          comp = (z(v.incurred) / v.estimate) * 100;
          derived = true;
        }
        comp = Math.min(100, Math.max(0, comp));
        const prop = (deposit * comp) / 100;
        const capped = pos(v.incurred) ? Math.min(prop, v.incurred) : prop;
        const avail = Math.max(0, capped - z(v.withdrawn));
        return {
          answer: inr(avail),
          label: 'Can be withdrawn now from the designated account, in proportion to completion.',
          rows: [
            ['Amount realised from allottees', inr(v.realised)],
            T('To be deposited: 70%', inr(deposit)),
            ['Free for other use: 30%', inr(v.realised - deposit)],
            ['Completion' + (derived ? ' (cost incurred ÷ estimate)' : ', as certified'), pct(comp, 1)],
            ['Withdrawable in proportion: 70% × completion', inr(prop)],
            ['Limited to cost incurred', pos(v.incurred) ? inr(v.incurred) : 'Not entered'],
            S('Less: already withdrawn', inr(z(v.withdrawn))),
            T('Available to withdraw now', inr(avail)),
            ['Balance to stay in the account', inr(Math.max(0, deposit - Math.max(capped, z(v.withdrawn))))],
          ],
          basis: 'Sec. 4(2)(l)(D), Real Estate (Regulation and Development) Act 2016: 70% of amounts realised kept in a separate scheduled-bank account, used only for land and construction cost, and withdrawn in proportion to completion on certificates from an engineer, an architect and a practising chartered accountant.',
          notes: [
            'State rules and RERA forms (for example Forms 1, 2 and 3) govern the exact computation; the accounts must also be audited within six months of the year end.',
            'Withdrawals are capped here at the cost actually incurred, since the account funds only land and construction cost.',
          ],
        };
      },
    },

    'rera-delay-interest': {
      inputs: [
        money('paid', 'Amount paid by the buyer', '40,00,000'),
        dateIn('promised', 'Promised possession date', '2024-12-31', { half: true }),
        dateIn('actual', 'Actual or expected possession', isoToday(), { half: true }),
        numIn('rate', 'Interest rate', '10.85', '% p.a.', { hint: 'SBI highest MCLR + 2%. Check the current MCLR.' }),
      ],
      compute(v) {
        if (!pos(v.paid)) return hint('Enter the amount you have paid to the promoter.');
        const a = parseDate(v.promised), b = parseDate(v.actual);
        if (!a || !b) return hint('Enter both the promised and the actual (or expected) possession dates.');
        if (!pos(v.rate)) return hint('Enter the interest rate.');
        if (b <= a) return { answer: inr(0), label: 'No delay: possession is on or before the promised date.', rows: [['Promised', fmtDate(a)], ['Actual', fmtDate(b)]], basis: 'Sec. 18(1), RERA 2016.', notes: [] };
        const d = days(a, b), span = ymd(a, b), perMonth = (v.paid * v.rate) / 1200, total = (v.paid * v.rate * d) / 36500;
        return {
          answer: inr(total),
          label: 'Interest for ' + spanText(span) + ' of delay, owed by the promoter.',
          rows: [
            ['Amount paid', inr(v.paid)],
            ['Promised possession', fmtDate(a)],
            ['Actual or expected possession', fmtDate(b)],
            ['Delay', spanText(span) + ' (' + num(d) + ' days)'],
            ['Rate', pct(v.rate) + ' p.a., simple'],
            ['Interest for each month of delay', inr(perMonth, 2)],
            T('Interest = amount × rate × days ÷ 365', inr(total)),
          ],
          basis: 'Sec. 18(1) proviso, RERA 2016: a buyer who stays in the project gets interest for every month of delay until possession, at the rate prescribed in the state rules (in Kerala and most states, SBI’s highest MCLR + 2%; where MCLR is not in use, the benchmark lending rate the SBI fixes).',
          notes: ['Interest runs on amounts actually paid; if you paid in stages after the promised date, interest on each runs from its payment date. The Authority may compute it differently on the facts.'],
        };
      },
    },

    'rera-refund': {
      inputs: [
        { id: 'payments', type: 'rows', label: 'Payments made', fields: [money('amt', 'Amount'), dateIn('date', 'Date paid')], value: [{ amt: '10,00,000', date: '2022-06-15' }, { amt: '15,00,000', date: '2023-09-01' }] },
        dateIn('refund', 'Refund date', isoToday(), { half: true }),
        numIn('rate', 'Interest rate', '10.85', '% p.a.', { half: true, hint: 'SBI highest MCLR + 2%.' }),
      ],
      compute(v) {
        const rd = parseDate(v.refund);
        if (!rd) return hint('Enter the date of refund.');
        if (!pos(v.rate)) return hint('Enter the interest rate.');
        const pays = (v.payments || []).filter((p) => pos(p.amt) && p.date);
        if (!pays.length) return hint('Enter at least one payment with its amount and date.');
        let P = 0, I = 0, late = false;
        const rows = pays.map((p, i) => {
          const d = Math.max(0, days(p.date, rd));
          if (p.date > rd) late = true;
          const int = (p.amt * v.rate * d) / 36500;
          P += p.amt; I += int;
          return [(i + 1) + '. ' + fmtDate(p.date) + ' · ' + num(d) + ' days', inr(p.amt), inr(int)];
        });
        rows.push(T('Total', inr(P), inr(I)));
        const notes = ['Interest is simple, from the date each amount was paid to the date of refund. State rules usually require refund within 45 days of it becoming due.'];
        if (late) notes.unshift('A payment dated after the refund date earns no interest here; check the dates.');
        return {
          answer: inr(P + I),
          label: 'Refund due: ' + inr(P) + ' paid plus ' + inr(I) + ' interest to ' + fmtDate(rd) + '.',
          head: ['Payment', 'Amount', 'Interest'],
          rows,
          basis: 'Sec. 18(1) and 19(4), RERA 2016: on withdrawal for the promoter’s failure, the amount received is refunded with interest at the prescribed rate (SBI highest MCLR + 2% under most state rules) from each payment date.',
          notes,
        };
      },
    },
  };

  if (typeof module === 'object' && module.exports) module.exports = { CALCS, parseNum, emiOf, regimeTax, inr };
  if (typeof document === 'undefined') return;

  /* ---------- renderer ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NUMERIC = { money: 1, number: 1 };

  function inputHTML(slug, f, idPrefix, value) {
    const id = idPrefix + f.id;
    const h = f.hint ? ' aria-describedby="' + id + '-h"' : '';
    if (f.type === 'date') return '<input type="date" id="' + id + '" value="' + esc(value) + '"' + h + '>';
    const pre = f.type === 'money' ? '<span class="calc-pre" aria-hidden="true">₹</span>' : '';
    const suf = f.suffix ? '<span class="calc-suf" aria-hidden="true">' + esc(f.suffix) + '</span>' : '';
    const style = f.suffix ? ' style="--suf:' + (f.suffix.length + 3) + 'ch"' : '';
    return '<div class="calc-affix' + (pre ? ' has-pre' : '') + (suf ? ' has-suf' : '') + '"' + style + '>' + pre +
      '<input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" id="' + id + '" value="' + esc(value) + '"' + h + '>' + suf + '</div>';
  }
  function fieldHTML(slug, f) {
    if (f.divider) return '<p class="calc-divider">' + esc(f.divider) + '</p>';
    const id = 'c-' + slug + '-' + f.id;
    const hintEl = f.hint ? '<span class="hint" id="' + id + '-h">' + esc(f.hint) + '</span>' : '';
    const cls = 'field calc-field' + (f.half ? ' half' : '');
    const err = NUMERIC[f.type] ? '<span class="err">Enter a number, such as 1,50,000.</span>' : '';
    if (f.type === 'select') {
      return '<div class="' + cls + '" data-f="' + f.id + '"><label for="' + id + '">' + esc(f.label) + '</label><select id="' + id + '">' +
        f.options.map((o) => '<option value="' + esc(o[0]) + '"' + (o[0] === f.value ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>' + hintEl + '</div>';
    }
    if (f.type === 'radio') {
      return '<div class="' + cls + '" data-f="' + f.id + '"><fieldset><legend>' + esc(f.label) + '</legend><div class="radios">' +
        f.options.map((o) => '<label><input type="radio" name="' + id + '" value="' + esc(o[0]) + '"' + (o[0] === f.value ? ' checked' : '') + '> ' + esc(o[1]) + '</label>').join('') +
        '</div></fieldset>' + hintEl + '</div>';
    }
    if (f.type === 'rows') {
      return '<fieldset class="calc-field calc-rows" data-f="' + f.id + '"><legend>' + esc(f.label) + '</legend><ol class="calc-rowlist" role="list"></ol>' +
        '<button type="button" class="calc-add">Add a payment</button></fieldset>';
    }
    return '<div class="' + cls + '" data-f="' + f.id + '"><label for="' + id + '">' + esc(f.label) + '</label>' + inputHTML(slug, f, 'c-' + slug + '-', f.value) + hintEl + err + '</div>';
  }

  let rowSeq = 0;
  function rowHTML(slug, spec, val, idx) {
    const k = 'c-' + slug + '-r' + ++rowSeq + '-';
    return '<li class="calc-row">' + spec.fields.map((f) => '<div class="field" data-rf="' + f.id + '"><label for="' + k + f.id + '">' + esc(f.label) + ' <span class="calc-rowno">' + (idx + 1) + '</span></label>' +
      inputHTML(slug, f, k, val[f.id] || '') + (NUMERIC[f.type] ? '<span class="err">Enter a number.</span>' : '') + '</div>').join('') +
      '<button type="button" class="calc-rm" aria-label="Remove payment ' + (idx + 1) + '">Remove</button></li>';
  }

  function renderTable(cls, head, rows, foot, caption) {
    let h = '<table class="' + cls + '"><caption class="sr-only">' + esc(caption) + '</caption>';
    if (head) h += '<thead><tr>' + head.map((c, i) => '<th scope="col">' + (c ? esc(c) : i === 0 ? '<span class="sr-only">Item</span>' : '') + '</th>').join('') + '</tr></thead>';
    h += '<tbody>' + rows.map((r) => {
      if (r.head) return '<tr class="is-head"><th scope="rowgroup" colspan="' + (head ? head.length : 2) + '">' + esc(r[0]) + '</th></tr>';
      const c = r.total ? ' class="is-total"' : r.sub ? ' class="is-sub"' : '';
      return '<tr' + c + '><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1).map((x) => '<td>' + esc(x) + '</td>').join('') + '</tr>';
    }).join('') + '</tbody>';
    if (foot) h += '<tfoot><tr><th scope="row">' + esc(foot[0]) + '</th>' + foot.slice(1).map((x) => '<td>' + esc(x) + '</td>').join('') + '</tr></tfoot>';
    return h + '</table>';
  }
  const answerHTML = (s) => esc(s).replace('₹', '<span class="cur">₹</span>');

  function mount(app) {
    const slug = app.getAttribute('data-calc'), calc = CALCS[slug];
    if (!calc) return;
    app.innerHTML =
      '<div class="calc">' +
      '<form class="calc-in slip" novalidate aria-label="Your figures"><div class="slip-body">' +
      '<div class="slip-head"><span>Your figures</span><span>Updates as you type</span></div>' +
      '<div class="calc-fields">' + calc.inputs.map((f) => fieldHTML(slug, f)).join('') + '</div>' +
      '<div class="calc-actions"><button type="reset" class="btn">Reset</button><span class="calc-tip">Commas are fine: 10,00,000</span></div>' +
      '</div></form>' +
      '<section class="calc-out" aria-label="Result">' +
      '<div class="calc-top"><span class="label">The answer</span></div>' +
      '<div class="calc-summary" aria-live="polite" aria-atomic="true"></div>' +
      '<div class="calc-detail"></div>' +
      '</section></div>';
    const form = app.querySelector('form'), summary = app.querySelector('.calc-summary'), detail = app.querySelector('.calc-detail');

    // repeatable rows
    const rowSpecs = calc.inputs.filter((f) => f.type === 'rows');
    function fillRows(spec, vals) {
      const list = app.querySelector('[data-f="' + spec.id + '"] .calc-rowlist');
      list.innerHTML = vals.map((val, i) => rowHTML(slug, spec, val, i)).join('');
    }
    function renumber(list) {
      list.querySelectorAll('.calc-row').forEach((li, i) => {
        li.querySelectorAll('.calc-rowno').forEach((s) => (s.textContent = i + 1));
        li.querySelector('.calc-rm').setAttribute('aria-label', 'Remove payment ' + (i + 1));
      });
    }
    rowSpecs.forEach((spec) => {
      fillRows(spec, spec.value);
      const box = app.querySelector('[data-f="' + spec.id + '"]'), list = box.querySelector('.calc-rowlist');
      box.querySelector('.calc-add').addEventListener('click', () => {
        list.insertAdjacentHTML('beforeend', rowHTML(slug, spec, {}, list.children.length));
        list.lastElementChild.querySelector('input').focus();
        update();
      });
      list.addEventListener('click', (e) => {
        const b = e.target.closest('.calc-rm');
        if (!b) return;
        const li = b.closest('.calc-row');
        if (list.children.length > 1) { li.remove(); } else { li.querySelectorAll('input').forEach((i) => (i.value = '')); }
        renumber(list);
        box.querySelector('.calc-add').focus();
        update();
      });
    });

    function readField(wrap, f) {
      if (f.type === 'radio') { const c = wrap.querySelector('input:checked'); return c ? c.value : f.value; }
      if (f.type === 'select') return wrap.querySelector('select').value;
      const inp = wrap.querySelector('input'), raw = inp.value.trim();
      if (f.type === 'date') return parseDate(raw) ? raw : '';
      const n = parseNum(raw), bad = raw !== '' && (!ok(n) || n < 0);
      wrap.classList.toggle('invalid', bad);
      inp.setAttribute('aria-invalid', bad ? 'true' : 'false');
      return bad ? NaN : n;
    }
    function collect() {
      const v = {};
      calc.inputs.forEach((f) => {
        if (f.divider) return;
        const wrap = app.querySelector('[data-f="' + f.id + '"]');
        if (f.type === 'rows') {
          v[f.id] = [...wrap.querySelectorAll('.calc-row')].map((li) => {
            const o = {};
            f.fields.forEach((sf) => {
              const val = readField(li.querySelector('[data-rf="' + sf.id + '"]'), sf);
              o[sf.id] = sf.type === 'date' ? parseDate(val) : val;
            });
            return o;
          });
        } else v[f.id] = readField(wrap, f);
      });
      return v;
    }
    function applyShowIf(v) {
      calc.inputs.forEach((f) => {
        if (!f.showIf) return;
        app.querySelector('[data-f="' + f.id + '"]').hidden = !f.showIf(v);
      });
    }

    function update() {
      const v = collect();
      applyShowIf(v);
      let res;
      try { res = calc.compute(v); } catch (e) { res = hint('Those figures could not be worked out; please check them.'); }
      const openState = [...detail.querySelectorAll('details')].map((d) => d.open);
      if (res.hint) {
        summary.innerHTML = '<p class="calc-answer is-empty"><span aria-hidden="true">—</span></p><p class="calc-label calc-hint">' + esc(res.hint) + '</p>';
        detail.innerHTML = '';
        return;
      }
      summary.innerHTML = '<p class="calc-answer">' + answerHTML(res.answer) + '</p><p class="calc-label">' + esc(res.label || '') + '</p>' +
        (res.frank ? '<p class="calc-frank"><span class="frank">' + esc(res.frank) + '</span></p>' : '');
      let h = '<h3 class="calc-sub">Working</h3>' + renderTable('calc-work' + (res.head && res.head.length > 2 ? ' is-wide' : ''), res.head, res.rows || [], null, 'Working');
      if (res.basis) h += '<div class="calc-basis"><span class="label">Basis</span><p>' + esc(res.basis) + '</p></div>';
      if (res.notes && res.notes.length) h += '<ul class="calc-notes">' + res.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>';
      (res.schedules || []).forEach((s, i) => {
        h += '<details class="calc-sched"' + (openState[i] ? ' open' : '') + '><summary><span>' + esc(s.title) + '</span><span class="calc-count">' + s.rows.length + ' rows</span></summary>' +
          '<div class="calc-scroll" tabindex="0" role="region" aria-label="' + esc(s.title) + '">' + renderTable('calc-table', s.head, s.rows, s.foot, s.title) + '</div></details>';
      });
      detail.innerHTML = h;
    }

    form.addEventListener('input', update);
    form.addEventListener('change', (e) => {
      // tidy a valid amount into Indian grouping when the field is left
      const inp = e.target;
      if (!inp.matches || !inp.matches('input[inputmode=decimal]')) return;
      const wrap = inp.closest('[data-f],[data-rf]');
      if (!wrap || !wrap.querySelector('.calc-pre')) return;
      const n = parseNum(inp.value);
      if (ok(n) && n >= 0) inp.value = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n);
      update();
    });
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('reset', () => {
      setTimeout(() => {
        rowSpecs.forEach((spec) => fillRows(spec, spec.value));
        form.querySelectorAll('.invalid').forEach((w) => w.classList.remove('invalid'));
        update();
      });
    });
    update();
  }

  function init() { document.querySelectorAll('.calc-app[data-calc]').forEach(mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
