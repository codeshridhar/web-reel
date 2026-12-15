# Web & Reel — Agency Website

**Tagline:** Websites that rank. Reels that convert.
**Stack:** Pure HTML + CSS + JavaScript. No build step, no dependencies — perfect for GitHub Pages.

---

## 🎨 Brand kit (already applied across the site)

| Item | Value |
|---|---|
| Name | **Web & Reel** |
| Domain to buy | `webandreel.com` (verified unregistered via Verisign registry on build date — re-check before buying) |
| Handles to claim free | `@webandreel` on Instagram, LinkedIn, YouTube, X, TikTok |
| Colors | Paper `#F6F3EC` · Ink `#14120F` · Tangelo `#FF5310` |
| Fonts | Fraunces (headlines) · Archivo (body) · Space Mono (labels) |
| Logo files | `assets/logo.svg` (dark), `assets/logo-light.svg` (for dark backgrounds), `assets/logo-mark.svg`, `assets/favicon.svg` |

## 📁 Files

```
index.html      → the whole website (one page)
styles.css      → design system
script.js       → interactions + Discord lead delivery
assets/         → logo, favicon, social-share cover (og-cover.png)
.nojekyll       → tells GitHub Pages to serve files as-is (no Jekyll build)
```

## 👀 Preview locally

Open `index.html` in a browser — or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## 🚀 Publish free on GitHub Pages

The site files live at the **root** of this repository (`index.html`, `styles.css`, `script.js`, `assets/`), so publishing is a one-time switch:

1. Repo **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch**
2. Branch: **`main`**, folder: **`/ (root)`** → **Save**
3. In ~1 minute the site is live at **https://codeshridhar.github.io/web-reel/**

Every future push to `main` re-publishes automatically.

**Link previews:** `index.html` contains absolute URLs pointing at `https://codeshridhar.github.io/web-reel/` (Open Graph image, canonical, etc.) so WhatsApp / LinkedIn / X show the branded preview card (`assets/og-cover.png`, 1200×630). If you later switch to a custom domain, search-and-replace `https://codeshridhar.github.io/web-reel/` in `index.html`.

**Later, with your custom domain:** buy `webandreel.com` (Cloudflare Registrar or Namecheap are cheapest) → GitHub repo **Settings → Pages → Custom domain** → enter the domain and add the DNS records GitHub shows you. Then update the absolute URLs in `index.html` and switch `hello@webandreel.com` links to a real mailbox (Google Workspace or Zoho free tier).

## 📩 How leads reach your Discord

The contact form posts directly to your Discord webhook (already wired in `script.js`, search `DISCORD_WEBHOOK_URL`). Every submission arrives as a formatted card in your channel with name, business type, services, budget, message and how they want to be contacted.

- **Change channel later:** Discord → channel → Edit Channel → Integrations → Webhooks → copy URL → replace the value of `DISCORD_WEBHOOK_URL` in `script.js`.
- **If spam ever appears:** delete that webhook (1 click), create a new one, paste the new URL. Keep the leads channel private.

## ✏️ Things to personalise when ready

Search-and-replace in the files:

1. **WhatsApp number** — `15550001234` is a placeholder (appears in `index.html`, twice). Replace with your real number in international format.
2. **Social links** — the `IG / IN / YT / X` buttons in the contact section point to `#`; paste your profile URLs.
3. **Stats & testimonials** — hero numbers, case-study results and client quotes are realistic launch placeholders. Swap in your real client results as you win them.
4. **Pricing** — adjust the three tiers in the Pricing section of `index.html` to your market.
5. **Email** — `hello@webandreel.com` becomes real once you buy the domain.

## ✅ Lead-gen features built in

- Industry hub with **10 industries** (Dentists, Doctors & Clinics, Real Estate, Restaurants, Salons, Fitness, Lawyers, Hotels, Home Services, E-commerce) — every visitor sees problems, deliverables, a first-30-days playbook and results written for *their* business, with custom SVG icons (no emojis).
- **Smart pricing currency:** auto-detects the visitor's country (India → ₹, rest of world → $) with a manual ₹/$ switcher in the Pricing section; the contact form's budget options adapt too. To change prices, edit the `data-inr` / `data-usd` values in `index.html`.
- Before/After redesign slider, animated stats, testimonial slider, FAQ accordion.
- Anti-spam honeypot + validation on the form; instant success screen; WhatsApp/email fallbacks.
- SEO-ready: meta tags, Open Graph, schema.org JSON-LD, semantic HTML.
