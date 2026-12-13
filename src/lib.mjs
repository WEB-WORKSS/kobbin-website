// Shared layout, icons and product visuals for the Kobobin site build.
import { session, split, fleet, runPlan, sponsorCounts, itemById, brandById, ITEMS, BINS, RATES, GRAMS, METHODS, MONTHS, DAILY_LIMIT, FULL_AT, DEMO_MACHINE, MACHINES, naira, kg, fmtMonth } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  camera: '<path d="M3 8a2 2 0 0 1 2-2h2.5l1.5-2h6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
  sort: '<path d="M4 4h16v5H4zM4 15h4v5H4zM10 15h4v5h-4zM16 15h4v5h-4z"/><path d="M12 9v3M6 15v-3h12v3"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2A3 3 0 0 0 12 8c-1.7 0-3 .9-3 2s1.3 1.6 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-2.8-1.2M12 6v2M12 16v2"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h4l4 4v2h-8z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  recycle: '<path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L5 13M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2M14 16l-3 3 3 3M8.5 5.2l1-1.7a1.8 1.8 0 0 1 3.1 0l4 6.9M13.7 9.6l3.2.6.8-3.2M3.9 10.6 6 9.2l1.4 2.2"/>',
  bottle: '<path d="M10 2h4v3l1.5 2.5A3 3 0 0 1 16 9v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9a3 3 0 0 1 .5-1.5L10 5z"/><path d="M8 12h8M8 17h8"/>',
  can: '<path d="M7 5c0-1 2.2-2 5-2s5 1 5 2v14c0 1-2.2 2-5 2s-5-1-5-2z"/><path d="M7 5c0 1 2.2 2 5 2s5-1 5-2M7 9h10"/>',
  stone: '<path d="M4 15c0-4 3-8 8-8 4 0 8 2.5 8 6.5S17 20 12 20c-5 0-8-1.5-8-5z"/><path d="M9 12l2 1"/>',
  glass: '<path d="M10 2h4v4c2 1 3 3 3 5v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9c0-2 1-4 3-5z"/><path d="M7 14h10"/>',
  sachet: '<path d="M5 4h14v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M5 7h14M9 12c1-1.2 2-2.5 3-4 1 1.5 2 2.8 3 4a3 3 0 0 1-6 0z"/>',
  food: '<path d="M3 11h18l-2 8a2 2 0 0 1-2 1.5H7A2 2 0 0 1 5 19z"/><path d="M8 11c0-3 2-5 4-5s4 2 4 5"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  factory: '<path d="M2 21V10l6 4V10l6 4V6l8 4v11z"/><path d="M6 17h2M11 17h2M16 17h2"/>',
  megaphone: '<path d="M3 11v3a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6M7 15l1.5 5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  wifioff: '<path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.5a10 10 0 0 1 5.2-2.7M16.8 11.1A10 10 0 0 1 19 12.5M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>',
  receipt: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  bank: '<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  hand: '<path d="M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v7a8 8 0 0 1-8 8h-1a7 7 0 0 1-5.6-2.8L2 15a2 2 0 0 1 3-2.6L7 14"/>',
  school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a bin with a kobo coin dropping in ---------------- */
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="9" fill="#0b1a4a"/><path d="M9.2 14h13.6l-1.5 10.4a2 2 0 0 1-2 1.7h-6.6a2 2 0 0 1-2-1.7z" fill="#fff"/><rect x="7.6" y="11.4" width="16.8" height="2.6" rx="1.3" fill="#fff"/><path d="M13 18.5v4.5M16 18.5v4.5M19 18.5v4.5" stroke="#1c47d6" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="6.4" r="3.3" fill="#b7e335"/></svg>`;
}
const wordmark = '<span class="wordmark">Kobo<b>bin</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;
export const STATUS = { ok: ['c-ok', 'Working'], fault: ['c-risk', 'Fault'], offline: ['c-warn', 'Offline, storing'] };
export const statusChip = (k) => `<span class="chip ${STATUS[k][0]}">${STATUS[k][1]}</span>`;
export const KIND_LABEL = { clear: 'Clear PET', colour: 'Coloured PET', can: 'Can' };

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Partner with us</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Drop your bottles. Earn your kobo. Smart recycling machines that recognise each bottle and can and pay for it, starting in ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#item-recognition">Item recognition</a></li><li><a href="/product/#sorting">Automatic sorting</a></li><li><a href="/product/#pay-per-item">Pay per item</a></li><li><a href="/product/#instant-payout">Instant payout</a></li><li><a href="/product/#machine-alerts">Fill-level &amp; fault alerts</a></li><li><a href="/product/#brand-dashboard">Brand dashboard</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#people">People who recycle</a></li><li><a href="/solutions/#hosts">Machine hosts &amp; buyers</a></li><li><a href="/solutions/#sponsors">Beverage &amp; water brands</a></li><li><a href="/solutions/#recyclers">Recycling companies</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development: no machines are installed yet and no payouts are being made. The demo runs on fictional machines, fictional brands and sample payout rates, and no money moves.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Drop your bottles. Earn your kobo.',
    description: 'Kobobin is building smart recycling machines for Nigeria that recognise each plastic bottle and can, sort it, and pay the person who dropped it, with fill-level alerts for collection and collection reports for sponsoring brands.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1a4a">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,600..900&family=Figtree:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Host or sponsor a pilot machine', text = 'We are looking for malls, estates, campuses and motor parks that can give a machine a secure, covered spot, and beverage and water brands that want to fund collection of their own bottles.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-kobo" href="/contact/">Partner with us ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
export const itemIcon = (it) => `<span class="item-ico${it.result === 'reject' ? ' rej' : ''}${it.tint ? ' t-' + it.tint : ''}" aria-hidden="true">${icon(it.icon)}</span>`;
const fillBar = (pct) => `<span class="fill${pct >= FULL_AT ? ' full' : ''}" aria-hidden="true"><i style="width:${Math.round(Math.min(1, pct) * 100)}%"></i></span>`;
const M0 = MACHINES.find((m) => m.id === DEMO_MACHINE);

const HERO_DROP = ['I1', 'I3', 'I4', 'I6', 'I2', 'I5'];
export function machineCard() {
  const s = session(HERO_DROP);
  const last = itemById('I5');
  return mock(`Machine ${M0.id} · ${esc(M0.place)}, ${M0.city}`, `Sample drop-off at a fictional machine: ${s.accepted.length} items accepted and paid ${naira(s.amount)}, ${s.rejected.length} returned.`,
    `<div class="screen"><span class="small">Last item</span><b>${KIND_LABEL[last.result]} accepted</b><span class="earn">+${naira(RATES[last.result])}</span></div>
    <ul class="drops">${s.items.map((it) => `<li>${itemIcon(it)}<span>${esc(it.name)}${it.result === 'reject' ? `<em>Returned: ${esc(it.reason)}</em>` : ''}</span><b class="num">${it.result === 'reject' ? '—' : '+' + naira(RATES[it.result])}</b></li>`).join('')}</ul>
    <div class="tot"><span>${s.accepted.length} accepted · ${s.rejected.length} returned</span><b class="num">${naira(s.amount)}</b></div>
    <div class="pay-to"><span class="small muted">Pay to</span><span class="opt on">${icon('wallet')}Wallet</span><span class="opt">${icon('bank')}Bank</span><span class="opt">${icon('phone')}Airtime</span><span class="opt">${icon('receipt')}Receipt</span></div>`);
}

export function recogVisual() {
  const show = ['I1', 'I3', 'I4', 'I6', 'I7', 'I9'].map(itemById);
  return mock('Item recognition', 'Sample recognition results: bottles and cans accepted by type; a full bottle, a stone and a sachet bag returned with a reason.',
    `<ul class="recog">${show.map((it) => `<li>${itemIcon(it)}<span><b>${esc(it.name)}</b>${it.result === 'reject' ? `<em class="rej">Returned · ${esc(it.reason)}</em>` : `<em>${KIND_LABEL[it.result]}${it.brand ? ' · ' + esc(brandById(it.brand).short) : ''}</em>`}</span></li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">${icon('camera')} In the demo each result is pre-set; no camera or AI runs.</p>`);
}

