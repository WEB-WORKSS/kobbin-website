import { icon, esc, ctaBand, machineCard, fleetVisual, sponsorVisual, sortVisual } from '../lib.mjs';
import { GROWTH, STATS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const nm = STATS[1];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: people who recycle, hosts, brands and recyclers',
  crumb: 'Who it\'s for',
  description: `${c.name} is for people who drop bottles and cans, the malls, estates, campuses, motor parks and agencies that host or buy machines, the beverage and water brands that sponsor them, and the recyclers that buy the sorted material.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>One machine, <em>four kinds of partner.</em></h1>
    <p class="lede">A ${esc(c.name)} machine only works if people use it, a site hosts it, someone helps pay for it, and a recycler buys what it collects. Jump to: <a class="text-link" href="#people">people who recycle</a>, <a class="text-link" href="#hosts">hosts and buyers</a>, <a class="text-link" href="#sponsors">brands</a>, <a class="text-link" href="#recyclers">recyclers</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'people', 'users', 'People who recycle',
      'Students, market traders, commuters, estate residents, and the informal waste pickers who already collect bottles and cans for a living.',
      `Selling bottles means finding a buyer, waiting for cash and being paid by weight, often with disputes. Some scavengers are paid as little as ₦250 per kilogram for PET (<a class="text-link" href="${nm.url}" rel="noopener" target="_blank">${esc(nm.source)}</a>).`,
      'Drop empty bottles and cans into a machine, see each one accepted, and choose a wallet, bank account, airtime or a printed receipt.',
      'Paid fairly for every item, on the spot. Waste pickers get a reliable place to sell, any time the site is open.',
      machineCard(), `<a class="arrow-link" href="/demo/">Try the machine in the demo</a>`)}
    ${seg(c, 'hosts', 'building', 'Machine hosts &amp; buyers',
      'Malls, housing estates, universities and schools, motor parks, markets, and state environmental agencies.',
      'Bottles and cans pile up in bins, drains and walkways. Sites want to be cleaner and to show they act on waste, without running a recycling operation themselves.',
      'Give a machine a secure, covered spot with power, or buy or lease machines with a monthly software and maintenance fee. See fill levels and faults for your machines.',
      'A visible recycling point that people are paid to use, emptied before it overflows, with numbers to report.',
      fleetVisual(), `<a class="arrow-link" href="/contact/?plan=host">Offer a site</a> · <a class="arrow-link" href="/contact/?plan=buy">Buy or lease machines</a>`)}
    ${seg(c, 'sponsors', 'megaphone', 'Beverage &amp; water brands',
      'Beverage and water companies that fund recycling programmes for the bottles and cans they put on the market.',
      'Brands pay for collection drives but rarely get reliable numbers on how many of their own bottles came back, or where.',
      'Sponsor machines in chosen locations, appear on the machine screen, and see your own bottles and cans collected by machine and month.',
      'Evidence of collection for sustainability reporting, and a visible presence where your customers drink.',
      sponsorVisual('B2'), `<a class="arrow-link" href="/contact/?plan=sponsor">Sponsor machines</a> · <a class="arrow-link" href="/contact/?plan=advertise">Advertise on screens</a>`)}
    ${seg(c, 'recyclers', 'factory', 'PET &amp; aluminium recyclers',
      'Companies that buy PET and aluminium to wash, flake and process.',
      `Supply is fragmented, mixed and often bought by weight with water and dirt included. ${esc(GROWTH.text)} (<a class="text-link" href="${GROWTH.url}" rel="noopener" target="_blank">${esc(GROWTH.source)}</a>). That growth needs steady, clean feedstock.`,
      'Buy clear PET, coloured PET and cans already separated at the machine, collected on a regular run.',
      'Cleaner, single-grade material, with counts by item type to plan around.',
      sortVisual(), `<a class="arrow-link" href="/contact/?plan=recycler">Talk to us about supply</a>`)}
  </div>
</section>

${ctaBand()}
`
});
