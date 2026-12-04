# Website upgrade plan (agreed so far)

Goal: the company site is both a portfolio and a storefront. It should feel premium, read easily for non-technical visitors, and put our offers up front.

## Design reference
- Cela Remit landing page (design inspiration only, NOT a copy):
  https://www.figma.com/proto/QhDVpO37WUTne2XDGAsH7a/Cela-Remit-Landing-Page?page-id=0%3A1&node-id=32-23469&starting-point-node-id=32%3A23469
- Take from it: calm layout, strong type, generous whitespace, real product screenshots, one clear action per section, numbered steps, repeated closing CTA, trust details in footer.
- Next step: read the Figma frames (or PNGs in design-ref/) and write a design spec (type scale, spacing, colour use, section patterns).

## Problems with the current site
1. Hero overloaded: badge, long headline, 3 stat cards, 2 CTAs, 4-tab project switcher with 3D tilt, glow blobs.
2. Technical copy (monospace labels, "STUDIO // EST. 2025", "Sovereign Digital Payments"), hard for non-tech readers.
3. Offers hidden behind /pricing.
4. Hero leads with Mabilla Group employer work (NHC, Celergate), which reads as "not for small businesses".
5. Too many effects: CustomCursor, InteractiveCanvas, CommandPalette, Marquee, glows, tilt.
6. No live testimonials (all placeholders).

## Decisions
- NO prices on the site. All work is custom-quoted.
- "Show the result first" = outcome-led offer blocks with real screenshots, before/after on case studies, and a clear quote process ("Tell us about your business, we reply within 24 hours with a plan and quote, no obligation"). One CTA: "Get a custom quote".
- Remove the existing ₦5,000/month storefront price; /pricing becomes /packages or "How we work" (inclusions, timelines, quote steps).
- Client studio work leads; Mabilla work moves to a single "experience" strip.

## Homepage order
1. Hero: one headline, one supporting line, "Get a custom quote" + "View our work", one real phone screenshot.
2. Offers (outcome-led, no prices): Online store, Business website, Web & mobile apps.
3. How it works: Step 01-03, each with a custom visual of that moment (NOT client project screenshots, those belong only in Selected work):
   - 01 Tell us about your business: chat mock-up on a phone.
   - 02 We design, you review: design draft with feedback notes.
   - 03 Launch and get customers: live site with a "New order received" notification.
4. Selected work: CraftyCottage, She's & Hers, Project Catalogue, Graffy Tea, Bextery Bites, TechCompass.
5. Testimonials.
6. Experience strip: NHC UK and Celergate (built at Mabilla Group).
7. FAQ (5 plain questions).
8. Closing CTA (repeated on every page).

## Other pages
- /work: filter by business type, one case-study page per project (problem, what we built, result, quote).
- /studio: founder photo, purpose, 3 numbered values.
- /contact: short form + WhatsApp, inline validation, loading state.
- Nav: Work, Packages, About, Contact + "Get a quote".

## Foundation
- One accent colour (terra) for actions, two fonts (display + Satoshi), body 17-18px, consistent section padding, one radius scale, plain-English copy everywhere.
- Polish: image dimensions, gentle reduced-motion-safe fades, `npm run quality-gate`, 320px + dark mode checks, no "#" footer links.

## Testimonials
Real (approved to use):
- CraftyCottage: "I just recorded my first order on the website and it's so seamless. Thank you."

Drafts to SEND TO CLIENTS FOR APPROVAL (keep `placeholder: true` until confirmed, never publish unapproved):
- She's & Hers: "Our customers can now browse everything before they message us on WhatsApp. Orders come in clearer and faster, and the site looks like the brand we've built."
- Project Catalogue: "Buyers abroad now see our properties properly before they call. The site loads quickly and feels as premium as the homes we build."
- TechCompass: "Students understand our programmes from the website alone, and enquiries arrive already knowing what they want."
- Graffy Tea: "Our products finally look as good online as they do in the cup. Customers order without having to ask a dozen questions first."
- Bextery Bites: "People see the menu and prices and order straight away. It saves us hours of replying to messages every week."

## Order of work
Phase 2 (homepage) first, then foundation, inner pages, polish.
