// Kobobin demo model. Shared by the site build (for the product visuals) and the
// in-browser demo. EVERYTHING here is fictional sample data: the machines, their
// locations, the brands, the payout rates, the limits and the counts. No camera
// or AI runs in the demo: each sample item's recognition result is pre-set.

export const AS_AT = '2026-12-01';

// Sample payout rates in naira per accepted item. Kobobin's real rates are not set.
export const RATES = { clear: 5, colour: 3, can: 8 };
// Sample average weights in grams, used to estimate collection weight.
export const GRAMS = { clear: 21, colour: 24, can: 15 };
// Sample per-person daily payout limit (a fraud control). Real limits are not set.
export const DAILY_LIMIT = 300;
// A compartment at or above this share full is scheduled for collection.
export const FULL_AT = 0.8;

export const KINDS = { clear: 'Clear PET bottle', colour: 'Coloured PET bottle', can: 'Aluminium can' };
export const BINS = [
  { id: 'clear', label: 'Clear PET', cap: 300 },
  { id: 'colour', label: 'Coloured PET', cap: 200 },
  { id: 'can', label: 'Cans', cap: 250 }
];

export const BRANDS = [
  { id: 'B1', name: 'Lagoonfresh Table Water', short: 'Lagoonfresh' },
  { id: 'B2', name: 'Palmcrest Drinks', short: 'Palmcrest' },
  { id: 'B3', name: 'Sunridge Malt', short: 'Sunridge' }
];
export const brandById = (id) => BRANDS.find((b) => b.id === id);

// The sample items a visitor can feed into the demo machine.
export const ITEMS = [
  { id: 'I1', name: '50cl water bottle', icon: 'bottle', brand: 'B1', result: 'clear' },
  { id: 'I2', name: '1.5 litre water bottle', icon: 'bottle', brand: 'B1', result: 'clear' },
  { id: 'I3', name: 'Green soft-drink bottle', icon: 'bottle', brand: 'B2', result: 'colour', tint: 'green' },
  { id: 'I4', name: 'Malt drink can', icon: 'can', brand: 'B3', result: 'can' },
  { id: 'I5', name: 'Crushed can, label worn off', icon: 'can', brand: null, result: 'can' },
  { id: 'I6', name: 'Bottle still full of water', icon: 'bottle', brand: 'B1', result: 'reject', reason: 'Not empty. Pour it out and try again.', why: 'Paying by weight would reward this. Paying per item, the camera sees liquid and returns it.' },
  { id: 'I7', name: 'Stone', icon: 'stone', brand: null, result: 'reject', reason: 'Not a bottle or a can.', why: 'A common way to add weight. Recognition returns it.' },
  { id: 'I8', name: 'Glass bottle', icon: 'glass', brand: null, result: 'reject', reason: 'Glass isn’t accepted.' },
  { id: 'I9', name: 'Sachet-water bag', icon: 'sachet', brand: null, result: 'reject', reason: 'Sachet bags aren’t accepted yet. They are planned for a later version.' },
  { id: 'I10', name: 'Food pack with leftovers', icon: 'food', brand: null, result: 'reject', reason: 'Food waste isn’t accepted.' }
];
export const itemById = (id) => ITEMS.find((i) => i.id === id);

// Fictional machine network. Places are types of site, not real hosts.
export const MACHINES = [
  { id: 'KB-LAG-01', place: 'Shopping mall entrance', city: 'Lagos', fill: { clear: 180, colour: 70, can: 90 }, status: 'ok', sync: '09:40' },
  { id: 'KB-LAG-02', place: 'Motor park', city: 'Lagos', fill: { clear: 276, colour: 150, can: 120 }, status: 'ok', sync: '09:38' },
  { id: 'KB-LAG-03', place: 'Housing estate gate', city: 'Lagos', fill: { clear: 60, colour: 30, can: 40 }, status: 'fault', fault: 'Camera needs cleaning: it is returning good bottles.', sync: '09:41' },
  { id: 'KB-IBD-01', place: 'University campus', city: 'Ibadan', fill: { clear: 196, colour: 182, can: 60 }, status: 'ok', sync: '09:36' },
  { id: 'KB-IBD-02', place: 'Market', city: 'Ibadan', fill: { clear: 110, colour: 40, can: 30 }, status: 'offline', fault: 'Offline since 06:10. Still accepting items and storing credits; it will sync when the network is back.', sync: '06:10' },
  { id: 'KB-PHC-01', place: 'Office complex', city: 'Port Harcourt', fill: { clear: 150, colour: 60, can: 172 }, status: 'ok', sync: '09:39' },
  { id: 'KB-PHC-02', place: 'University campus', city: 'Port Harcourt', fill: { clear: 252, colour: 96, can: 88 }, status: 'ok', sync: '09:37' }
];
export const DEMO_MACHINE = 'KB-LAG-01';

