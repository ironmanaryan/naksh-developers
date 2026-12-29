# Naqsh Heights — by Naqsh Developers, Karjat

Multi-page premium website for **Naqsh Heights** — 1 & 2 BHK residences, Patil Ali, Karjat
(opposite Hanuman Mandir, 2-minute walk from Karjat Railway Station).

Live: https://naksh-developers.vercel.app
Email: naqshdeveloperskarjat@gmail.com
Phones: 9867439449 · 7773941999 · 9028347799

## Pages (each nav item opens its own page)
- `index.html` — Home: hero with real building elevation, highlights, residences, amenities preview, Why Karjat, gallery preview, how-to-book steps
- `about.html` — About the developer, stats, values, brand lockup
- `residences.html` — 1 BHK / 2 BHK detail cards, comparison table, interiors
- `amenities.html` — 9 amenities with professional SVG icons + essentials
- `location.html` — location advantages, Google Map, Why Karjat (6 points)
- `gallery.html` — building elevation + property photos (Unsplash) with lightbox
- `faq.html` — FAQ accordion + direct call/email box
- `contact.html` — contact cards (call/email/address), map, enquiry form → WhatsApp

## Design
Brand palette from the logo: deep teal-green + brand orange on ivory, charcoal grey.
Fonts: Playfair Display (headings) · Inter (body) · Great Vibes (logo script tagline
"Curving the future"). Small sharp premium buttons, professional stroke SVG icons
(no emojis), mouse-shine hover, 3D tilt cards, scroll-reveal, animated counters.
Real building photo: `assets/building.jpg` (front elevation).

## Tech / Deploy
Plain HTML/CSS/JS, no build step. Pages are generated from a template script;
shared `style.css` / `script.js` across all pages. Pushes to `main` on GitHub
auto-deploy on Vercel. Manual: `vercel --prod`

Performance/mobile: all local images are WebP in `assets/`, Unsplash images use
responsive widths + `srcset` on the hero, fonts/images are preconnected, heavy
effects (cursor glow, parallax) are desktop-only, and `/assets/*` is served with
1-year immutable cache. Layout is fully responsive with a mobile call/WhatsApp bar.
