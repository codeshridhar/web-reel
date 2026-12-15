/* ════════════════════════════════════════════════════════════
   WEB & REEL — interactions
   ────────────────────────────────────────────────────────────
   DISCORD LEADS: every form submission is delivered to the
   Discord channel connected to the webhook below.
   To change the destination channel later: Discord → channel
   → Edit → Integrations → Webhooks → copy URL → replace this.
   ════════════════════════════════════════════════════════════ */
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1582325251638042664/qL-OB6-vWzEw41e1kDt4kJVUiEhnlRvN9VcfxvTVT_RPcUoiaZ6H1lJmFul_Hooc44_T";

/* ── nav ── */
const nav = document.getElementById('siteNav');
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ── scroll: nav shadow + progress bar ── */
const progress = document.getElementById('scrollProgress');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 10);
  const h = document.documentElement;
  progress.style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });

/* ── reveal on scroll ── */
const io = new IntersectionObserver(es => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ── animated counters ── */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0);
  const t0 = performance.now(), dur = 1600;
  (function tick(t) {
    const p = Math.min(Math.max((t - t0) / dur, 0), 1), ease = 1 - Math.pow(1 - p, 3);
    el.textContent = (end * ease).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

/* ── rotating hero word ── */
const words = ['dentists', 'realtors', 'restaurants', 'salons', 'clinics', 'hotels', 'law firms', 'coaches', 'stores'];
const rw = document.getElementById('rotateWord');
let wi = 0;
setInterval(() => {
  rw.classList.add('swap');
  setTimeout(() => { wi = (wi + 1) % words.length; rw.textContent = words[wi]; rw.classList.remove('swap'); }, 320);
}, 2600);

/* ══════════ INDUSTRIES HUB ══════════ */
const INDUSTRIES = {
  dental: {
    tab: 'Dentists', kicker: 'For dentists, doctors & clinics',
    headline: 'More appointments. Less phone tag.',
    intro: 'Patients search "dentist near me", compare three tabs, and book with whoever looks most trustworthy. We make sure that\'s you.',
    pains: ['Invisible on Google & Maps when patients search nearby', 'No online booking — patients must call during office hours', 'Outdated site undersells your skills, tech and results'],
    builds: ['Online booking & WhatsApp enquiry built in', 'Treatment pages (implants, aligners, whitening…) that rank', 'Local SEO + Google Business profile domination', 'Smile gallery, reviews & doctor profiles that build trust', 'Reels: clinic tours, myth-busting, patient stories'],
    url: 'brightsmile-dental.com', theme: 'dental', mockTitle: 'Gentle dentistry,', mockEm: 'brighter smiles.', mockSub: 'Implants · Invisalign · Same-week appointments', mockBtn: 'Book a visit',
    stat: '+212%', statLabel: 'appointment bookings in 6 months — BrightSmile Dental',
    note: "Built for owner-dentists: patients choose on trust, reviews and how fast they can book — in that order. We build for all three.", biz: 'dental practice', days: ['Week 1 — Audit of your site, Google profile and top 3 rival clinics', 'Weeks 2–3 — New website with online booking, designed and built', 'Week 4 — Local SEO, review engine and your first reels go live'],
    quote: '“Bookings more than doubled. The website finally matches the quality of our clinic.”', cite: '— Dr. Sarah Mitchell, BrightSmile Dental'
  },
  realestate: {
    tab: 'Real Estate', kicker: 'For realtors, builders & property brands',
    headline: 'Listings that sell while you sleep.',
    intro: 'Buyers scroll property reels at midnight and enquire before breakfast. Your listings deserve a presence built for exactly that behaviour.',
    pains: ['Listings buried on portals next to every competitor', 'Beautiful properties, zero lead capture on your own site', 'No video — the #1 way buyers shortlist homes today'],
    builds: ['Property showcase pages with galleries & floor plans', 'Lead magnets: price guides, EMI calculators, site-visit booking', 'Area-guide SEO that owns your neighbourhood keywords', 'Cinematic property-tour reels for Instagram & YouTube', 'WhatsApp-first enquiry flows with instant alerts'],
    url: 'skyline-realty.com', theme: 'realty', mockTitle: 'Homes that sell', mockEm: 'themselves.', mockSub: '3BHK Skyline Heights · Ready to move', mockBtn: 'View listings',
    stat: '3.4×', statLabel: 'more qualified enquiries — Skyline Realty Group',
    note: "For solo agents and brokerages alike: your brand — not the portal's — should own the buyer relationship.", biz: 'real estate agency', days: ['Week 1 — Listing and competitor audit for your micro-market', 'Weeks 2–3 — Showcase website with lead capture and WhatsApp alerts', 'Week 4 — Property-tour reel series and area SEO launch'],
    quote: '“One listing sold in 48 hours from a reel enquiry. They get tech AND marketing.”', cite: '— Marcus Chen, Skyline Realty Group'
  },
  restaurant: {
    tab: 'Restaurants & Cafés', kicker: 'For restaurants, cafés & cloud kitchens',
    headline: 'Full tables, every weekend.',
    intro: 'Hungry customers decide in 8 seconds of scrolling. We make your food impossible to scroll past — and booking effortless.',
    pains: ['No reservations system — DMs and calls get missed', 'Menu lives in a blurry PDF nobody opens', 'Great food, invisible feed — competitors win the scroll'],
    builds: ['Online reservations & table booking', 'Beautiful digital menus that load instantly', 'Google & Maps optimisation for "near me" searches', 'Weekly food reels engineered to go local-viral', 'Review engine that turns diners into promoters'],
    url: 'nonnas-table.com', theme: 'food', mockTitle: 'Handmade pasta,', mockEm: 'honest food.', mockSub: 'Wood-fired · Family recipes since 1998', mockBtn: 'Reserve a table',
    stat: '+68%', statLabel: 'weekend reservations — Nonna\'s Table',
    note: "We present food the way your best regular sees it — then build the systems so one busy Tuesday becomes a booked-out weekend.", biz: 'restaurant', days: ['Week 1 — Menu, Google profile and competitor research', 'Weeks 2–3 — Website with reservations and an instant digital menu', 'Week 4 — First food-reel batch and review engine go live'],
    quote: '“Weekends book out by Thursday now. I just run my restaurant — they run everything online.”', cite: '— Isabella Rossi, Nonna\'s Table'
  },
  salon: {
    tab: 'Salons & Spas', kicker: 'For salons, spas & beauty brands',
    headline: 'A feed as polished as your work.',
    intro: 'Beauty is visual — clients book what they can see. We turn your transformations into a booking machine.',
    pains: ['Bookings stuck in DMs that arrive at midnight', 'Portfolio scattered across a messy, inconsistent feed', 'New clients can\'t find services, prices or availability'],
    builds: ['Online booking with service & stylist selection', 'Transformation reels & before/after content systems', 'Offer & wedding-season campaign pages', 'Google profile that wins "salon near me"', 'Loyalty & rebooking reminder flows'],
    url: 'luxe-salon.com', theme: 'salon', mockTitle: 'Look luxe,', mockEm: 'feel luminous.', mockSub: 'Hair · Skin · Bridal studios', mockBtn: 'Book a chair',
    stat: '2.1×', statLabel: 'bookings from Instagram — Luxe Salon & Spa',
    note: "Designed with salon owners, not just for them: chairs, stylists and seasonal offers are built into the plan from day one.", biz: 'salon', days: ["Week 1 — Service, pricing and feed audit using your team's best work", 'Weeks 2–3 — Booking website with stylist and service selection', 'Week 4 — Transformation reel system and offer campaign launch'],
    quote: '“Our feed finally looks like our salon feels. Bookings doubled in one quarter.”', cite: '— Aisha Khan, Luxe Salon & Spa'
  },
  fitness: {
    tab: 'Fitness & Coaches', kicker: 'For gyms, studios & online coaches',
    headline: 'Turn followers into members.',
    intro: 'Your next 100 members are watching reels right now. We build the funnel that converts viewers into trials, and trials into memberships.',
    pains: ['Posting daily with no system to capture leads', 'No landing pages for challenges & offers', 'Transformations — your best proof — never showcased properly'],
    builds: ['Program & challenge landing pages that convert', 'Transformation content systems (reels + carousels)', 'Free-trial & lead-magnet funnels with follow-ups', 'Coach personal-brand websites', 'Local SEO for "gym/personal trainer near me"'],
    url: 'forge-fitness.com', theme: 'fitness', mockTitle: 'Stronger in', mockEm: '12 weeks.', mockSub: 'Small-group coaching · Real transformations', mockBtn: 'Claim free trial',
    stat: '480', statLabel: 'new leads in 90 days — Forge Fitness',
    note: "A 20-member studio or a 50,000-follower coaching brand — the funnel flexes to your model, not the other way round.", biz: 'fitness studio', days: ['Week 1 — Offer and funnel audit: exactly where followers drop off', 'Weeks 2–3 — Program and challenge landing pages built to convert', 'Week 4 — Transformation content system and lead follow-ups live'],
    quote: '“The challenge funnel paid for the whole year in its first month.”', cite: '— Dana Whitfield, Forge Fitness'
  },
  ecommerce: {
    tab: 'E-commerce & Local', kicker: 'For stores, brands & local services',
    headline: 'A storefront that never closes.',
    intro: 'From plumbers to boutiques — if customers can buy or book it, we build the online presence that sells it around the clock.',
    pains: ['Selling only through DMs, calls or marketplaces', 'Slow, confusing store losing mobile buyers', 'Products invisible on Google Shopping & search'],
    builds: ['Fast e-commerce stores (Shopify / WooCommerce / custom)', 'Product SEO & Google Shopping setup', 'Product demo & UGC-style reels that drive sales', 'WhatsApp commerce & abandoned-cart follow-ups', 'Service-area pages for every locality you serve'],
    url: 'urbankart.store', theme: 'shop', mockTitle: 'Everyday goods,', mockEm: 'delivered fast.', mockSub: '2,400+ products · Same-day dispatch', mockBtn: 'Shop now',
    stat: '+57%', statLabel: 'online sales growth — UrbanKart',
    note: "Products or local services — perfumes to plumbing — the playbook adapts to what you sell and where you sell it.", biz: 'online store', days: ['Week 1 — Store, product and competitor audit', 'Weeks 2–3 — Fast new store with payments and WhatsApp commerce', 'Week 4 — Product SEO and demo-reel system launch'],
    quote: '“Sales used to stop when we slept. Not anymore.”', cite: '— Priya Nair, UrbanKart'
  },
  healthcare: {
    tab: 'Doctors & Clinics', kicker: 'For doctors, clinics & healthcare brands',
    headline: 'A waiting room that starts on Google.',
    intro: 'Patients research symptoms, compare doctors and book the clinic that feels most credible. We make your expertise impossible to miss.',
    pains: ['Patients cannot find your specialties or book without calling', 'Doctor profiles and credentials buried or missing entirely', 'Reviews scattered, with no system to earn more'],
    builds: ['Doctor profiles & specialty pages that rank on Google', 'Appointment booking with reminders that cut no-shows', 'Local SEO for every specialty and locality you serve', 'Health-tip reels that position you as the trusted voice', 'Insurance, reports & FAQ pages that answer before they ask'],
    url: 'carepoint-clinics.com', theme: 'dental', mockTitle: 'Care you can', mockEm: 'trust completely.', mockSub: 'Cardiology · Orthopaedics · Same-day reports', mockBtn: 'Book appointment',
    stat: '+164%', statLabel: 'new patient enquiries — CarePoint Clinics',
    note: "Patient trust first: clear specialties, real doctor profiles and zero jargon — privacy-conscious by design, for single-doctor practices to multi-specialty chains.", biz: 'clinic', days: ['Week 1 — Patient-journey audit: how your patients search and choose', 'Weeks 2–3 — Website with doctor profiles and appointment booking', 'Week 4 — Specialty SEO, Google profile and health-tip reels'],
    quote: '“New patients now mention our videos before our signboard. Enquiries have transformed.”', cite: '— Dr. Arjun Mehta, CarePoint Clinics'
  },
  legal: {
    tab: 'Lawyers & Firms', kicker: 'For lawyers, law firms & consultants',
    headline: 'Clients who find you before your rivals.',
    intro: 'Referrals still matter — but today clients Google you before they call. We build the authority presence that converts that search into a consultation.',
    pains: ['Referrals drying up with nothing replacing them', 'Invisible next to firms ranking for your practice areas', 'No credible way to show results, expertise and wins'],
    builds: ['Practice-area pages engineered to rank (family, property, corporate…)', 'Consultation booking with smart intake forms', 'Compliant case-result and testimonial showcases', 'Educational reels & LinkedIn content that build authority', 'Google review system worthy of your reputation'],
    url: 'hartmanlegal.com', theme: 'legal', mockTitle: 'Justice, explained', mockEm: 'in plain words.', mockSub: 'Family · Corporate · Property law', mockBtn: 'Book consultation',
    stat: '2.8×', statLabel: 'more consultation requests — Hartman Legal',
    note: "Compliant, credible and client-ready — authority content with zero ambulance-chaser energy, for solo practitioners and full firms.", biz: 'law firm', days: ['Week 1 — Practice-area and competitor visibility audit', 'Weeks 2–3 — Authority website with consultation intake forms', 'Week 4 — Review engine and educational content launch'],
    quote: '“Clients arrive pre-sold on our expertise. The intake form alone saves my team hours weekly.”', cite: '— Rachel Donovan, Hartman Legal'
  },
  hospitality: {
    tab: 'Hotels & Travel', kicker: 'For hotels, resorts, stays & travel brands',
    headline: 'Direct bookings. Fewer commissions.',
    intro: 'Every OTA booking costs you 15–25%. We build the direct-booking experience — and the content — that brings guests to your own door.',
    pains: ['OTA commissions eating 15–25% of every booking', 'Website cannot take bookings or payments directly', 'Stunning property, forgettable online presence'],
    builds: ['Booking engine with secure payments on your own site', 'Room, villa & experience showcases that sell the stay', 'Local experience SEO (things to do, guides, itineraries)', 'Property and guest-story reels for Instagram & YouTube', 'Review and reputation management across platforms'],
    url: 'azurebayresort.com', theme: 'hotel', mockTitle: 'Wake up to', mockEm: 'the ocean.', mockSub: 'Beach villas · Spa · Private dining', mockBtn: 'Check availability',
    stat: '+41%', statLabel: 'direct bookings, OTA fees saved — Azure Bay Resort',
    note: "The maths owners love: the website typically pays for itself in saved OTA commissions alone.", biz: 'hotel', days: ['Week 1 — OTA dependency and direct-booking audit', 'Weeks 2–3 — Booking-ready website with payments', 'Week 4 — Property reels and local experience SEO launch'],
    quote: '“Direct bookings jumped within a quarter — the site paid for itself in saved commissions.”', cite: '— Elena Petrova, GM, Azure Bay Resort'
  },
  homeservices: {
    tab: 'Home Services', kicker: 'For plumbers, electricians, HVAC & trades',
    headline: 'Jobs booked while you are on a job.',
    intro: 'When a pipe bursts, customers call the first credible name on Google. We make that you — and make enquiring effortless from a phone.',
    pains: ['Work only from word-of-mouth, nothing predictable', 'Calls missed while you are on-site with another customer', 'Competitors own every “near me” search in your area'],
    builds: ['Service + area pages for every locality you cover', 'Tap-to-call and WhatsApp booking on every screen', 'Quote-request forms with photo upload', 'Before/after job-site reels that prove your quality', 'Review engine that turns happy customers into rankings'],
    url: 'rapidfix-home.com', theme: 'home', mockTitle: 'Fixed right,', mockEm: 'the first time.', mockSub: 'Plumbing · Electrical · Same-day visits', mockBtn: 'Book a visit',
    stat: '3.1×', statLabel: 'more service calls — RapidFix Home Services',
    note: "Built for owners whose hands are busy all day: enquiries, quotes and reviews keep moving while you work.", biz: 'home-service business', days: ['Week 1 — Service-area and competitor call-volume audit', 'Weeks 2–3 — Tap-to-call website with quote-request forms', 'Week 4 — Area pages, review engine and job-site reels launch'],
    quote: '“I stopped missing jobs. The phone rings, WhatsApp pings, and I just show up and work.”', cite: '— Tom Becker, RapidFix Home Services'
  }
};

const ICONS = {
  dental: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.2C10.3 3 8.8 2.4 7 2.4 4.2 2.4 2.7 4.8 3 7.4c.2 2.1 1.1 3.6 1.7 5.6.5 1.7.8 4.2 1.2 5.9.3 1.2 1.9 1.3 2.3.1.3-.7.5-2.5 1-3.7.3-.9 1.3-1.3 1.9-1.3s1.6.4 1.9 1.3c.5 1.2.7 3 1 3.7.4 1.2 2 1.1 2.3-.1.4-1.7.7-4.2 1.2-5.9.6-2 1.5-3.5 1.7-5.6.3-2.6-1.2-5-4-5-1.8 0-3.3.6-5 1.8Z"/></svg>',
  realestate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7M5.8 9.8V20h12.4V9.8M9.8 20v-5h4.4v5"/></svg>',
  restaurant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8a7.5 7.5 0 0 1 7.5 7.5H4.5A7.5 7.5 0 0 1 12 8Zm0 0V6.2M9.6 4h4.8M3 19.5h18"/></svg>',
  salon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.3 8.9 20 19M8.3 15.1 20 5"/></svg>',
  fitness: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M3.5 9.5v5M17.5 6.5v11M20.5 9.5v5M6.5 12h11"/></svg>',
  ecommerce: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.1 12.2a1 1 0 0 1-1 .8H7.1a1 1 0 0 1-1-.8L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8"/></svg>',
  healthcare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 8.4v7.2M8.4 12h7.2"/></svg>',
  legal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M6.2 20v-9M10 20v-9M14 20v-9M17.8 20v-9M3 11l9-6.5L21 11"/></svg>',
  hospitality: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21M15 10h2.5A1.5 1.5 0 0 1 19 11.5V21M3 21h18M8.5 8h3M8.5 12h3M8.5 16h3"/></svg>',
  homeservices: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.2 12 4l8 7.2M6.2 9.6V20h11.6V9.6M9.3 14.6l2 2 3.6-4.2"/></svg>'
};
const tabsEl = document.getElementById('indTabs');
const panel = document.getElementById('indPanel');
const $ = id => document.getElementById(id);

Object.keys(INDUSTRIES).forEach((key, i) => {
  const b = document.createElement('button');
  b.className = 'ind-tab' + (i === 0 ? ' active' : '');
  b.innerHTML = (ICONS[key] || '') + '<span>' + INDUSTRIES[key].tab + '</span>';
  b.setAttribute('role', 'tab');
  b.addEventListener('click', () => selectIndustry(key, b));
  tabsEl.appendChild(b);
});

function selectIndustry(key, btn) {
  tabsEl.querySelectorAll('.ind-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderIndustry(key);
}

function renderIndustry(key) {
  const d = INDUSTRIES[key];
  panel.classList.remove('switching'); void panel.offsetWidth; panel.classList.add('switching');
  $('indKicker').textContent = d.kicker;
  $('indHeadline').textContent = d.headline;
  $('indIntro').textContent = d.intro;
  $('indPains').innerHTML = d.pains.map(p => `<li>${p}</li>`).join('');
  $('indBuilds').innerHTML = d.builds.map(p => `<li>${p}</li>`).join('');
  $('indUrl').textContent = d.url;
  $('indMock').className = 'mini-site ' + d.theme;
  $('indMock').innerHTML = `
    <div class="mini-nav"><b>${d.url.split('.')[0].replace(/-/g, ' ')}</b><i></i><i></i><i></i><u>Book now</u></div>
    <h4>${d.mockTitle}<br><em>${d.mockEm}</em></h4>
    <p class="mini-p">${d.mockSub}</p>
    <div class="mini-btns"><u class="solid">${d.mockBtn}</u><u>Learn more</u></div>
    <div class="mini-cards"><div><b>4.9★</b><small>top rated</small></div><div><b>#1</b><small>on Google</small></div><div><b>24/7</b><small>online booking</small></div></div>`;
  $('indStatValue').textContent = d.stat;
  $('indStatLabel').textContent = d.statLabel;
  $('indQuote').textContent = d.quote;
  $('indCite').textContent = d.cite;
  $('indNote').textContent = d.note || '';
  $('indPlaybook').innerHTML = (d.days || []).map(s => `<li>${s}</li>`).join('');
  $('indCta').firstChild.textContent = 'Grow my ' + (d.biz || 'business') + ' ';
}
renderIndustry('dental');

/* ══════════ BEFORE / AFTER ══════════ */
const baWrap = document.getElementById('baWrap');
const baHandle = document.getElementById('baHandle');
function setSplit(clientX) {
  const r = baWrap.getBoundingClientRect();
  const p = Math.min(Math.max((clientX - r.left) / r.width, .04), .96);
  baWrap.style.setProperty('--split', p * 100 + '%');
}
let dragging = false;
baWrap.addEventListener('pointerdown', e => { dragging = true; document.getElementById('baHint').classList.add('hide'); baWrap.setPointerCapture(e.pointerId); setSplit(e.clientX); });
baWrap.addEventListener('pointermove', e => dragging && setSplit(e.clientX));
addEventListener('pointerup', () => dragging = false);
baHandle.addEventListener('keydown', e => {
  const cur = parseFloat(getComputedStyle(baWrap).getPropertyValue('--split')) || 50;
  if (e.key === 'ArrowLeft') baWrap.style.setProperty('--split', Math.max(4, cur - 4) + '%');
  if (e.key === 'ArrowRight') baWrap.style.setProperty('--split', Math.min(96, cur + 4) + '%');
});

/* ══════════ TESTIMONIAL SLIDER ══════════ */
const track = document.getElementById('tTrack');
const slides = track.children.length;
const dotsEl = document.getElementById('tDots');
let tIdx = 0, tTimer;
for (let i = 0; i < slides; i++) {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
  d.addEventListener('click', () => goT(i, true));
  dotsEl.appendChild(d);
}
function goT(i, manual) {
  tIdx = (i + slides) % slides;
  track.style.transform = `translateX(-${tIdx * 100}%)`;
  dotsEl.querySelectorAll('button').forEach((d, j) => d.classList.toggle('active', j === tIdx));
  if (manual) restartT();
}
function restartT() { clearInterval(tTimer); tTimer = setInterval(() => goT(tIdx + 1), 6000); }
document.getElementById('tPrev').addEventListener('click', () => goT(tIdx - 1, true));
document.getElementById('tNext').addEventListener('click', () => goT(tIdx + 1, true));
track.parentElement.addEventListener('mouseenter', () => clearInterval(tTimer));
track.parentElement.addEventListener('mouseleave', restartT);
goT(0); restartT();

/* ══════════ FAQ ══════════ */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', open);
    a.style.maxHeight = open ? a.scrollHeight + 'px' : '0px';
  });
});

