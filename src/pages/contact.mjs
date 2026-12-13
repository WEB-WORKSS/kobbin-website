import { esc } from '../lib.mjs';

export default (c) => ({
  path: '/contact/',
  title: 'Partner with us',
  crumb: 'Contact',
  description: `Host, lease or buy a ${c.name} smart recycling machine, sponsor machines as a beverage or water brand, advertise on machine screens, or buy sorted PET and cans. Get in touch.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Contact</span>
    <h1>Partner with us.</h1>
    <p class="lede">Tell us where a machine could go, which brand you represent, or what material you buy. ${c.name} is in development, so we're talking now with the hosts, sponsors and recyclers for our first pilot machines.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <form class="card" id="contact-form" novalidate data-email="${esc(c.email)}" data-endpoint="${esc(c.formEndpoint)}" aria-describedby="form-intro">
      <p id="form-intro" class="small muted" style="margin-bottom:22px">Fields marked * are required. We use your details only to reply to you. See our <a href="/privacy/">Privacy Policy</a>.</p>
      <div class="form-grid">
        <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" autocomplete="name" required data-err="Please enter your name."><span class="err" id="f-name-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-email">Email *</label><input id="f-email" name="email" type="email" autocomplete="email" required data-err="Please enter a valid email address."><span class="err" id="f-email-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-company">Organisation *</label><input id="f-company" name="company" autocomplete="organization" required data-err="Please enter your organisation's name."><span class="err" id="f-company-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-role">Your role</label>
          <select id="f-role" name="role"><option value="">Choose one</option><option>Facility or estate manager</option><option>Owner or director</option><option>Sustainability or brand manager</option><option>Procurement</option><option>Government or agency official</option><option>Other</option></select></div>
        <div class="field"><label for="f-plan">Interested in</label>
          <select id="f-plan" name="plan"><option value="host">Hosting a machine</option><option value="buy">Buying or leasing machines</option><option value="sponsor">Sponsoring machines as a brand</option><option value="advertise">Advertising on machine screens</option><option value="recycler">Buying sorted PET or cans</option><option value="other">Something else</option></select></div>
        <div class="field"><label for="f-segment">City</label>
          <select id="f-segment" name="segment"><option value="">Choose one</option><option>Lagos</option><option>Ibadan</option><option>Port Harcourt</option><option>Abuja</option><option>Elsewhere in Nigeria</option><option>Outside Nigeria</option></select></div>
        <div class="field full"><label for="f-sites">What kind of site? <span class="hint">(optional)</span></label>
          <select id="f-sites" name="sites"><option value="">Choose one</option><option>Mall or shopping centre</option><option>Housing estate</option><option>University or school</option><option>Motor park</option><option>Market</option><option>Office complex</option><option>Not a site: brand, recycler or other</option></select></div>
        <div class="field full"><label for="f-message">Anything else? <span class="hint">(optional)</span></label><textarea id="f-message" name="message"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
        <div class="field full"><label class="check"><input type="checkbox" id="f-consent" name="consent" value="yes" required data-err="Please agree so we can reply to you."><span>I agree that ${esc(c.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>. *</span></label><span class="err" id="f-consent-err" aria-live="polite"></span></div>
      </div>
      <div class="btn-row mt-2"><button class="btn btn-primary" type="submit">Send request</button></div>
      <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
    </form>
    <aside>
      <div class="card">
        <h2 style="font-size:1.6rem">Email us directly</h2>
        <p><a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p class="muted">${esc(c.address)}</p>` : ''}
        <hr class="rule" style="margin:20px 0">
        <h3 style="font-size:1.05rem">What happens next</h3>
        <ol style="padding-left:1.2em;color:var(--ink-2);margin:0">
          <li style="margin-bottom:8px">We reply by email and arrange a call or a site visit.</li>
          <li style="margin-bottom:8px">For a host site, we check footfall, cover, security and power.</li>
          <li>If it's a fit, we agree pilot terms in writing. Prices aren't set yet.</li>
        </ol>
      </div>
      <div class="card mt-2"><h3 style="font-size:1.05rem">Just want to recycle?</h3><p class="muted">There are no machines to use yet. Try the machine in the demo to see how dropping, sorting and payout will work.</p><a class="arrow-link" href="/demo/">Try the live demo</a></div>
    </aside>
  </div>
</section>
`
});
