import { icon, esc, badge, yes, no, part, ctaBand, founderCards, machineCard, weightVisual, payoutVisual, planVisual, recogVisual, sortVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: drop your bottles, earn your kobo`,
  description: `${c.name} is building smart recycling machines for Nigeria that recognise each plastic bottle and can, sort it, and pay the person who dropped it to a wallet, bank account or airtime. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Drop your bottles. <em>Earn your kobo.</em></h1>
      <p class="lede">${c.name} is building smart recycling machines for busy public spots in Nigeria. A camera recognises each plastic bottle and can, the machine sorts it, and the person who dropped it is paid for every item to a wallet, a bank account or airtime.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Partner with us ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">No machines are installed yet. The figures in this card come from the demo: a fictional machine, fictional brands and sample payout rates.</p>
    </div>
    <div class="hero-cards">
      ${machineCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('users')}People who recycle</li>
      <li>${icon('building')}Malls, estates, campuses &amp; motor parks</li>
      <li>${icon('megaphone')}Beverage &amp; water brands</li>
      <li>${icon('factory')}PET &amp; aluminium recyclers</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Paid per item</b><p>Every accepted bottle and can earns a fixed amount. Water and stones earn nothing. ${badge('dev')}</p></div>
      <div class="hl"><b>Paid in seconds</b><p>To a phone-number wallet, a bank account or airtime, or on a printed receipt. ${badge('dev')}</p></div>
      <div class="hl"><b>Sorted at the drop</b><p>Clear PET, coloured PET and cans go into separate compartments. ${badge('dev')}</p></div>
      <div class="hl"><b>Emptied when full</b><p>Each machine reports its fill level and faults, so trucks only go where needed. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Plenty of bottles. <em>Too little of it recycled.</em></h2>
      <p class="lede">Empty bottles and cans have value, but most of that value never reaches the people who pick them up. Collectors are paid by weight, which invites cheating and disputes, and sorting happens late, by hand, if at all.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${s.figure}</b><p>${esc(s.text)}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Why it's hard today</h3><p class="muted">There are few places to drop a bottle and be paid for it on the spot. Paying by the kilogram means water, sand and stones get counted, so buyers discount every bag. Mixed bales of clear, coloured and dirty plastic sell for less than clean, sorted material.</p></div>
      <div><h3>What it costs</h3><p class="muted">Bottles end up in drains, markets and the lagoon instead of with recyclers. The people who collect them earn the least in the chain. And brands that want to show their bottles are being recovered have little reliable data to show.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From a bag weighed on a scale to a coin per bottle.</h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Bottles are sold by the kilogram, so water, sand and stones get counted too.</span></li>
        <li>${icon('x')}<span>Payment depends on a buyer being there, with cash.</span></li>
        <li>${icon('x')}<span>Clear, coloured and dirty plastic arrive mixed and sell for less.</span></li>
        <li>${icon('x')}<span>Collection runs visit every point, whether it's full or not.</span></li>
        <li>${icon('x')}<span>Brands can't see how many of their own bottles came back.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Each item is recognised and paid on its own; anything else is handed back.</span></li>
        <li>${icon('check')}<span>Money goes to a wallet, bank account or airtime in seconds, or onto a receipt.</span></li>
        <li>${icon('check')}<span>Items are sorted into clear PET, coloured PET and cans at the machine.</span></li>
        <li>${icon('check')}<span>Machines report when they're nearly full or broken; trucks only go there.</span></li>
        <li>${icon('check')}<span>Sponsors see their bottles collected by location and month.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>A machine, an app and a dashboard.</h2><p class="lede">All six parts are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#item-recognition"><div class="ico">${icon('camera')}</div><h3>Item recognition</h3><p class="muted">A camera identifies each bottle and can, and hands back anything else: stones, full bottles, food waste.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#sorting"><div class="ico c">${icon('sort')}</div><h3>Automatic sorting</h3><p class="muted">Clear PET, coloured PET and cans go to separate compartments, so the material sells as a clean grade.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#pay-per-item"><div class="ico">${icon('coin')}</div><h3>Pay per item</h3><p class="muted">A fixed amount for each accepted item, not by weight, which closes the commonest way to cheat.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#instant-payout"><div class="ico c">${icon('wallet')}</div><h3>Instant payout</h3><p class="muted">To a phone-number wallet, a bank account or airtime, with a printed receipt for people without a smartphone.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#machine-alerts"><div class="ico">${icon('bell')}</div><h3>Fill-level &amp; fault alerts</h3><p class="muted">Each machine reports when it's nearly full or broken, and collection runs are planned from that.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#brand-dashboard"><div class="ico c">${icon('chart')}</div><h3>Brand dashboard</h3><p class="muted">Sponsors see how many of their own bottles and cans were collected, by location and month.</p><span class="arrow-link">More</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>Five steps from an empty bottle <em>to a paid kobo.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Drop</h3><p>Feed empty bottles and cans into the machine, one at a time.</p></li>
      <li><h3>Recognise</h3><p>The camera identifies each item; anything else is handed back with a reason.</p></li>
      <li><h3>Sort</h3><p>Clear PET, coloured PET and cans drop into their own compartments.</p></li>
      <li><h3>Get paid</h3><p>The total goes to a wallet, a bank account or airtime, or onto a receipt.</p></li>
      <li><h3>Collect &amp; sell</h3><p>Full machines are emptied and the sorted material is sold to recyclers.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Pay per item</span>
      <h2>Paid for the bottle, <em>not for the water in it.</em></h2>
      <p class="lede">When bottles are bought by the kilogram, a full bottle or a stone in the bag adds weight and money. ${esc(c.name)} pays a set amount for each empty bottle and can it recognises, and hands everything else back. That's fairer to honest collectors and gives recyclers cleaner material.</p>
      <a class="arrow-link" href="/demo/">Drop items into the demo machine</a>
    </div>
    <div class="reveal">${weightVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${payoutVisual()}</div>
    <div>
      <span class="label">Instant payout</span>
      <h2>Paid in seconds, the way you choose.</h2>
      <p class="lede">The total for a drop-off goes to a phone-number wallet, a bank account or airtime. People without a smartphone can take a printed receipt with a code. Payouts will run through a licensed payment partner, with a daily limit per person to stop abuse.</p>
      <a class="arrow-link" href="/product/#instant-payout">How payout will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Who it's for</span>
      <h2>Good for the people who drop, host, sponsor and buy.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#people">People who recycle</a>: students, traders, commuters, estate residents and informal waste pickers.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#hosts">Machine hosts and buyers</a>: malls, estates, universities, motor parks and state environmental agencies.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#sponsors">Beverage and water brands</a> that fund recycling programmes.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#recyclers">PET and aluminium recycling companies</a> that want clean, sorted material.</span></li>
      </ul>
    </div>
    <div class="reveal">${planVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How bottles and cans are collected today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of collecting bottles and cans</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Collected by hand, paid by weight</th><th scope="col">Points-for-recyclables programmes</th><th scope="col">Public drop-off bins</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Pays the person who brings the item</th><td>${yes()}</td><td>${part('In points')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Pays per item, so water and stones don't count</th><td>${no('Paid by weight')}</td><td>${part('Often by weight')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Sorted where it's dropped</th><td>${part('Later, by hand')}</td><td>${part('Varies')}</td><td>${no()}</td><td class="col-us">${yes('Clear PET, coloured PET, cans')}</td></tr>
          <tr><th scope="row">Paid instantly to a wallet, bank or airtime</th><td>${part('Cash, if the buyer has it')}</td><td>${no('Points first')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Collection only when a point is full</th><td>${no()}</td><td>${part('Scheduled pick-ups')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Collection reports for each brand</th><td>${no()}</td><td>${part('Some programmes')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI recognises the item. <em>Rules decide the pay.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Identifies each item from the machine's camera: clear PET, coloured PET, can, or reject.</li><li>Spots items that shouldn't be paid for: full bottles, stones, glass, food waste.</li><li>Reads the brand where the label allows it, for sponsor reports.</li><li>Gets better as labelled item images are used to retrain it.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Set the amount paid: rates and limits are fixed rules.</li><li>Pay for an item it can't recognise: those are handed back.</li><li>Point at people: the camera is designed to look only into the intake chamber.</li><li>Pay out over the daily limit without a check.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${recogVisual()}<p class="mock-caption">Sample data. In the demo, results are pre-set: no camera or AI runs.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Security &amp; payments</span><h2>A machine that pays out has to be hard to cheat.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('shield')}</div><h3>Fraud checks</h3><p class="muted">Per-item pay, a daily limit per person, and checks on unusual patterns before money moves.</p></div>
      <div class="card reveal"><div class="ico c">${icon('eye')}</div><h3>The item, not the person</h3><p class="muted">The camera is designed to see only what's in the intake chamber. Item images are kept for retraining and audit.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Licensed payments</h3><p class="muted">Payouts are planned through a licensed payment partner. We haven't chosen one yet.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and payments</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${sortVisual()}</div>
    <div>
      <span class="label">Pricing</span>
      <h2>Free to recycle. <em>Paid for by partners.</em></h2>
      <p class="lede">People who drop bottles never pay. ${esc(c.name)} plans to earn from selling sorted material to recyclers, brand sponsorship, screen advertising, and selling or leasing machines with a monthly software and maintenance fee. Prices aren't set yet.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Product in development</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