/* ══════════ CONTACT FORM → DISCORD ══════════ */
const form = document.getElementById('leadForm');
const errorBox = document.getElementById('formError');
const submitBtn = document.getElementById('submitBtn');
const selectedServices = new Set();

document.querySelectorAll('#serviceChips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('selected');
    chip.classList.contains('selected') ? selectedServices.add(chip.dataset.value) : selectedServices.delete(chip.dataset.value);
  });
});

function fieldWrap(input) { return input.closest('.field'); }
function setInvalid(input, bad) { fieldWrap(input)?.classList.toggle('invalid', bad); return !bad; }
function showError(msg) { errorBox.textContent = msg; errorBox.classList.add('show'); errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
function hideError() { errorBox.classList.remove('show'); }

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideError();

  /* bot check — honeypot must stay empty */
  if (document.getElementById('fCompany').value) return;

  const name = document.getElementById('fName');
  const email = document.getElementById('fEmail');
  const phone = document.getElementById('fPhone');
  const business = document.getElementById('fBusiness');
  const budget = document.getElementById('fBudget');
  const msg = document.getElementById('fMsg');
  const pref = form.querySelector('input[name="pref"]:checked')?.value || 'Email';

  let ok = true;
  ok = setInvalid(name, !name.value.trim()) && ok;
  ok = setInvalid(email, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) && ok;
  ok = setInvalid(business, !business.value) && ok;
  ok = setInvalid(msg, msg.value.trim().length < 10) && ok;
  if (!ok) { showError('Please fill the highlighted fields so we can help you properly.'); return; }

  submitBtn.classList.add('loading');
  submitBtn.querySelector('.btn-label').textContent = 'Sending…';

  const cut = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
  const payload = {
    username: 'Web & Reel — Website Leads',
    content: '🔔 **New project enquiry from the website!**',
    allowed_mentions: { parse: [] },
    embeds: [{
      title: '🟠 New Project Enquiry — Web & Reel',
      color: 16732944,
      fields: [
        { name: '👤 Name', value: cut(name.value.trim(), 1024) || '—', inline: true },
        { name: '🏢 Business type', value: business.value, inline: true },
        { name: '📬 Contact them via', value: pref, inline: true },
        { name: '✉️ Email', value: cut(email.value.trim(), 1024), inline: true },
        { name: '📱 Phone / WhatsApp', value: cut(phone.value.trim(), 1024) || 'Not provided', inline: true },
        { name: '💰 Budget', value: budget.value || 'Not specified', inline: true },
        { name: '🛠️ Services needed', value: cut([...selectedServices].join(', ') || 'Not specified', 1024) },
        { name: '💬 Project details', value: cut(msg.value.trim(), 1024) }
      ],
      footer: { text: 'Web & Reel website · Reply within 24h' },
      timestamp: new Date().toISOString()
    }]
  };

  try {
    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Discord responded ' + res.status);
    form.hidden = true;
    document.getElementById('formSuccess').hidden = false;
  } catch (err) {
    showError('Hmm — sending failed (network or ad-blocker). Please WhatsApp us or email hello@webandreel.com and mention this form.');
    submitBtn.querySelector('.btn-label').textContent = 'Try again →';
  } finally {
    submitBtn.classList.remove('loading');
    if (!form.hidden) submitBtn.querySelector('.btn-label').textContent = 'Send my project enquiry →';
  }
});

