# Design spec: website upgrade

Companion to `UPGRADE_PLAN.md`. This is how the homepage and inner pages should look and move. Where the plan and this spec disagree, the plan wins.

**Reference:** Cela Remit (Figma frames, www.celaremit.com, and its Astro source at `~/Desktop/mabilla/cela_website`, read on 3 Dec 2026). Values marked *(code)* come from that source. We borrow its structure, rhythm and restraint. We do **not** borrow its navy/coral palette, fonts, illustrations, copy or layout pixel for pixel. Our palette stays wine/cream/terra.

---

## 1. What we take from Cela, and what we leave

| Take | Leave |
|---|---|
| Huge, tight 2–3 line hero headline, with one phrase in a softer tint ("to *smile about*.") | The navy-to-cyan radial glow and the dot-grid background |
| One live product object beside the headline (their rate widget; for us, a phone screenshot) | Two store badges as equal CTAs (we have one primary CTA plus a text link) |
| Pill eyebrow above every section heading ("How it Works", "Key feature") | Sparkle icons in eyebrows |
| Numbered steps: coloured media panel on top, white body below, "STEP 01" label in the accent colour | Alternating blue/pink panels (we alternate cream/blush, both from our palette) |
| A full-width media band ("See how easy…") between sections | The autoplay-looking glass play button |
| A dark feature section with numbered cards (01/02/03) for contrast mid-page | 3D shield/POS illustrations (we use real screenshots) |
| Ratings shown as social proof, then a carousel of reviews | Placeholder or invented reviews: we publish **only approved** testimonials |
| Closing CTA ("Ready to send more home?"), then a dense footer with legal/registration details | `href="#"` social and cookie links |
| Gentle fade-up reveals that run once | Long 800–900ms reveals (ours are shorter, see §6) |

---

## 2. Colour use

Tokens already exist in `src/app/globals.css`. This section says **where** each one goes.

| Role | Light | Dark | Rule |
|---|---|---|---|
| Page background | `brand-cream #FFF0E3` / `brand-warm #FAF0E6` | `brand-deep #240B16` | Alternate cream and warm between sections, like Cela's white/`#F3F6FF` rhythm |
| Contrast section (hero + "Why us") | `brand-base #2E0E1D` | `brand-deep` | Used **twice** on the homepage at most, as Cela uses navy |
| Primary action | `brand-terra #D53000` bg, white text | same | **Only** "Get a custom quote" buttons. Nothing else is terra-filled |
| Accent text (step labels, links, eyebrow dot) | `terra-ink #C42C00` | `#FF6A3D` | Meets 4.5:1 on cream and on deep |
| Headline tint phrase | `brand-blush #F0C8B0` on dark | same | Our version of Cela's lavender "smile about." |
| Body text | `brand-base` | `brand-cream` | Never `brand-muted` for paragraphs; muted is for helper text ≥14px only |
| Borders | `brand-border #EAD3C4` | `brand-border-dark #4A2033` | 1px |
| Step media panels | alternate `brand-blush` / `brand-mint #E1F5EE` | `brand-wine` | |
| Success / positive | `brand-teal #1D9E75` | same | Form success, "Approved" tags |

Remove from the marketing site: `dev-cyan`, `dev-violet`, `dev-emerald`, `dev-amber` (the "technical" look the plan drops).

No gradients except **one** soft radial glow behind the hero phone (terra → transparent at 12% opacity). It stays static.

---

## 3. Typography

Cela pairs Manrope (display) with Poppins (body). We use the plan's pair:

- **Display:** Cabinet Grotesk 700/800 (Fontshare, same CDN as Satoshi). Tight and geometric like Manrope, with more character. Alternative if it feels too loud: Satoshi 900 only.
- **Body/UI:** Satoshi 400/500/700.
- No monospace anywhere on marketing pages.

| Token | Size (mobile → desktop) | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `display` | 40 → 64px | 1.02 | -0.03em | Display 800 | Hero headline only |
| `h1` | 32 → 44px | 1.1 | -0.025em | Display 700 | Section headings (Cela uses 34/44) |
| `h2` | 24 → 28px | 1.2 | -0.015em | Display 700 | Step and offer titles |
| `h3` | 20px | 1.3 | 0 | Satoshi 700 | Card titles, FAQ questions |
| `lead` | 18 → 20px | 1.6 | 0 | Satoshi 400 | Hero and section intro lines |
| `body` | 17px | 1.65 | 0 | Satoshi 400 | Default (Cela uses 17px) |
| `small` | 14–15px | 1.5 | 0 | Satoshi 500 | Helper text, footer |
| `label` | 13px | 1 | 0.14em, uppercase | Satoshi 700 | "STEP 01" only (Cela: `tracking-[0.14em]`) |
| `eyebrow` | 14px | 1 | 0 | Satoshi 500 | Pill above headings, sentence case |

Measure: headings max 16ch for the hero and 22ch for sections. Paragraphs max 60ch.

