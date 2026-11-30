# Design Brief — Sheila & Jeremy Wedding Website

## The couple & event
- **Sheila Spence & Jeremy Penderman**
- Ceremony + reception, same location: **The Grand Marquise Ballroom**, 205 New Fidelity Court, Garner, NC 27529
  (ballroom with marble columns and crystal chandeliers)
- ~130 guests. One event (no weekend schedule).
- **Date: TBD** — use a single constant `WEDDING_DATE` in `src/lib/wedding.ts` with a placeholder
  (`2027-06-12T16:00:00-04:00`) and display placeholder text that's obviously replaceable. All
  event content (names, date, venue, hotels, FAQ) lives in that one file.
- No photos yet. The design must look complete and luxurious **without photography** —
  rely on typography, texture, ornament, light and motion.

## Mood: soft, glamorous, elegant, quiet
Think: candlelight on champagne silk, crystal chandelier light, a heavy letterpress card
with a gold-foil monogram. Quiet confidence — generous whitespace, slow, graceful motion.
NOT: rustic, boho, kraft paper, neon, busy florals, stock clip-art, generic template look.

### Palette (refine but stay in this family)
- Ivory / pearl backgrounds (#FBF7F1, #F5EEE4)
- Blush / soft rose (#E9D3CC, #D8B4A8)
- Champagne gold accents (#C9A96E, with a subtle gradient for "foil": #B8935A → #E6CE9A → #B8935A)
- Deep text: warm espresso/mauve-gray (#3E3236), never pure black
- Optional deep accent for one or two moments: midnight plum (#2E2330)

### Typography
- Display: a refined high-contrast serif (e.g., "Cormorant Garamond" or "Bodoni Moda") via `next/font/google`
- Script accent used sparingly for names only (e.g., "Pinyon Script" or "Great Vibes")
- Body/UI: an elegant, airy sans or small-caps serif (e.g., "Jost" light, or Cormorant SC for labels), wide letter-spacing on small caps labels
- Avoid the generic "script + Montserrat" template pairing.

## Signature elements (this is what makes it feel custom)
1. **S & J monogram** — custom SVG monogram (interlocking/stacked S J with ampersand), gold foil
   gradient, used as the site mark, favicon-ready, section dividers, and footer seal.
2. **Envelope / card reveal intro** — first visit: an ivory envelope with a gold wax-style monogram
   seal; on click/tap (or after ~2.5s) it opens and the "card" rises into the hero. Remember in
   localStorage so it plays once. Must respect `prefers-reduced-motion` (skip straight to content)
   and have a "skip" affordance.
3. **Chandelier light** — subtle, slow-drifting soft light/bokeh glints (CSS/canvas, very low
   opacity) in the hero evoking crystal chandeliers. Tasteful, not glittery.
4. **Paper texture** — faint linen/cotton-paper grain overlay (SVG noise) across backgrounds.
5. **Ornamental dividers** — thin gold hairlines with a small centered diamond/monogram.
6. **Countdown** styled like engraved card text (days · hours · minutes), small caps.
7. **Illustrated venue moment** — a line-art SVG of a ballroom arch/columns with a chandelier,
   used in the Venue section instead of a photo.

## Pages / sections
Single long page with smooth-scrolling anchor nav (sticky, minimal, monogram at center or left;
collapses to an elegant overlay menu on mobile), plus a dedicated `/rsvp` route.

1. **Hero** — "Sheila Spence & Jeremy Penderman", "are getting married", date, "Garner, North Carolina", countdown, RSVP button.
2. **Our Story** — short placeholder copy (2–3 paragraphs) with a pull-quote; layout works without photos.
3. **The Celebration** — ceremony & reception at the Grand Marquise Ballroom; time placeholders
   (ceremony / cocktail hour / reception), address, "Get directions" (Google Maps link), dress code placeholder ("Black tie optional").
4. **Travel & Stay** — hotel cards:
   - SpringHill Suites by Marriott Raleigh Garner — 4108 Virtuous St, Garner, NC 27529 (in Garner)
   - Tru by Hilton Raleigh Garner — Garner, NC
   - Raleigh Marriott Crabtree Valley — 4500 Marriott Dr, Raleigh, NC (~12 mi)
   - Hilton Raleigh North Hills — Raleigh, NC
   Each card: name, brand, distance note, "Book" link placeholder, optional "Room block code" field. Plus nearest airport: Raleigh-Durham (RDU).
5. **Honeymoon Fund** (registry) — elegant section explaining the honeymoon fund with a few
   "experience" tiles (e.g., "Sunset dinner", "Excursion", "Spa day") and a single "Contribute" CTA
   linking to an external URL constant (`HONEYMOON_FUND_URL`). No payment code.
6. **FAQ** — accordion: kids, parking, dress code, plus-ones, RSVP deadline.
7. **RSVP CTA band** — deep plum moment with gold foil text, button to /rsvp.
8. **Footer** — monogram seal, "#SheilaAndJeremy" placeholder hashtag, date.

### /rsvp page (visual + client-side form only; I will wire the backend)
Open form (no guest-list lookup). Fields:
- Full name (required), email (required), phone (optional)
- Attending? (Joyfully accepts / Regretfully declines) — styled as two elegant cards
- If attending: Plus-one? (yes/no) → plus-one full name
- Meal choice for guest (and plus-one if any): options from a constant array (placeholder: Filet Mignon, Herb-Roasted Chicken, Wild Mushroom Risotto (V))
- Dietary restrictions / allergies (textarea)
- Song request ("What song will get you on the dance floor?")
- Note to the couple (optional)
Submit to `POST /api/rsvp` with JSON — create the route as a stub that validates and returns
`{ ok: true }` (I'll implement storage). Show a beautiful thank-you state (different copy for
accept vs decline). Accessible labels, keyboard friendly, clear validation messages.

## Motion
Slow and graceful: fade-and-rise on scroll (IntersectionObserver or framer-motion), 600–900ms,
easeOut. No bouncing. Everything honors `prefers-reduced-motion`.

## Technical constraints
- Next.js 16 App Router, TypeScript, Tailwind v4 (already scaffolded in this repo). Keep `src/` layout.
- `framer-motion` is allowed; avoid other heavy dependencies.
- All content constants in `src/lib/wedding.ts`.
- Mobile-first: most guests will open this from a phone. Test layouts at 375px and 1440px.
- Accessibility: contrast AA for body text (gold is for accents, not body copy), alt/aria labels, focus styles in gold.
- Must pass `npm run build` and `npm run lint` with no errors.
- Light theme only (it's a printed-card aesthetic); don't add a dark mode.
