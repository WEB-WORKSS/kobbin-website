import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: free to recycle, paid for by partners',
  crumb: 'Pricing',
  description: `How ${c.name} plans to earn: sorted material sold to recyclers, brand sponsorship, screen advertising, and machine sales or leases with a monthly software and maintenance fee. Recycling is free, and prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Free to recycle. <em>Paid for by partners.</em></h1>
    <p class="lede">People who drop bottles and cans never pay; they get paid. This is the model we plan to test for everyone else. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">First pilots</span>
        <h3>Host a machine</h3>
        <p class="for">Malls, estates, campuses, motor parks and markets with a secure, covered spot.</p>
        <p><b>Terms agreed per site.</b> ${esc(c.name)} places and runs the machine; the host provides the space.</p>
        <ul>${li('Machine placed, emptied and maintained by us')}${li('Fill-level and fault reports for your site')}${li('A visible recycling point people are paid to use')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=host">Offer a site</a>
      </article>
      <article class="plan">
        <h3>Buy or lease machines</h3>
        <p class="for">Estates, malls, schools and state agencies that want their own machines.</p>
        <p><b>Purchase or lease</b>, plus a <b>monthly software and maintenance fee</b>.</p>
        <ul>${li('Machines at the sites you choose')}${li('Fill-level and fault alerts, and collection planning')}${li('Reports on items collected')}</ul>
        <a class="btn btn-line" href="/contact/?plan=buy">Talk to us</a>
      </article>
      <article class="plan">
        <h3>Sponsor machines</h3>
        <p class="for">Beverage and water companies that fund recycling programmes.</p>
        <p><b>Sponsorship</b> of machines in the locations you choose.</p>
        <ul>${li('Brand dashboard: your bottles and cans by machine and month')}${li('Your brand on the sponsored machines')}${li('Collection data for your own reporting')}</ul>
        <a class="btn btn-line" href="/contact/?plan=sponsor">Sponsor machines</a>
      </article>
      <article class="plan">
        <h3>Screen advertising ${badge('roadmap')}</h3>
        <p class="for">Advertisers who want to reach people at busy locations.</p>
        <p><b>Paid ads</b> on each machine's screen.</p>
        <ul>${li('Ads shown at chosen machines')}${li('Busy sites: malls, campuses and motor parks')}${li('Planned once machines are installed')}</ul>
        <a class="btn btn-line" href="/contact/?plan=advertise">Register interest</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Dropping bottles and cans</th><td>Nobody. ${esc(c.name)} pays the person</td><td>A set amount per accepted item</td><td>Rates not set</td></tr>
          <tr><th scope="row">Sale of recyclables</th><td>Recycling companies</td><td>Sorted, clean PET and cans; ${esc(c.name)} keeps the difference between what it pays users and the recycler's price</td><td>Market price</td></tr>
          <tr><th scope="row">Brand sponsorship</th><td>Beverage and water companies</td><td>Per sponsored machine and period, with collection reports</td><td>Not set</td></tr>
          <tr><th scope="row">Screen advertising</th><td>Advertisers</td><td>Paid ads on machine screens</td><td>Not set</td></tr>
          <tr><th scope="row">Machine sales and leasing</th><td>Estates, malls, schools, state agencies</td><td>Purchase or lease, plus a monthly software and maintenance fee</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Recycler prices for PET move with demand, so payout rates will be reviewed as they change. The cost of building or importing a machine isn't known yet and will shape machine prices.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why partners matter</span>
      <h2>Bottles alone don't pay for the machine.</h2>
    </div>
    <p class="lede">Our own estimate, not a sourced figure: a full machine of 700 to 900 bottles weighs only about 15 to 20 kg, worth a few thousand naira to a recycler. Selling material helps cover collection, but sponsorship, advertising and machine sales have to carry most of the revenue.</p>
  </div>
</section>

${ctaBand()}
`
});
