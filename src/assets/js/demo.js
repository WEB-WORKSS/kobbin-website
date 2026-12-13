// Kobobin in-browser demo. SAMPLE DATA ONLY. No camera, no AI, no payments, no network calls.
import { session, split, fleet, runPlan, sponsorCounts, itemById, brandById, ITEMS, BINS, BRANDS, RATES, METHODS, MONTHS, DAILY_LIMIT, FULL_AT, DEMO_MACHINE, AS_AT, naira, kg, fmtDate, fmtMonth } from './model.js';

const KEY = 'kobobin-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const KIND = { clear: 'Clear PET', colour: 'Coloured PET', can: 'Can' };
const STATUS = { ok: ['c-ok', 'Working'], fault: ['c-risk', 'Fault'], offline: ['c-warn', 'Offline, storing'] };
const chip = ([cls, t]) => `<span class="chip ${cls}">${t}</span>`;

// Small inline icons (same drawings as the site build).
const P = {
  bottle: '<path d="M10 2h4v3l1.5 2.5A3 3 0 0 1 16 9v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9a3 3 0 0 1 .5-1.5L10 5z"/><path d="M8 12h8M8 17h8"/>',
  can: '<path d="M7 5c0-1 2.2-2 5-2s5 1 5 2v14c0 1-2.2 2-5 2s-5-1-5-2z"/><path d="M7 5c0 1 2.2 2 5 2s5-1 5-2M7 9h10"/>',
  stone: '<path d="M4 15c0-4 3-8 8-8 4 0 8 2.5 8 6.5S17 20 12 20c-5 0-8-1.5-8-5z"/><path d="M9 12l2 1"/>',
  glass: '<path d="M10 2h4v4c2 1 3 3 3 5v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9c0-2 1-4 3-5z"/><path d="M7 14h10"/>',
  sachet: '<path d="M5 4h14v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M5 7h14M9 12c1-1.2 2-2.5 3-4 1 1.5 2 2.8 3 4a3 3 0 0 1-6 0z"/>',
  food: '<path d="M3 11h18l-2 8a2 2 0 0 1-2 1.5H7A2 2 0 0 1 5 19z"/><path d="M8 11c0-3 2-5 4-5s4 2 4 5"/>',
  wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/>',
  bank: '<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  airtime: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  receipt: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h4l4 4v2h-8z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  bag: '<path d="M6 8h12l-1 13H7zM9 8V6a3 3 0 0 1 6 0v2"/>'
};
const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;
const itemIco = (it) => `<span class="item-ico${it.result === 'reject' ? ' rej' : ''}${it.tint ? ' t-' + it.tint : ''}" aria-hidden="true">${ic(it.icon)}</span>`;
const fillBar = (pct, label) => `<span class="fill${pct >= FULL_AT ? ' full' : ''}" role="img" aria-label="${esc(label)}"><i style="width:${Math.round(Math.min(1, pct) * 100)}%"></i></span>`;