export function sortVisual() {
  const m = fleet().find((x) => x.id === 'KB-IBD-01');
  return mock(`Compartments · ${m.id}`, `Sample machine with three compartments: clear PET, coloured PET and cans, each with its fill level.`,
    `<div class="bins">${BINS.map((b) => `<div class="bin${m.pct[b.id] >= FULL_AT ? ' full' : ''}"><span class="lvl" style="height:${Math.round(m.pct[b.id] * 100)}%"></span><b>${b.label}</b><span class="num">${m.fill[b.id]}/${b.cap}</span></div>`).join('')}</div>
    <p class="small muted" style="margin:12px 0 0">Kept apart, each material sells as a clean grade instead of a mixed bale. Sachet bags get their own compartment in a later version.</p>`);
}

export function weightVisual() {
  const bag = ['I1', 'I1', 'I2', 'I3', 'I4', 'I6', 'I7'].map(itemById);
  const ok = bag.filter((i) => i.result !== 'reject');
  return mock('Paid by weight vs paid per item', 'Sample bag of seven items: paying by weight would also pay for a full bottle and a stone; paying per item pays only for the five empty bottles and cans.',
    `<ul class="recog">${bag.map((it) => `<li>${itemIcon(it)}<span><b>${esc(it.name)}</b>${it.result === 'reject' ? `<em class="rej">Weighs the most. Returned.</em>` : `<em>${KIND_LABEL[it.result]} · +${naira(RATES[it.result])}</em>`}</span></li>`).join('')}</ul>
    <dl class="kv" style="margin-top:12px"><dt>Paid by weight</dt><dd>Water and stone count too</dd><dt>Paid per item</dt><dd class="num">${ok.length} items · ${naira(ok.reduce((s, i) => s + RATES[i.result], 0))}</dd></dl>`);
}

