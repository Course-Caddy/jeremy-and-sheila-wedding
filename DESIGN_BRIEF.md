# Design Brief — Sheila & Jeremy Wedding Website

## SOURCE OF TRUTH: the save-the-date card
`public/images/save-the-date.png` (1086×1448) is the couple's actual save-the-date (attached as an
image). The website must look like it came from the same designer, a continuation of this card.
Study it closely before designing:
- Ivory/cream cotton-paper card with a **thin gold hairline inset border**
- **Florals**: lush pink and cream/peach garden roses, small rosebuds, white baby's breath,
  sage/olive-green leaves, all in soft painterly realism. Clusters sit in the **top-right and
  bottom-left corners**, overlapping the border.
- **Deep olive/forest green** used for all text (approx #3D4A26 to #46522C). Not black or brown.
- Names in a flowing, high-contrast **copperplate script** ("Sheila & Jeremy"), with the
  **ampersand in gold**.
- Widely letter-spaced **classical Roman capitals** (Trajan/Cinzel-like) for "SAVE THE DATE",
  "PENDERMAN", "JUNE 5, 2027", "RALEIGH, NORTH CAROLINA".
- Short gold hairline rules above/below headings, and a small gold flourish/swash divider.
- Italic serif for "Formal invitation to follow."
- Accents: a **blush-pink satin ribbon** (bottom-right) and an **olive-green envelope** behind the card.

## The couple & event
- **Sheila Spence & Jeremy Penderman** (card styles it "Sheila & Jeremy / PENDERMAN")
- **Saturday, June 5, 2027 at 2:00 PM** (Eastern). Ceremony + reception at the same place.
- **The Grand Marquise Ballroom**, 205 New Fidelity Court, Garner, NC 27529 (Raleigh area; the card
  says "Raleigh, North Carolina", so use "Raleigh, North Carolina" in hero copy and the exact Garner address in venue details).
  The ballroom has marble columns and crystal chandeliers.
- ~130 guests. No photos yet: the design must feel complete without photography.
- All content constants in `src/lib/wedding.ts` (names, ISO date `2027-06-05T14:00:00-04:00`,
  venue, schedule, hotels, FAQ, meal options, `HONEYMOON_FUND_URL`, RSVP deadline placeholder
  `2027-04-24`). Schedule placeholders: 2:00 Ceremony, 2:45 Cocktail Hour, 4:00 Reception.

## Mood
Soft, romantic, glamorous, elegant and **quiet**: a garden-rose bouquet in a chandelier-lit marble
ballroom. Lots of breathing room. NOT a generic template, not rustic, not busy.

### Palette (derived from the card; sample the PNG to refine exact values)
- Ivory paper: #FBF6EC, #F6EFE2 (surfaces), white-ish highlight #FFFCF6
- Olive/forest green (text, primary): ~#3F4B28; deeper ~#2F3A1E for the one dark band
- Sage leaf: ~#8A9A6B (soft accents)
- Blush rose: ~#F1C6C3 / #E8A9A8; cream-peach rose ~#F6DCC4
- Satin ribbon pink: ~#EDB8AE
- Gold foil: gradient #B48A45 → #E7CF94 → #B48A45 (hairlines, ampersand, monogram, focus rings)

### Typography (via next/font/google)
- Script names: "Pinyon Script" (closest to the card's copperplate). Use only for names and the occasional single word.
- Spaced capitals: "Cinzel" (wide tracking, 0.3–0.4em) for labels and headings
- Body: "Cormorant Garamond" (regular & italic; italic for lines like "Formal invitation to follow.")
- Body text must be olive green on ivory with AA contrast; gold is for decoration only.

## Signature elements (what makes it feel custom)
1. **Real florals from the card.** Use `sips` (macOS, available in the shell) to crop the
   top-right and bottom-left floral clusters from `public/images/save-the-date.png` into
   `public/images/floral-top-right.png` and `public/images/floral-bottom-left.png`. Place them as
   corner flourishes on the hero and selected sections with `mix-blend-mode: multiply` on an
   ivory background that matches the card's paper, so the paper disappears and only the flowers
   remain. Fade their edges with CSS `mask-image` radial/linear gradients so no hard crop edges or
   stray border lines show. Subtle parallax / slow "breathing" scale on scroll. Do not crop or
   stretch the flowers awkwardly; check the crops by viewing them.
2. **The card itself as a hero moment.** Intro: an **olive-green envelope** with a gold wax-style
   "S & J" monogram seal; tap (or auto after ~2.5s) opens it and the save-the-date card slides up,
   then gracefully transitions into the live site hero. Plays once (localStorage), has a "Skip"
   button, and is skipped entirely under `prefers-reduced-motion`. The hero recreates the card's
   typography in live text (SAVE THE DATE → becomes the site: names, date, location, countdown)
   inside a thin gold inset border, with the floral corners.
3. **S & J monogram**: SVG, script letters with a gold ampersand, used in nav, dividers, footer seal and favicon.
4. **Gold hairline rules and swash dividers** exactly in the card's style between sections.
5. **Satin ribbon**: an SVG/CSS blush satin ribbon that softly flows along a section edge (e.g.,
   trailing from the hero into Our Story, or accenting the RSVP band), like the card's ribbon.
6. **Chandelier glints**: very faint, slow drifting warm light sparkles in the hero (low opacity).
7. **Paper texture**: faint cotton-paper grain (SVG noise) over ivory backgrounds.
8. **Countdown** in Cinzel spaced caps with gold hairlines: DAYS · HOURS · MINUTES.
9. **Venue illustration**: fine gold line-art SVG of a ballroom arch with columns and a chandelier
   (instead of a photo).

## Pages / sections
Single long page with a minimal sticky nav (monogram + links in small Cinzel caps; elegant
full-screen overlay menu on mobile), plus a dedicated `/rsvp` route.

1. **Hero**: card-style composition described above, plus an "RSVP" button (olive outline + gold hover).
2. **Our Story**: 2–3 short placeholder paragraphs and a pull-quote in italic Cormorant; works without photos.
3. **The Celebration**: date/time, schedule timeline (gold hairline vertical line with dots), venue
   name + address + "Get Directions" (Google Maps link), dress code placeholder "Formal attire".
4. **Travel & Stay**: hotel cards (thin gold border, ivory card):
   - SpringHill Suites by Marriott Raleigh Garner, 4108 Virtuous St, Garner, NC 27529 (closest, in Garner)
   - Tru by Hilton Raleigh Garner, Garner, NC
   - Raleigh Marriott Crabtree Valley, 4500 Marriott Dr, Raleigh, NC (about 12 mi)
   - Hilton Raleigh North Hills, Raleigh, NC
   Each: brand, name, area note, "Book" link placeholder, optional room-block code field.
   Airport: Raleigh-Durham International (RDU).
5. **Honeymoon Fund** (the registry): heartfelt copy plus 3 "experience" tiles (e.g., "Sunset
   Dinner", "Island Excursion", "Couples Spa Day") with fine line icons, and one "Contribute to our
   honeymoon" CTA linking to `HONEYMOON_FUND_URL`. No payment code.
6. **FAQ**: accordion (kids, parking, dress code, plus-ones, RSVP deadline, gifts).
7. **RSVP band**: the one dark moment, deep olive (#2F3A1E) with gold foil text and a floral corner, button to /rsvp.
8. **Footer**: monogram seal, "June 5, 2027 · Raleigh, North Carolina", hashtag placeholder "#PendermanForever".

### /rsvp page (visual + client form; backend will be wired separately)
Styled like a reply card (ivory card, gold inset border, florals in a corner). Open form, no guest lookup. Fields:
- Full name (required), email (required, used to match reminder emails), phone (optional)
- Attending? Two elegant selectable cards: "Joyfully Accepts" / "Regretfully Declines"
- If attending: Bringing a plus-one? (yes/no) → plus-one full name
- Meal choice for guest (and for plus-one), options from a constant array
  (placeholder: Filet Mignon, Herb-Roasted Chicken, Wild Mushroom Risotto (V))
- Dietary restrictions / allergies (textarea, for each attendee)
- Song request: "What song will get you on the dance floor?"
- Note to the couple (optional)
Submit `POST /api/rsvp` JSON. Create `src/app/api/rsvp/route.ts` as a stub that validates the
shape and returns `{ ok: true }`. Put the shared type and validation in `src/lib/rsvp.ts`.
Beautiful thank-you state with different copy for accept vs decline. Accessible labels, keyboard
support, clear inline validation, loading state on submit.

## Motion
Slow and graceful: fade-and-rise on scroll, 700–1000ms, easeOut, no bouncing. Florals can drift or
breathe very slightly. Everything honors `prefers-reduced-motion`.

## Technical constraints
- Next.js 16 App Router, TypeScript, Tailwind v4 (already scaffolded). Keep the `src/` layout.
  Read `node_modules/next/dist/docs/` if unsure about Next 16 APIs.
- `framer-motion` is installed. Do not install other packages (no network).
- Use `next/image` for raster images.
- Mobile-first (most guests will be on phones): must look beautiful at 375px and at 1440px.
- Accessibility: AA contrast for text, alt/aria labels, visible gold focus rings, semantic headings.
- Light theme only; remove the scaffold's dark-mode media query.
- `npm run lint` and `npx tsc --noEmit` must pass. `npm run build` may fail only if Google Fonts can't be downloaded offline; anything else must be fixed.
