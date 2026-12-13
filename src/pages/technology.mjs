import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose, from the concept plan?]
const SERVICES = [
  ['Amazon Rekognition Custom Labels', 'Recognises each item from the machine\'s camera: clear PET, coloured PET, can, or reject, and the brand where the label is readable.', true],
  ['AWS IoT Core', 'Connects every machine; receives fill levels, faults and item counts, and sends settings back.', true],
  ['AWS Lambda', 'Credits user wallets, triggers payouts through the payment partner, runs fraud checks and plans collection runs.', true],
  ['Amazon DynamoDB', 'Stores users, wallets, machines, items deposited and collection runs.', true],
  ['Amazon S3', 'Stores item images for retraining the recognition model and for audit.', true],
  ['Amazon API Gateway', 'Serves the user app, the brand dashboard and the links to the payment partner.', true],
  ['Amazon Cognito', 'Sign-in for app users, hosts and sponsors, with separate roles for each.', false],
  ['AWS KMS', 'Manages the keys that encrypt wallet records and stored images.', false],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alerts for the machine network, and a record of administrative actions.', false]
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Rekognition Custom Labels to recognise items, AWS IoT Core to connect machines, Lambda for payouts and fraud checks, DynamoDB and S3 for storage, and API Gateway for the app and brand dashboard. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for a network of machines.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no camera, AI, machine or payment is involved.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a bottle would flow.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 470" role="img" aria-labelledby="arch-t arch-d" font-family="Figtree, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Each machine connects to AWS IoT Core, which receives fill levels, faults and item counts. The user app and the brand dashboard connect through Amazon API Gateway, with sign-in through Amazon Cognito. AWS Lambda functions call Amazon Rekognition Custom Labels to recognise items, store item images in Amazon S3 encrypted with AWS KMS, keep users, wallets, machines, items and collection runs in Amazon DynamoDB, and send payouts through a licensed payment partner, not yet chosen. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5b6580"/></marker></defs>
        <g fill="#fff" stroke="#b9c2d6" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="80" rx="14"/><rect x="20" y="180" width="160" height="66" rx="14"/><rect x="20" y="286" width="160" height="66" rx="14"/>
          <rect x="220" y="50" width="170" height="66" rx="14"/><rect x="220" y="222" width="170" height="66" rx="14"/>
          <rect x="425" y="136" width="170" height="70" rx="14"/>
          <rect x="640" y="20" width="320" height="62" rx="14"/><rect x="640" y="100" width="320" height="62" rx="14"/><rect x="640" y="180" width="320" height="62" rx="14"/><rect x="640" y="260" width="320" height="62" rx="14" stroke-dasharray="5 4"/>
          <rect x="220" y="340" width="375" height="62" rx="14"/>
        </g>
        <g font-size="14" font-weight="700" fill="#0c1530">
          <text x="100" y="72" text-anchor="middle">${esc(c.name)} machine</text><text x="100" y="210" text-anchor="middle">User app</text><text x="100" y="316" text-anchor="middle">Brand dashboard</text>
          <text x="305" y="80" text-anchor="middle">AWS IoT Core</text><text x="305" y="252" text-anchor="middle">API Gateway</text>
          <text x="510" y="168" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Rekognition Custom Labels</text>
          <text x="800" y="128" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="208" text-anchor="middle">Amazon DynamoDB</text>
          <text x="800" y="288" text-anchor="middle">Payment partner</text>
          <text x="407" y="368" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5b6580">
          <text x="100" y="92" text-anchor="middle">camera, sorter, screen</text><text x="100" y="108" text-anchor="middle">works offline, syncs</text>
          <text x="100" y="230" text-anchor="middle">wallet, payout choice</text><text x="100" y="336" text-anchor="middle">collection by brand</text>
          <text x="305" y="100" text-anchor="middle">fill, faults, counts</text><text x="305" y="272" text-anchor="middle">app, dashboard, links</text>
          <text x="510" y="188" text-anchor="middle">payouts · fraud checks</text>
          <text x="800" y="68" text-anchor="middle">identifies each item, or rejects it</text><text x="800" y="148" text-anchor="middle">item images for retraining and audit</text>
          <text x="800" y="228" text-anchor="middle">users, wallets, machines, items, runs</text><text x="800" y="308" text-anchor="middle">licensed provider, not yet chosen</text>
          <text x="407" y="388" text-anchor="middle">sign-in and roles, monitoring, audit</text>
        </g>
        <g stroke="#5b6580" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 80 C200 80 200 83 218 83"/>
          <path d="M180 213 C200 213 200 250 218 250"/><path d="M180 319 C200 319 200 262 218 262"/>
          <path d="M390 83 C410 83 410 160 423 162"/><path d="M390 255 C410 255 410 182 423 182"/>
          <path d="M595 158 C618 158 618 51 638 51"/><path d="M595 165 C620 165 620 131 638 131"/><path d="M595 178 C620 178 620 211 638 211"/><path d="M595 190 C618 190 618 291 638 291" stroke-dasharray="5 4"/>
        </g>
        <g fill="#1c47d6" font-size="11" font-weight="700"><text x="20" y="450">All services: Proposed · Dashed: outside provider · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('camera')}</div><h3>Recognise, then apply rules</h3><p>Rekognition decides what an item is. What it's worth, and whether a payout goes ahead, are fixed rules in Lambda, so the AI never sets an amount.</p></div>
      <div class="card reveal"><div class="ico">${icon('wifioff')}</div><h3>Built for patchy networks</h3><p>Machines talk to IoT Core over a lightweight protocol, and are designed to keep accepting items and storing credits offline, then sync.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Money through a licensed partner</h3><p>${esc(c.name)} won't hold users' money itself. Wallet credits and payouts are planned through a licensed payment provider, with limits per person.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Where recognition runs</h3><p class="muted mb-0">In this design, recognition runs in the cloud, so each item needs a connection. For offline periods, a machine could hold items for a later check or run a smaller model on the device. The pilot will test which works.</p></div>
      <div class="card"><h3>Cost per machine</h3><p class="muted mb-0">Rekognition Custom Labels is billed while a model is running, and we don't yet know what a machine costs to build or import. Both decide where machines make sense.</p></div>
      <div class="card"><h3>Accuracy in the field</h3><p class="muted mb-0">Dirty, crushed and unlabelled items are harder to recognise. We haven't trained or tested a model yet; accuracy will be measured in the pilot before payouts depend on it.</p></div>
      <div class="card"><h3>Payment partner</h3><p class="muted mb-0">Instant payouts need a licensed partner. We haven't chosen one, and the wallet, bank and airtime options depend on what that partner supports.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for pilot host sites, sponsoring brands, and hardware and payment partners in Nigeria.')}
`
});