export function payoutVisual() {
  const s = session(HERO_DROP);
  return mock('Instant payout', `Sample payout of ${naira(s.amount)} with four options: wallet, bank account, airtime or a printed receipt.`,
    `<ul class="methods">${METHODS.map((m, i) => `<li class="${i === 0 ? 'on' : ''}">${icon({ wallet: 'wallet', bank: 'bank', airtime: 'phone', receipt: 'receipt' }[m.id])}<span><b>${esc(m.label)}</b>${esc(m.note)}</span></li>`).join('')}</ul>
    <div class="receipt"><span>KOBOBIN · ${M0.id}</span><span>${s.accepted.length} items</span><b class="num">${naira(s.amount)}</b><span>Code KB-7Q4M-2261</span></div>
    <p class="small muted" style="margin:10px 0 0">Sample only: no payment partner is connected and no money moves.</p>`);
}

export function fleetVisual() {
  const f = fleet();
  return mock('Machines · fill and faults', 'Sample network of seven fictional machines showing the fullest compartment, faults and which need a visit.',
    `<table class="ledger"><thead><tr><th scope="col">Machine</th><th scope="col" style="width:34%">Fullest</th><th scope="col">Visit</th></tr></thead><tbody>${f.map((m) => { const top = Math.max(...Object.values(m.pct)); return `<tr><th scope="row"><span class="mono">${m.id}</span><span class="reg">${esc(m.place)}, ${m.city}</span></th><td>${fillBar(top)}<span class="reg num">${Math.round(top * 100)}%</span></td><td>${m.visit ? `<span class="chip ${m.visit === 'Collect' ? 'c-bin' : m.status === 'fault' ? 'c-risk' : 'c-warn'}">${m.visit}</span>` : '<span class="small muted">Not needed</span>'}</td></tr>`; }).join('')}</tbody></table>`);
}

export function planVisual() {
  const f = fleet(); const p = runPlan(f);
  const collect = p.stops.filter((m) => m.visit === 'Collect'); const tech = p.stops.filter((m) => m.visit !== 'Collect');
  return mock('Collection run', `Sample collection plan: ${collect.length} of ${f.length} machines need emptying, about ${kg(p.grams)} of material; ${tech.length} need a technician.`,
    `<ul class="checklist">${collect.map((m) => `<li><span><b>${icon('truck')} ${m.id} · ${esc(m.place)}, ${m.city}</b>${m.full.map((k) => KIND_LABEL[k]).join(' and ')} over ${Math.round(FULL_AT * 100)}% · about ${kg(m.grams)}</span></li>`).join('')}${tech.map((m) => `<li class="t"><span><b>${m.id} · ${m.visit}</b>${esc(m.fault)}</span></li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">${p.skipped.length} machines skipped: not full and working.</p>`);
}

export function sponsorVisual(bid = 'B1') {
  const b = brandById(bid); const rows = sponsorCounts(bid).sort((x, y) => y.total - x.total).slice(0, 5);
  const max = Math.max(...rows.map((r) => r.total));
  return mock(`Brand dashboard · ${esc(b.name)}`, `Sample brand dashboard for a fictional water brand: its bottles collected per machine over three months.`,
    `<table class="ledger"><thead><tr><th scope="col">Machine</th>${MONTHS.map((m) => `<th scope="col" class="num">${fmtMonth(m).slice(0, 3)}</th>`).join('')}<th scope="col" style="width:24%"><span class="sr-only">Share</span></th></tr></thead><tbody>${rows.map((r) => `<tr><th scope="row"><span class="mono">${r.machine.id}</span><span class="reg">${r.machine.city}</span></th>${r.months.map((v) => `<td class="num">${v.toLocaleString('en-NG')}</td>`).join('')}<td><span class="fill share" aria-hidden="true"><i style="width:${Math.round((r.total / max) * 100)}%"></i></span></td></tr>`).join('')}</tbody></table>
    <p class="small muted" style="margin:10px 0 0">Top 5 of ${MACHINES.length} machines, ${fmtMonth(MONTHS[0])} to ${fmtMonth(MONTHS[MONTHS.length - 1])}. Brands are fictional.</p>`);
}

export { DAILY_LIMIT, RATES, GRAMS, naira, ITEMS, MACHINES };
