# Emollient Esthetics — Website

A multi-page, animated brand website for **Emollient Esthetics Inc** (Coral Springs, FL).
Built as a fast, dependency-free static site (HTML + CSS + vanilla JS) styled to match the
brand logo: **sage green (`#829379`)** + **gold (`#c29b2e`)** on a soft cream palette.

## Pages
- `index.html` — Home (hero, promise, pillars, service preview, stats, VIP membership, testimonials, CTA)
- `about.html` — Brand story, philosophy & studio gallery
- `services.html` — Full service menu & pricing (scraped from the live booking system) with category nav
- `booking.html` — Custom multi-step booking system (service → date/time → details → confirm) + financing + policies
- `products.html` — Skincare shop (Cleanse, Treat, Hydrate, Protect, Lucente collection)
- `contact.html` — Location, Google Map, hours & contact form

## Brand
- Fonts: Cormorant Garamond (display) + Jost (sans) via Google Fonts
- Colors & components: `assets/css/style.css`
- Interactions (scroll reveal, counters, mobile nav): `assets/js/main.js`
- Images: `assets/img/` (logo + owner/treatment photography)

## Run locally
No build step required. From this folder:

```bash
python3 -m http.server 5500
```

Then open http://localhost:5500

## Notes
- The booking page now uses a **fully custom, branded reservation flow** (`assets/js/booking.js`) —
  no third-party scheduler. It is front-end only: selections build a reservation + 50% deposit summary
  and finish on a confirmation screen. Wire `submitBooking()` to your backend / email / payment provider
  to make it transactional. Service catalog & prices were pulled from the live booking system.
- Product names/prices on the Shop page are representative placeholders styled for the brand —
  swap in the real retail catalog and product photos when available.
- Studio hours on the Contact page are placeholders; update to the official hours.
