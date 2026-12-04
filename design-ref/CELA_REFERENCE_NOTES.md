# Design spec: lessons from the Cela Remit design, applied to our brand

Source studied: the built Cela site (/Users/granjefe/Desktop/mabilla/cela_website), which implements the Figma file.
The Figma file itself could not be read (connected account has no edit access). Inspiration only: our palette, voice and content.

## The system behind the "premium" feel
| Pattern in Cela | Why it works | Our version |
|---|---|---|
| One font family (Manrope), bold headlines with tight tracking (-0.025em), leading 1.1 | Consistent and calm, no font noise | One sans for everything (Satoshi or Manrope). Drop the Syne + serif-italic + mono mix on marketing pages |
| Hero h1: 36px mobile, 58-68px desktop, 3 short lines, one coloured phrase | Readable in 2 seconds | Same scale, 3 short lines, one terra phrase |
| Hero sub: 18px, 80% opacity, max 480px wide | Short line length = easy reading | Same |
| Section h2: 30 / 36 / 44px, centred, with a small pill label above | Every section starts the same way, so the page feels designed as one | Small pill label ("How it works", "Our work", "Clients") + 44px h2 |
| Body text 15-17px, leading-relaxed, ink not grey | Legible for everyone | Body 16-17px, dark ink, no faded text |
| Container 1200px, section padding 80px mobile / 112px desktop | Generous, consistent rhythm | Same values everywhere |
| Sections alternate full-bleed backgrounds: dark hero, light tint, dark features, soft pink reviews | Clear chapters without dividers or borders | Plum hero, cream section, plum section, warm blush section, plum closing CTA |
| One dark brand colour + one accent (navy + coral), accent only on small things (step labels, arrow chip, active states) | Accent stays special | Plum (#2E0E1D) + terra (#D53000). Terra only for CTAs, step numbers, highlights |
| Cards: radius 20-22px, white, soft navy-tinted shadow, 1px 5% ring, lift 4px on hover | Soft, tactile, not boxy | Radius 20px, plum-tinted shadow `0 10px 30px -12px rgba(46,14,29,.18)`, ring black/5 |
| Step cards: tinted image area on top (300px), then "STEP 01" small caps in accent, title 20px, 15px description | Picture explains, text confirms | Same structure; images = custom visuals of each moment (chat, review, launch) |
| Hero right side: a real, working product card (rate calculator) | Shows the outcome before asking | A "what you get" card: phone mock of a finished client store + 3 outcome lines + "Get a custom quote" |
| CTA button: dark pill with label + small accent square holding an arrow | Distinctive, recognisable, one per section | Plum button + terra arrow chip; label "Get a custom quote" |
| Reviews: centred heading, rating chips, carousel of 3 white cards, initials avatars, accent border on active | Social proof feels real and lively | Same layout with our client quotes; business name under the person |
| Hero background: navy with soft glow, dot grid, grain | Depth without clutter, confined to the hero | One subtle plum glow + grain in hero only; remove glows elsewhere |
| Motion: fade-up on scroll, staggered 100-120ms | Calm | Keep fade-up only, respect reduced motion; remove cursor, canvas, tilt, marquee |

## Tokens to adopt
- Type: h1 36/58/68, h2 30/36/44, h3 20, body 16-17, small 13, label 12 uppercase tracking 0.14em.
- Radius: 12 (inputs, chips), 20 (cards), pill (buttons, labels).
- Spacing: section py-20 / lg:py-28, gap 24-28 in grids, mt-14 between heading and grid.
- Colour: plum #2E0E1D (dark sections, text), terra #D53000 (accent, text uses #C42C00), cream #FFF0E3 (light section), blush #FDF1EC (reviews), white cards.

## Not copying
Cela's copy, rate card, app store badges, QR dialog, navy/coral palette, phone screenshots and illustrations.