---

## 4. Spacing, layout, radius

- **Container:** `max-w-[1200px]`, `px-5` mobile / `px-8` desktop (same as Cela's 1200).
- **Section padding:** `py-20 lg:py-28` everywhere, no exceptions (Cela: `py-20 lg:py-24/28`).
- **Heading block → content:** 48px. Eyebrow → heading: 16px. Heading → lead: 16px.
- **Grid gaps:** 24px for cards, 40px for two-column split layouts.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 112.

**Radius scale:** use these four values only.

| Token | Value | Use |
|---|---|---|
| `r-sm` | 6px | Inputs, small tags |
| `r-md` | 10px | Buttons |
| `r-lg` | 20px | Cards, step panels, screenshots |
| `r-xl` | 28px | Full-bleed media band, closing CTA panel |
| pill | 9999px | Eyebrow pills and badges only |

Cela mixes 10/20/22/28px plus 2xl/xl/lg/md. We take 10/20/28 and drop the rest.

Shadows: one only, `0 12px 32px -12px rgb(46 14 29 / 0.18)`, used on the hero phone and on card hover. No glows.

---

## 5. Section patterns (homepage order from the plan)

### 5.1 Nav
- Logo on the left. Work, Packages, About, Contact on the right, then a **"Get a quote"** button in terra.
- Fixed, 72px. On pages with a dark hero it starts **transparent** and turns solid `brand-base/92` with a soft shadow once scrolled past 8px, using a 300ms background transition *(code: `SiteNav.astro`, `is-over-hero` → `is-scrolled`)*. Pages without a dark hero start solid.
- Nav links: 15px. Hover shows a 2px terra underline offset 8px, and the current page keeps it *(code: `decoration-coral-500 underline-offset-8`)*.
- Mobile: a menu button (44×44, `aria-label="Open menu"`) opens a full-height sheet that closes on Escape.

### 5.2 Hero (dark, `brand-base`)
- Two columns at ≥1024px: 7/12 text, 5/12 phone. Stacked on mobile with the phone **below** the CTAs.
- Headline in 2–3 lines with the last phrase in blush. Example: *"Your business, online. Looking as good as it really is."*
- One lead line (max 2 lines).
- CTAs: **"Get a custom quote"** (terra, primary) and **"View our work →"** (text link in cream, underline on hover).
- One real phone screenshot (CraftyCottage storefront), 320px wide, `r-xl`, with the single shadow. Cela's rate widget does the same job: it shows the product working.
- Under the CTAs, one trust line in `small`: "Replies within 24 hours · No obligation".
- Removed: badge, stat cards, project switcher, tilt, glow blobs, canvas, cursor.

### 5.3 Offers (light)
- Eyebrow "What we build". Heading in h1.
- Three blocks: Online store, Business website, Web & mobile apps. Each has a screenshot (16:10, `r-lg`), an h2 outcome title (e.g. "Take orders while you sleep"), 2 lines of body, and a "What's included" text link to /packages.
- No prices. No "Feature 1" placeholders.

### 5.4 How it works (warm): straight from Cela's step cards
- Eyebrow "How it works". Heading: "From first message to live site in 3 steps".
- Three cards: media panel on top (blush/mint alternating, 280px tall, screenshot cropped at the bottom edge like Cela's phones), white body below with `label` "STEP 01" in terra-ink, an h2 title and 2 lines of body.
  1. Tell us about your business
  2. Get a plan and quote within 24 hours
  3. We build, you approve, we launch
- Card *(code: `HowItWorks.astro`)*: `r-lg`, white, `shadow-card` + 1px ring. On hover the card lifts 4px **and** the screenshot inside rises a further 8px over 500ms, so the phone appears to slide up out of its panel. The screenshot is taller than its panel (330px image in a 300px panel, `overflow-hidden`), which creates the cropped-phone look.
- Mobile: stacked. No horizontal scroll.

### 5.5 Selected work (light)
- Eyebrow "Our work". Grid: 2 columns at ≥768px, 3 at ≥1200px.
- Card: screenshot (4:3, `r-lg`), business type tag (pill), project name in h3, and a one-line result.
- Order: CraftyCottage, She's & Hers, Project Catalogue, Graffy Tea, Bextery Bites, TechCompass.
- Hover: image lifts 4px and gains the shadow (Cela: `hover:-translate-y-1`, 300ms).

### 5.6 Testimonials (dark contrast section, Cela's "Don't just take our word for it")
- Heading: "What our clients say".
- Carousel: 3 visible at ≥768px, 1 on mobile, with prev/next buttons (44×44, disabled at the ends), dots and an "n / total" counter. This matches Cela's `[data-reviews]` script.
- **Render only entries with `placeholder: false`.** If fewer than 3 are approved, show a single large quote instead of a carousel (only CraftyCottage today).

### 5.7 Experience strip (warm, compact `py-12`)
- One line: "Before the studio, we built platforms for" followed by the NHC UK and Celergate logos and "(at Mabilla Group)". Logos in greyscale at 60% opacity.

### 5.8 FAQ (light)
- Five questions in a native `<details>` accordion with 1px dividers, an h3 for each question and a plus/minus icon. Max width 720px, centred.

### 5.9 Closing CTA (shared component, on every page)
- Panel `r-xl`, `brand-base` background, inside the container (not full bleed), `min-h-[520px]` at desktop. Text block max 480px on the left. The right half holds a screenshot collage masked with `linear-gradient(90deg, transparent, #000 18%)` so it fades into the panel *(code: `CallToAction.astro`)*.
- Heading here is the one place besides the hero where the display size reaches 60px (Cela: `lg:text-[60px]`).
- h1: "Ready to bring your business online?" One lead line: "Tell us about your business. We reply within 24 hours with a plan and quote, no obligation."
- One terra button, "Get a custom quote", plus a WhatsApp text link.

### 5.10 Footer (dark)
- Columns: brand + one-line description; Explore (Work, Packages, How it works); Studio (About, Contact); Legal (Privacy, Terms).
- Trust row: business registration details (if registered), email, WhatsApp, location. This plays the role of Cela's FCA/Companies House line.
- Socials only where the profile actually exists. **No `href="#"`.**
- `© 2026 …`

---

## 6. Motion

Cela uses AOS: `fade-up`, `once: true`, `offset: 60`, `duration: 800`, `ease-out-cubic`, staggered 0/100/200ms. Hovers are `transition 300ms ease` with `translateY(-4px)`. Its modal opens with a 160ms ease-out.

Ours copies the pattern but is faster, follows the CLAUDE.md 120–220ms rule for UI, and uses the Framer Motion we already ship (no AOS):

| Motion | Spec |
|---|---|
| Section reveal | opacity 0→1, y 16px→0, **400ms**, `cubic-bezier(0.22, 1, 0.36, 1)`, runs once when 15% is visible |
| Stagger | 80ms between siblings, max 3 staggered items |
| Card hover | translateY(-4px) + shadow, **200ms** ease-out |
| Button hover/press | bg shade 150ms; press scale 0.98 |
| Modal/sheet in | 160ms ease-out fade + 8px rise; Escape closes |
| Carousel slide | transform 300ms ease-out |
| Hero | Headline fades up; phone fades in from the right 16px with a 150ms delay (Cela: `fade-up` / `fade-left` + `delay 150`). Nothing loops |
| Nav background | 300ms ease when it turns solid on scroll |
| Dropdown/menu | opacity + scale 0.95→1, origin top-right, 150ms; chevron rotates 180° |
| Step screenshot | extra -8px on card hover, 500ms (the one slow transition, it reads as a glide) |

`prefers-reduced-motion: reduce`: no transforms, opacity only at 0ms, and the carousel jumps instead of sliding. Cela also sets `animation:none` here.

Banned: CustomCursor, InteractiveCanvas, Marquee, 3D tilt, parallax, looping glows.

---

### What Cela's code does that we skip
- Infinite keyframe animations in `tailwind.config.mjs` (`scales`, `cir5`, `ping2`): looping pulses break our no-loop rule.
- Feature cards rendered as flat exported images with the text in `sr-only`. Ours stay real HTML text.
- Glass play button and backdrop blurs on the demo video.
- Live data widget in the hero. Our equivalent is a static screenshot; there's no data to fetch.

## 7. Components and states

**Button (primary):** 48px tall, `px-6`, `r-md`, Satoshi 700 16px.
Default terra / hover `#B82A00` / focus `ring-2 ring-terra-ink ring-offset-2` / pressed scale .98 / loading spinner + "Sending…" + disabled / disabled 40% opacity, `cursor-not-allowed`.
**Secondary:** text link with an arrow and underline on hover. Never a second filled button in the same block.

**Dialog (quote form, image lightbox):** native `<dialog>` + `showModal()` as Cela does, which gives Escape-to-close and focus trapping for free. Close button 44×44, top-right; clicking the backdrop closes it.

**Eyebrow pill:** `r-pill`, 1px border, `px-4 py-1.5`, 14px. Light: white bg. Dark: `white/5` bg + `border-dark`.

**Contact form:** inline validation on blur, `aria-invalid` + `aria-describedby`, data kept on error, success toast, WhatsApp fallback link.

**Images:** every screenshot through `next/image` with explicit width/height, `r-lg`, and alt text describing the screen ("CraftyCottage product page on mobile").

---

## 8. Acceptance checks
- One-screen test: at 1440×900 and 390×844, headline + primary CTA + phone are visible without scrolling.
- Exactly one terra-filled button per section.
- No horizontal overflow at 320px. Dark mode checked on every section.
- `npm run quality-gate` passes. No `href="#"`. No unapproved testimonial rendered.
- Lighthouse: CLS < 0.05, LCP image is the hero phone, preloaded.