function fresh() { return { session: [], last: null, payouts: [], paidToday: 0, extra: {}, collected: {}, fixed: [], brandExtra: {}, unbranded: 0, brand: 'B1', flash: '', flashBad: false }; }
let S;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };
const route = () => { const [view] = location.hash.replace(/^#\/?/, '').split('/'); return { view: ['machine', 'machines', 'sponsor'].includes(view) ? view : 'machine' }; };
const say = (t, bad = false) => { S.flash = t; S.flashBad = bad; };

function flash() {
  if (!S.flash) return '';
  const f = `<div class="flash${S.flashBad ? ' bad' : ''}" role="status">${esc(S.flash)}</div>`;
  S.flash = ''; save();
  return f;
}

function tabs(view, F) {
  const need = F.filter((m) => m.visit).length;
  const T = [['machine', 'At the machine'], ['machines', `Machines &amp; collection<span class="count">${need}</span>`], ['sponsor', 'Brand dashboard']];
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo sections">${T.map(([k, l]) => `<a href="#/${k}"${view === k ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav><button type="button" class="btn btn-line btn-sm" data-act="reset">Reset demo</button></div>`;
}

/* ---------------- At the machine ---------------- */
function viewMachine(F) {
  const m = F.find((x) => x.id === DEMO_MACHINE);
  const s = session(S.session);
  const last = S.last ? itemById(S.last.id) : null;
  const screen = !last
    ? `<div class="screen idle"><span class="small">Machine ${esc(m.id)} · ${esc(m.place)}, ${esc(m.city)}</span><b>Drop a bottle or can to start</b><span class="earn">${naira(0)}</span></div>`
    : S.last.full
      ? `<div class="screen rej"><span class="small">Last item: ${esc(last.name)}</span><b>Returned: the ${esc(KIND[last.result])} compartment is full</b><span class="earn">—</span></div>`
      : last.result === 'reject'
        ? `<div class="screen rej"><span class="small">Last item: ${esc(last.name)}</span><b>Returned. ${esc(last.reason)}</b><span class="earn">—</span></div>`
        : `<div class="screen"><span class="small">Last item: ${esc(last.name)}${last.brand ? ' · ' + esc(brandById(last.brand).short) : ''}</span><b>${esc(KIND[last.result])} accepted</b><span class="earn">+${naira(RATES[last.result])}</span></div>`;
  const pending = split(s.amount, S.paidToday);
  return `${flash()}
  <div class="demo-grid">
    <div class="card">
      <h2 class="demo-h">Drop items</h2>
      <p class="small muted">Feed sample items into a fictional machine. Each item's recognition result is pre-set for the demo: no camera or AI runs.</p>
      <ul class="item-grid">${ITEMS.map((it) => `<li><button type="button" data-item="${it.id}">${itemIco(it)}<span>${esc(it.name)}</span></button></li>`).join('')}</ul>
      <div class="btn-row mt-1"><button type="button" class="btn btn-line btn-sm" data-act="bag">${ic('bag')} Tip out a bag of 20 water bottles</button></div>
      ${last && last.why && !S.last.full ? `<p class="why">${esc(last.why)}</p>` : ''}
      <h3 class="mt-2" style="font-size:1rem">Compartments in ${esc(m.id)}</h3>
      <div class="bins mini">${BINS.map((b) => `<div class="bin${m.pct[b.id] >= FULL_AT ? ' full' : ''}"><span class="lvl" style="height:${Math.round(m.pct[b.id] * 100)}%"></span><b>${b.label}</b><span class="num">${m.fill[b.id]}/${b.cap}</span></div>`).join('')}</div>
      ${m.visit === 'Collect' ? `<p class="small mt-1 mb-0"><b>Over ${Math.round(FULL_AT * 100)}% full:</b> this machine is now on the <a href="#/machines">collection run</a>.</p>` : ''}
    </div>
    <div class="card machine-panel">
      ${screen}
      <h3 class="mt-2" style="font-size:1rem">This drop-off</h3>
      ${s.items.length ? `<ul class="drops">${s.items.slice(-8).reverse().map((it) => `<li>${itemIco(it)}<span>${esc(it.name)}${it.result === 'reject' ? `<em>Returned</em>` : ''}</span><b class="num">${it.result === 'reject' ? '—' : '+' + naira(RATES[it.result])}</b></li>`).join('')}</ul>${s.items.length > 8 ? `<p class="small muted mb-0">Showing the last 8 of ${s.items.length} items.</p>` : ''}` : '<p class="small muted">Nothing dropped yet.</p>'}
      <div class="tot"><span>${s.accepted.length} accepted · ${s.rejected.length} returned</span><b class="num">${naira(s.amount)}</b></div>
      <h3 class="mt-2" style="font-size:1rem">Get paid</h3>
      <div class="method-grid">${METHODS.map((x) => `<button type="button" class="btn btn-line btn-sm" data-method="${x.id}"${s.amount ? '' : ' disabled'}>${ic(x.id)} ${esc(x.label)}</button>`).join('')}</div>
      <p class="small muted mt-1 mb-0">Sample daily limit ${naira(DAILY_LIMIT)} per person. Paid today: ${naira(S.paidToday)}.${pending.held ? ` <b>${naira(pending.held)} of this drop-off would be held for a check.</b>` : ''}</p>
    </div>
  </div>
  ${S.payouts.length ? `<div class="card"><h2 class="demo-h">Payouts in this demo</h2><div class="scroll"><table class="dtable"><caption class="sr-only">Sample payouts made in this demo</caption><thead><tr><th scope="col">Ref</th><th scope="col">Items</th><th scope="col">Paid to</th><th scope="col" class="num">Paid now</th><th scope="col" class="num">Held for a check</th></tr></thead><tbody>${S.payouts.slice().reverse().map((p) => `<tr><td class="mono">${esc(p.code)}</td><td>${p.items}</td><td>${esc(METHODS.find((x) => x.id === p.method).label)}</td><td class="num">${naira(p.now)}</td><td class="num">${p.held ? naira(p.held) : '–'}</td></tr>`).join('')}</tbody></table></div>${S.payouts[S.payouts.length - 1].method === 'receipt' ? receipt(S.payouts[S.payouts.length - 1]) : ''}<p class="small muted mb-0">Sample only: no payment partner is connected and no money moves. Receipt codes have no value.</p></div>` : ''}
  <p class="small muted">Sample payout rates: ${naira(RATES.clear)} per clear PET bottle, ${naira(RATES.colour)} per coloured PET bottle, ${naira(RATES.can)} per can. ${esc('Kobobin')}'s real rates are not set.</p>`;
}

const receipt = (p) => `<div class="receipt" style="max-width:280px;margin:14px 0"><span>KOBOBIN · ${esc(DEMO_MACHINE)}</span><span>${p.items} items · ${fmtDate(AS_AT)}</span><b class="num">${naira(p.now)}</b><span>Code ${esc(p.code)}</span><span>Sample receipt · no value</span></div>`;

/* ---------------- Machines & collection ---------------- */
function viewMachines(F) {
  const plan = runPlan(F);
  const collect = plan.stops.filter((m) => m.visit === 'Collect');
  const tech = plan.stops.filter((m) => m.visit !== 'Collect');
  const working = F.filter((m) => m.status === 'ok').length;
  return `${flash()}
  <div class="demo-head"><div><h2 class="demo-h">Machine network</h2><p class="small muted">Seven fictional machines, as at ${fmtDate(AS_AT)}. Items you drop in the demo land in ${esc(DEMO_MACHINE)}.</p></div></div>
  <div class="kpis">
    <div class="kpi"><span class="k">Working</span><b>${working} of ${F.length}</b><span>machines</span></div>
    <div class="kpi${collect.length ? ' warn' : ''}"><span class="k">To empty</span><b>${collect.length}</b><span>a compartment over ${Math.round(FULL_AT * 100)}%</span></div>
    <div class="kpi${tech.length ? ' alert' : ''}"><span class="k">Technician</span><b>${tech.length}</b><span>faults or offline</span></div>
    <div class="kpi"><span class="k">To collect</span><b>${kg(plan.grams)}</b><span>estimated, at sample weights</span></div>
  </div>
  <div class="card flush"><div class="card-h"><h3 class="mb-0">Fill levels and faults</h3></div><div class="scroll"><table class="dtable">
    <caption class="sr-only">Fill level of each compartment, status and needed visit for each sample machine</caption>
    <thead><tr><th scope="col">Machine</th>${BINS.map((b) => `<th scope="col">${b.label}</th>`).join('')}<th scope="col">Status</th><th scope="col">Visit</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
    <tbody>${F.map((m) => `<tr><th scope="row"><span class="mono">${esc(m.id)}</span><span class="reg">${esc(m.place)}, ${esc(m.city)} · synced ${m.status === 'offline' ? m.sync : (m.collected ? 'just now' : m.sync)}</span></th>${BINS.map((b) => `<td class="fill-cell">${fillBar(m.pct[b.id], `${b.label} ${Math.round(m.pct[b.id] * 100)}% full`)}<span class="reg num">${m.fill[b.id]}/${b.cap}</span></td>`).join('')}<td>${chip(STATUS[m.status])}${m.fault && m.status !== 'ok' ? `<span class="reg">${esc(m.fault)}</span>` : ''}</td><td>${m.visit ? chip([m.visit === 'Collect' ? 'c-bin' : m.status === 'fault' ? 'c-risk' : 'c-warn', m.visit]) : '<span class="small muted">Not needed</span>'}</td><td>${m.visit === 'Collect' ? `<button type="button" class="btn btn-line btn-sm" data-empty="${m.id}">Mark emptied</button>` : m.visit ? `<button type="button" class="btn btn-line btn-sm" data-fix="${m.id}">${m.status === 'offline' ? 'Mark back online' : 'Mark fixed'}</button>` : ''}</td></tr>`).join('')}</tbody>
  </table></div></div>
  <div class="demo-grid">
    <div class="card"><h3>${ic('truck')} Collection run</h3>
      ${collect.length ? `<ul class="checklist">${Object.entries(plan.byCity).map(([city, ms]) => ms.filter((m) => m.visit === 'Collect').map((m) => `<li><span><b>${esc(city)} · ${esc(m.id)} · ${esc(m.place)}</b>${m.full.map((k) => KIND[k]).join(' and ')} over ${Math.round(FULL_AT * 100)}% · about ${kg(m.grams)}</span></li>`).join('')).join('')}</ul>` : '<p class="muted mb-0">No machine needs emptying. Drop items into the demo machine, or tip out a bag, to fill it.</p>'}
      <p class="small muted mt-1 mb-0">${plan.skipped.length} of ${F.length} machines skipped: working and not full.</p>
    </div>
    <div class="card"><h3>Technician visits</h3>
      ${tech.length ? `<ul class="checklist">${tech.map((m) => `<li class="t"><span><b>${esc(m.id)} · ${esc(m.place)}, ${esc(m.city)}</b>${esc(m.fault)}</span></li>`).join('')}</ul>` : '<p class="muted mb-0">No faults reported.</p>'}
      <p class="small muted mt-1 mb-0">An offline machine keeps accepting items and storing credits, and syncs when the network is back.</p>
    </div>
  </div>`;
}

/* ---------------- Brand dashboard ---------------- */
function viewSponsor() {
  const b = brandById(S.brand) || BRANDS[0];
  const rows = sponsorCounts(b.id, S.brandExtra[b.id] || {});
  const monthTotals = MONTHS.map((_, k) => rows.reduce((s, r) => s + r.months[k], 0));
  const now = rows.reduce((s, r) => s + r.now, 0);
  const total = rows.reduce((s, r) => s + r.total, 0);
  const top = rows.slice().sort((x, y) => y.total - x.total)[0];
  const max = Math.max(...monthTotals, 1);
  return `${flash()}
  <div class="demo-head"><div><h2 class="demo-h">Brand dashboard</h2><p class="small muted">What a sponsoring brand would see. Brands and counts are fictional. Items whose label can't be read are counted as unbranded, never guessed.</p></div>
    <div class="filters" role="group" aria-label="Choose a brand">${BRANDS.map((x) => `<button type="button" data-brand="${x.id}" aria-pressed="${x.id === b.id}">${esc(x.short)}</button>`).join('')}</div></div>
  <div class="kpis">
    <div class="kpi"><span class="k">Collected</span><b>${total.toLocaleString('en-NG')}</b><span>${esc(b.short)} bottles and cans</span></div>
    <div class="kpi"><span class="k">${fmtMonth(MONTHS[MONTHS.length - 1])}</span><b>${monthTotals[monthTotals.length - 1].toLocaleString('en-NG')}</b><span>${monthTotals[1] ? `${Math.round((monthTotals[2] / monthTotals[1] - 1) * 100)}% on ${fmtMonth(MONTHS[1]).slice(0, 3)}` : ''}</span></div>
    <div class="kpi"><span class="k">Top machine</span><b class="mono-b">${esc(top.machine.id)}</b><span>${esc(top.machine.place)}, ${esc(top.machine.city)}</span></div>
    <div class="kpi${now ? ' good' : ''}"><span class="k">From your demo</span><b>${now}</b><span>${now ? 'items you dropped' : '<a href="#/machine">drop some at the machine</a>'}</span></div>
  </div>
  <div class="demo-grid">
    <div class="card flush"><div class="card-h"><h3 class="mb-0">${esc(b.name)} by machine</h3></div><div class="scroll"><table class="dtable">
      <caption class="sr-only">${esc(b.name)} items collected per sample machine per month</caption>
      <thead><tr><th scope="col">Machine</th>${MONTHS.map((m) => `<th scope="col" class="num">${fmtMonth(m)}</th>`).join('')}<th scope="col" class="num">Demo</th><th scope="col" class="num">Total</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><th scope="row"><span class="mono">${esc(r.machine.id)}</span><span class="reg">${esc(r.machine.place)}, ${esc(r.machine.city)}</span></th>${r.months.map((v) => `<td class="num">${v.toLocaleString('en-NG')}</td>`).join('')}<td class="num">${r.now || '–'}</td><td class="num"><b>${r.total.toLocaleString('en-NG')}</b></td></tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row">Total</th>${monthTotals.map((v) => `<td class="num">${v.toLocaleString('en-NG')}</td>`).join('')}<td class="num">${now || '–'}</td><td class="num">${total.toLocaleString('en-NG')}</td></tr></tfoot>
    </table></div></div>
    <div class="card"><h3>By month</h3>
      <div class="cols" role="img" aria-label="${esc(b.short)} items collected per month: ${MONTHS.map((m, k) => `${fmtMonth(m)} ${monthTotals[k]}`).join(', ')}">${MONTHS.map((m, k) => `<div class="col"><span class="v num">${monthTotals[k].toLocaleString('en-NG')}</span><span class="b" style="height:${Math.round((monthTotals[k] / max) * 100)}%"></span><span class="l">${fmtMonth(m).slice(0, 3)}</span></div>`).join('')}</div>
      <p class="small muted mt-1 mb-0">Unbranded items dropped in this demo: ${S.unbranded}. They count towards collection, not towards any brand.</p>
    </div>
  </div>`;
}

/* ---------------- Render & actions ---------------- */
function render() {
  const F = fleet(S);
  const { view } = route();
  const body = view === 'machines' ? viewMachines(F) : view === 'sponsor' ? viewSponsor() : viewMachine(F);
  app.innerHTML = `${tabs(view, F)}<div class="demo-body">${body}</div>`;
}

function drop(id) {
  const it = itemById(id); if (!it) return;
  if (it.result !== 'reject') {
    const m = fleet(S).find((x) => x.id === DEMO_MACHINE);
    const cap = BINS.find((b) => b.id === it.result).cap;
    if (m.fill[it.result] >= cap) { S.last = { id, full: true }; return; }
    const e = (S.extra[DEMO_MACHINE] = S.extra[DEMO_MACHINE] || {});
    e[it.result] = (e[it.result] || 0) + 1;
    if (it.brand) { const be = (S.brandExtra[it.brand] = S.brandExtra[it.brand] || {}); be[DEMO_MACHINE] = (be[DEMO_MACHINE] || 0) + 1; } else S.unbranded++;
  }
  S.session.push(id); S.last = { id };
}

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.item) { drop(t.dataset.item); }
  else if (t.dataset.act === 'bag') {
    let n = 0; for (let i = 0; i < 20; i++) { drop(i % 4 === 3 ? 'I2' : 'I1'); if (!S.last.full) n++; }
    say(n === 20 ? 'Tipped out 20 water bottles: all accepted.' : `Tipped out 20 water bottles: ${n} accepted, ${20 - n} returned because the compartment is full.`, n < 20);
  } else if (t.dataset.method) {
    const s = session(S.session); if (!s.amount) return;
    const p = split(s.amount, S.paidToday);
    const code = 'KB-' + (4096 + S.payouts.length * 7919 + s.amount).toString(36).toUpperCase() + '-' + String(1000 + ((S.payouts.length + 1) * 2261) % 9000);
    S.paidToday += p.now;
    S.payouts.push({ code, method: t.dataset.method, items: s.accepted.length, now: p.now, held: p.held });
    const where = { wallet: 'to the phone-number wallet', bank: 'to the bank account', airtime: 'as airtime', receipt: 'on a printed receipt' }[t.dataset.method];
    say(`${naira(p.now)} paid ${where} (sample: no money moves).${p.held ? ` ${naira(p.held)} is over the sample daily limit and held for a check.` : ''}`, false);
    S.session = []; S.last = null;
  } else if (t.dataset.empty) {
    S.collected[t.dataset.empty] = { ...(S.extra[t.dataset.empty] || {}) };
    say(`${t.dataset.empty} marked as emptied. It's off the collection run.`);
  } else if (t.dataset.fix) {
    if (!S.fixed.includes(t.dataset.fix)) S.fixed.push(t.dataset.fix);
    say(`${t.dataset.fix} is working again.`);
  } else if (t.dataset.brand) { S.brand = t.dataset.brand; }
  else if (t.dataset.act === 'reset') { S = fresh(); say('Demo data reset.'); }
  else return;
  save(); render();
  if (t.dataset.method || t.dataset.act === 'reset') app.scrollIntoView({ block: 'start' });
  else { const again = app.querySelector(t.dataset.item ? `[data-item="${t.dataset.item}"]` : t.dataset.brand ? `[data-brand="${t.dataset.brand}"]` : '.flash'); if (again) again.focus({ preventScroll: true }); }
});

window.addEventListener('hashchange', () => { render(); app.scrollIntoView({ block: 'start' }); });
render();
