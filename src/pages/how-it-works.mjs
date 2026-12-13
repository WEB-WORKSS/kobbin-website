import { icon, esc, ctaBand, machineCard, recogVisual, sortVisual, payoutVisual, planVisual, sponsorVisual } from '../lib.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from an empty bottle to a paid kobo',
  crumb: 'How it works',
  description: `How ${c.name} works, step by step: drop bottles and cans into the machine, the camera recognises each one, the machine sorts it, you're paid per item, full machines are emptied, and sorted material is sold to recyclers.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Six steps from an empty bottle <em>to a paid kobo.</em></h1>
    <p class="lede">This is the path an item takes through ${esc(c.name)}, from the moment someone drops it to the moment a recycler buys it. Everything shown is in development; the visuals come from the demo, on fictional machines and sample rates.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Drop', 'Walk up to a machine at a mall, estate, campus or motor park, and feed in empty bottles and cans one at a time.', ['No sign-up needed to drop items.', 'The screen shows each item as it\'s accepted, and the running total.', 'Bottles can go in with their caps on.'], machineCard())}
    ${step(2, 'Recognise', 'A camera inside the machine identifies each item as it goes in.', ['Clear PET bottles, coloured PET bottles and aluminium cans are accepted.', 'Full bottles, stones, glass and food waste are handed back, with the reason on screen.', 'The brand is recorded where the label can be read.'], recogVisual())}
    ${step(3, 'Sort', 'Each accepted item drops into its own compartment.', ['Clear PET, coloured PET and cans are kept apart.', 'Each compartment reports how full it is.', 'A compartment for sachet-water bags is planned for a later version.'], sortVisual())}
    ${step(4, 'Get paid', 'When you\'re done, choose where the money goes.', ['A phone-number wallet, a bank account or airtime.', 'Or a printed receipt with a code, for people without a smartphone.', 'A daily limit per person; anything above it is held for a check.'], payoutVisual())}
    ${step(5, 'Collect', 'Machines report fill levels and faults, and collection runs are planned from that.', ['Machines with a compartment over the set level are emptied.', 'Machines with a fault get a technician, not a truck.', 'Machines that are working and not full are skipped.'], planVisual())}
    ${step(6, 'Sell &amp; report', 'Sorted material is sold to recycling companies, and sponsors see what was collected.', ['Clear PET, coloured PET and cans are sold as separate grades.', 'Sponsoring brands see their own bottles and cans collected, by machine and month.', 'Item images are kept to retrain recognition and for audit.'], sponsorVisual('B1'))}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Built for real streets</span>
      <h2>Designed for power cuts, bad signal and people who try their luck.</h2>
      <p class="lede">A machine that holds money and electronics, in a busy public place, has to cope with more than a lab prototype.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Works offline.</b> Machines keep accepting items and storing credits when the network drops, and sync later.</span></li>
      <li>${icon('check')}<span><b>Solar or battery backup.</b> Planned for sites where grid power is unreliable.</span></li>
      <li>${icon('check')}<span><b>Secure, covered sites.</b> Hosts provide a spot that protects the machine from weather and theft.</span></li>
      <li>${icon('check')}<span><b>Limits and checks.</b> Per-item pay, a daily limit per person, and checks on unusual patterns before money moves.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${sortVisual()}</div>
    <div>
      <span class="label">Why partners matter</span>
      <h2>Bottles alone don't pay for the machine.</h2>
      <p class="lede">Our own estimate, not a sourced figure: a full machine of 700 to 900 bottles weighs only about 15 to 20 kg, worth a few thousand naira to a recycler. So sponsorship, screen advertising and machine sales or leases have to carry most of the revenue, and selling material covers part of the cost of collection.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">${esc(c.name)} is in development and hasn't installed a machine yet. The cost to build or import one isn't known yet and will decide where machines make sense. <a class="text-link" href="/pricing/">See the pricing model</a>.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you drop sample items into a machine, choose a payout, plan a collection run and open a brand dashboard.')}
`
});
