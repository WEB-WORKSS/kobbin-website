import { icon, esc, badge, ctaBand, recogVisual, sortVisual, weightVisual, payoutVisual, fleetVisual, planVisual, sponsorVisual, DAILY_LIMIT } from '../lib.mjs';

const F = (id, n, title, stage, what, benefit, where, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 06</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('recycle')} <b>In the flow:</b> ${where}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: item recognition, sorting, payout and machine alerts',
  crumb: 'Product',
  description: `The ${c.name} product in detail: AI item recognition, automatic sorting, pay per item, instant payout, fill-level and fault alerts, and a brand dashboard for sponsors. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>A recycling machine <em>that pays per bottle.</em></h1>
    <p class="lede">${c.name} is a machine, an app and a dashboard. All six parts below are in development and no machine is installed yet. The visuals on this page come from the in-browser demo, on fictional machines, fictional brands and sample payout rates.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('item-recognition', 1, 'AI item recognition', 'dev',
      `<p>A camera inside the machine looks at each item as it goes in. A recognition model trained on labelled images identifies it: a clear PET bottle, a coloured PET bottle, an aluminium can, or something that shouldn't be paid for.</p><p>Anything else is handed back with a reason on the screen: stones, bottles that still hold water, glass, food waste. Where the label is readable, the brand is recorded too, for sponsor reports.</p>`,
      'the machine only pays for what recyclers will actually buy, and people see straight away why an item was returned.',
      'the moment an item goes in; every other part works on what recognition decides.',
      recogVisual())}
    ${F('sorting', 2, 'Automatic sorting', 'dev',
      `<p>Once an item is recognised, the machine drops it into its own compartment: clear PET, coloured PET or cans. Each compartment reports how full it is.</p><p>Sachet-water bags aren't accepted yet. A sachet compartment is planned for a later version, once the machine handles bottles and cans reliably.</p>`,
      'clean, single-grade material sells for more than mixed bales, which pays for collection.',
      'straight after recognition, inside the machine.',
      sortVisual())}
    ${F('pay-per-item', 3, 'Pay per item', 'dev',
      `<p>Every accepted item earns a set amount for its type. The machine doesn't weigh anything to decide what to pay, so water, sand and stones add nothing.</p><p>Payout rates aren't set yet. They will be fixed rules, published on the machine, and reviewed as recycler prices change.</p>`,
      'it closes the commonest way to cheat when bottles are bought by the kilogram, and honest collectors aren\'t discounted for other people\'s stones.',
      'each accepted item is added to the running total on screen.',
      weightVisual())}
    ${F('instant-payout', 4, 'Instant payout', 'dev',
      `<p>When someone finishes, the total goes where they choose: a wallet linked to their phone number, a bank account, or airtime. People without a smartphone can print a receipt with a code and claim the money later.</p><p>Payouts will run through a licensed payment partner, which we haven't chosen yet. Each person has a daily payout limit; in the demo it is ${'₦' + DAILY_LIMIT}, a sample figure. Anything over it is held for a check rather than paid automatically.</p>`,
      'being paid on the spot, without waiting for a buyer with cash, is what makes a machine worth walking to.',
      'at the end of each drop-off.',
      payoutVisual())}
    ${F('machine-alerts', 5, 'Fill-level &amp; fault alerts', 'dev',
      `<p>Every machine reports how full each compartment is, how many items it has taken, and whether anything is wrong: a dirty camera, a jam, a lost connection. A compartment that passes a set level is added to the next collection run.</p><p>Machines are designed to keep working offline: they keep accepting items and storing credits, and sync when the connection returns.</p>`,
      'collection trucks only go to machines that need emptying, and broken machines are fixed before people give up on them.',
      'all the time, in the background.',
      fleetVisual() + '<div style="height:14px"></div>' + planVisual())}
    ${F('brand-dashboard', 6, 'Brand dashboard', 'dev',
      `<p>Beverage and water companies that sponsor machines see how many of their own bottles and cans were collected, by machine, location and month.</p><p>Counts come from the brand recorded at recognition. Items whose label can't be read are counted as unbranded, not guessed.</p>`,
      'sponsors get evidence of collection they can use in their own reporting, which is what makes sponsorship worth paying for.',
      'updated as machines sync.',
      sponsorVisual('B1'))}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">AI item recognition</th><td>${badge('dev')}</td><td>Demo, with pre-set results for sample items; no camera or AI runs</td></tr>
          <tr><th scope="row">Automatic sorting</th><td>${badge('dev')}</td><td>Demo shows compartments filling as you drop items</td></tr>
          <tr><th scope="row">Pay per item</th><td>${badge('dev')}</td><td>Demo, at sample rates</td></tr>
          <tr><th scope="row">Instant payout</th><td>${badge('dev')}</td><td>Demo; no payment partner is connected and no money moves</td></tr>
          <tr><th scope="row">Fill-level &amp; fault alerts</th><td>${badge('dev')}</td><td>Demo, on seven fictional machines</td></tr>
          <tr><th scope="row">Brand dashboard</th><td>${badge('dev')}</td><td>Demo, on fictional brands</td></tr>
          <tr><th scope="row">Sachet-water bag compartment</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Screen advertising on machines</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
