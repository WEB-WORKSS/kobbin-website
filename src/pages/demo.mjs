import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample data',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: drop bottles and cans into a fictional recycling machine, choose a payout, plan a collection run across a machine network, and open a brand dashboard.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Drop a bottle. Watch it pay. <em>On sample data.</em></h1>
    <p class="lede">Feed sample items into a machine and see which are accepted, choose how to be paid, then see the machine network plan a collection run and a sponsoring brand count its bottles.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The machines, locations, brands, items, payout rates, daily limit and counts are fictional. Each item's recognition result is pre-set: no camera or AI runs. No payment provider is connected and no money moves. ${c.name} itself is in development, and no machines are installed. Your actions are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Want a machine at your site?</h2><p>We're looking for host sites and sponsoring brands for the first pilot machines.</p></div>
      <div class="btn-row"><a class="btn btn-kobo" href="/contact/?plan=host">Offer a site ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=sponsor">Sponsor machines</a></div>
    </div>
  </div>
</section>
`
});