document.getElementById('sendAnother').addEventListener('click', () => {
  form.reset(); form.hidden = false;
  document.getElementById('formSuccess').hidden = true;
  selectedServices.clear();
  document.querySelectorAll('#serviceChips .chip.selected').forEach(c => c.classList.remove('selected'));
  submitBtn.querySelector('.btn-label').textContent = 'Send my project enquiry →';
});

/* ══════════ CURRENCY: INR for India, USD for the world ══════════ */
let currencyManual = false;
function setCurrency(c) {
  document.querySelectorAll('.price-val').forEach(el => { el.textContent = c === 'INR' ? el.dataset.inr : el.dataset.usd; });
  document.querySelectorAll('#currToggle button').forEach(b => b.classList.toggle('active', b.dataset.curr === c));
  document.querySelectorAll('#fBudget option[data-inr]').forEach(o => { o.textContent = c === 'INR' ? o.dataset.inr : o.dataset.usd; });
  const note = document.getElementById('currNote');
  if (note) note.textContent = c === 'INR'
    ? 'Showing prices in ₹ (INR) for clients in India — final fixed quote after your free audit.'
    : 'Showing prices in $ (USD) for international clients — final fixed quote after your free audit.';
}
document.querySelectorAll('#currToggle button').forEach(b => b.addEventListener('click', () => { currencyManual = true; setCurrency(b.dataset.curr); }));
try { if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Kolkata') setCurrency('INR'); } catch (e) {}
(async () => {
  try {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 3000);
    const r = await fetch('https://ipapi.co/json/', { signal: ctl.signal }); clearTimeout(to);
    const j = await r.json();
    if (!currencyManual && j && j.country_code) setCurrency(j.country_code === 'IN' ? 'INR' : 'USD');
  } catch (e) { /* timezone/default choice stands */ }
})();

/* ── footer year ── */
document.getElementById('year').textContent = new Date().getFullYear();
