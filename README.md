# नक्ष डेव्हलपर्स — Naksh Developers, Karjat

Professional real-estate website for **Naksh Developers** — 1 BHK & 2 BHK flats at Patil Aali, Karjat (in front of Hanuman Mandir, 2-min walk from Karjat Railway Station).

## Sections
- Hero with parallax, mouse-spotlight shine & floating info cards
- About + animated stats
- 1 BHK / 2 BHK cards (hover shine + 3D tilt)
- Amenities, Gallery (lightbox), Location (Google Maps embed)
- FAQ accordion, Enquiry form → opens WhatsApp (9867439449) with prefilled message
- Click-to-call: 9867439449 · 7773941999 · 9028347799

## Tech
Plain HTML / CSS / JS — no build step. Fonts: Baloo 2 + Mukta (Devanagari), Fraunces + Manrope.
Effects: cursor-follow glow, card mouse-shine sweep, 3D tilt, scroll-reveal, counters, marquee.

## Run locally
```bash
npx serve .
# or just open index.html
```

## Deploy (Vercel)
```bash
vercel --prod
```
Every push to `main` on GitHub auto-deploys if the repo is connected in Vercel.
