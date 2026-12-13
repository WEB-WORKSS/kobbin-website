import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, GROWTH } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian climate-tech startup building smart recycling machines that pay people for their plastic bottles and cans.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Every bottle is worth something. <em>Pay people for it.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian climate-tech company building smart recycling machines that recognise, sort and pay for every bottle and can, so more of it gets recycled and the people who bring it get a fair price.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Nigeria produces over 4.7 million tons of plastic waste a year, according to the World Bank (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">${esc(STATS[0].source)}</a>). In Lagos, recyclers have said only about 10% of the city's waste is recycled (<a class="text-link" href="${STATS[2].url}" rel="noopener" target="_blank">${esc(STATS[2].source)}</a>).</p>
      <p>The people who collect bottles earn the least for it. Some scavengers are paid as little as ₦250 per kilogram for PET, while large suppliers resell to recyclers at ₦500 to ₦600 (<a class="text-link" href="${STATS[1].url}" rel="noopener" target="_blank">${esc(STATS[1].source)}</a>). Paying by weight also invites cheating: water and stones weigh more than empty plastic.</p>
      <p>Meanwhile demand is growing. ${esc(GROWTH.text)} (<a class="text-link" href="${GROWTH.url}" rel="noopener" target="_blank">${esc(GROWTH.source)}</a>). Reverse vending machines have already been introduced in Abuja, where a government-backed scheme installed 25 of them (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">${esc(STATS[0].source)}</a>).</p>
      <p class="mb-0">${c.name}'s approach is a machine that recognises each item with AI and pays per item, to cut fraud; that is designed to take sachet-water bags in a later version; and that goes where bottles pile up: markets, campuses and motor parks in Lagos, Ibadan and Port Harcourt.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make it easy and worthwhile for anyone in Nigeria to turn an empty bottle or can into money, and to get it to a recycler.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Product in development</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what machine quotes, permits and pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>The machine design, item recognition, the payout flow, the architecture on AWS, and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Get quotes from local fabricators and importers, check permits, choose a payment partner, then pilot the first machines in Lagos with host sites and sponsoring brands.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Ibadan and Port Harcourt markets, campuses and motor parks; sachet-water bags; screen advertising; and machine sales and leases.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('coin')}</div><h3>Pay fairly, per item</h3><p>A set amount for every bottle and can, published on the machine. No weighing, no haggling.</p></div>
      <div class="card reveal"><div class="ico">${icon('info')}</div><h3>Explain every rejection</h3><p>If the machine hands something back, the screen says why. Trust is built at the machine.</p></div>
      <div class="card reveal"><div class="ico">${icon('chart')}</div><h3>Count honestly</h3><p>Sponsors and hosts get real counts. Unreadable brands are counted as unbranded, never guessed.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for host sites, sponsoring brands, recyclers, and hardware and payment partners in Nigeria.')}
`
});