export const naira = (n) => '₦' + Math.round(n).toLocaleString('en-NG');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]} ${y}`; };
export const fmtMonth = (ym) => { const [y, m] = ym.split('-').map(Number); return `${MON[m - 1]} ${y}`; };
export const kg = (g) => (g / 1000).toLocaleString('en-NG', { maximumFractionDigits: 1 }) + ' kg';

// ---------- A drop-off session ----------
export function session(itemIds) {
  const items = itemIds.map(itemById).filter(Boolean);
  const accepted = items.filter((i) => i.result !== 'reject');
  const rejected = items.filter((i) => i.result === 'reject');
  const byKind = { clear: 0, colour: 0, can: 0 };
  accepted.forEach((i) => { byKind[i.result]++; });
  const amount = accepted.reduce((s, i) => s + RATES[i.result], 0);
  return { items, accepted, rejected, byKind, amount };
}

// Split a payout against the daily limit: what is paid now, and what is held for a check.
export function split(amount, paidToday = 0) {
  const room = Math.max(0, DAILY_LIMIT - paidToday);
  const now = Math.min(amount, room);
  return { now, held: amount - now };
}

export const METHODS = [
  { id: 'wallet', label: 'Phone-number wallet', note: 'Credited to a wallet linked to a phone number.' },
  { id: 'bank', label: 'Bank account', note: 'Sent to a bank account saved in the app.' },
  { id: 'airtime', label: 'Airtime', note: 'Topped up on the phone number given.' },
  { id: 'receipt', label: 'Printed receipt', note: 'For people without a smartphone: a receipt with a code to claim the money later.' }
];

// ---------- Machines and collection ----------
// st.extra:     { [machineId]: { clear, colour, can } } items added in the demo so far
// st.collected: { [machineId]: { clear, colour, can } } st.extra at the moment it was emptied
// st.fixed:     [machineId] faults marked as fixed
export function fleet(st = {}) {
  const extra = st.extra || {}; const collected = st.collected || {}; const fixed = new Set(st.fixed || []);
  return MACHINES.map((m) => {
    const add = extra[m.id] || {}; const snap = collected[m.id];
    const fill = {}; const pct = {};
    BINS.forEach((b) => {
      const added = add[b.id] || 0;
      fill[b.id] = Math.min(b.cap, snap ? added - (snap[b.id] || 0) : m.fill[b.id] + added);
      pct[b.id] = fill[b.id] / b.cap;
    });
    const status = fixed.has(m.id) ? 'ok' : m.status;
    const full = BINS.filter((b) => pct[b.id] >= FULL_AT).map((b) => b.id);
    const grams = BINS.reduce((s, b) => s + fill[b.id] * GRAMS[b.id], 0);
    const items = BINS.reduce((s, b) => s + fill[b.id], 0);
    let visit = null;
    if (status === 'fault') visit = 'Technician';
    else if (full.length) visit = 'Collect';
    else if (status === 'offline') visit = 'Check connection';
    return { ...m, status, fill, pct, full, grams, items, visit, collected: !!snap };
  });
}

export function runPlan(machines) {
  const stops = machines.filter((m) => m.visit);
  const byCity = {};
  stops.forEach((m) => { (byCity[m.city] = byCity[m.city] || []).push(m); });
  const collect = stops.filter((m) => m.visit === 'Collect');
  return {
    stops, byCity,
    skipped: machines.filter((m) => !m.visit),
    grams: collect.reduce((s, m) => s + m.grams, 0)
  };
}

// ---------- Sponsor dashboard ----------
export const MONTHS = ['2026-09', '2026-10', '2026-11'];
const BASE = { B1: 410, B2: 230, B3: 150 };
const SITE = { 'KB-LAG-01': 1.0, 'KB-LAG-02': 1.35, 'KB-LAG-03': 0.55, 'KB-IBD-01': 1.2, 'KB-IBD-02': 0.7, 'KB-PHC-01': 0.85, 'KB-PHC-02': 1.1 };
const GROW = [0.78, 0.9, 1.0];
// Deterministic sample counts: brand bottles/cans collected per machine per month.
export function sponsorCounts(brandId, extraByBrand = {}) {
  return MACHINES.map((m, mi) => {
    const months = MONTHS.map((_, k) => Math.round(BASE[brandId] * SITE[m.id] * GROW[k] * (1 + ((mi * 7 + k * 3) % 5) / 40)));
    const now = (extraByBrand[m.id] || 0);
    return { machine: m, months, now, total: months.reduce((a, b) => a + b, 0) + now };
  });
}
