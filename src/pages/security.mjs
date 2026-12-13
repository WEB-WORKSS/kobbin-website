import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, payments and data',
  crumb: 'Security',
  description: `How ${c.name} is designed to stop fraud, protect users' payouts and personal data, keep cameras pointed at items rather than people, and keep machines safe, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; payments</span>
    <h1>A machine that pays out <em>has to be hard to cheat.</em></h1>
    <p class="lede">These are the rules ${esc(c.name)} is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('coin')}</div><h3>Pay per item, never by weight</h3><p>Only items the machine recognises as empty bottles and cans earn money. Water, sand, stones and anything unrecognised are handed back.</p></div>
      <div class="card"><div class="ico c">${icon('shield')}</div><h3>Limits and fraud checks</h3><p>Each person has a daily payout limit, and unusual patterns, such as the same item fed again and again, are checked before money moves. Amounts over the limit are held, not paid.</p></div>
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Money through a licensed partner</h3><p>${esc(c.name)} won't hold users' money. Wallet credits and payouts are planned through a licensed payment provider. We'll never ask for a bank PIN, card PIN or password.</p></div>
      <div class="card"><div class="ico c">${icon('eye')}</div><h3>Cameras see items, not people</h3><p>The camera is designed to look only into the intake chamber. Item images are kept to retrain recognition and for audit, and are planned to be stored encrypted.</p></div>
      <div class="card"><div class="ico">${icon('phone')}</div><h3>Only the data a payout needs</h3><p>A phone number for a wallet or airtime, or bank details for a transfer. Dropping items needs no sign-up at all, and a printed receipt needs no personal details.</p></div>
      <div class="card"><div class="ico c">${icon('building')}</div><h3>Secure sites</h3><p>Machines hold electronics and payout value, so hosts provide a covered, secure spot. Machines report faults and tampering, and are designed to keep working offline.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Rekognition Custom Labels to recognise items from the machine's camera. Its job is narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Identify each item as clear PET, coloured PET, a can, or a reject.</li><li>Spot full bottles, stones, glass and food waste.</li><li>Read the brand where the label allows, for sponsor counts.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide how much anyone is paid: rates are fixed rules.</li><li>Approve a payout over the limit.</li><li>Identify people. The camera isn't meant to see them.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Phone number</th><td>Wallet credits and airtime</td><td>Encrypted; shared with the payment partner only to make the payout</td></tr>
          <tr><th scope="row">Bank account details</th><td>Bank transfers, if chosen</td><td>Handled by the payment partner; never a PIN or password</td></tr>
          <tr><th scope="row">Item images</th><td>Retraining recognition; checking disputed items</td><td>Encrypted in private storage; camera points into the intake chamber only</td></tr>
          <tr><th scope="row">Drop-off and payout records</th><td>Paying people, fraud checks, sponsor counts</td><td>Sponsors and hosts see totals, never individual users</td></tr>
          <tr><th scope="row">Machine readings</th><td>Fill levels, faults, collection planning</td><td>No personal data</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. No machine is installed and no payouts are made; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>The payment partner.</b> Instant payouts need a licensed partner and fraud limits per person. We haven't chosen a partner, and real payout limits aren't set.</span></li>
      <li>${icon('clock')}<span><b>Permits.</b> Placing machines and handling waste may need approval from state environmental agencies, such as the Lagos Waste Management Authority (LAWMA) in Lagos and the Abuja Environmental Protection Board (AEPB) in Abuja. We haven't checked their rules yet.</span></li>
      <li>${icon('clock')}<span><b>Personal data obligations.</b> What the Nigeria Data Protection Act 2023 requires for phone numbers, payout records and item images still has to be reviewed, with legal advice, before the first pilot.</span></li>
      <li>${icon('clock')}<span><b>Recognition accuracy.</b> No model has been trained yet. How well it recognises dirty, crushed and unlabelled items has to be proven in a pilot.</span></li>
      <li>${icon('clock')}<span><b>Certifications.</b> ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about security?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
