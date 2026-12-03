// Copy and settings for the marketing site. Project details live in ./projects.ts.
// Rules: plain English, no prices (all work is custom-quoted), nothing invented.

export const contact = {
  email: 'granjefetech@gmail.com',
  whatsappNumber: '2349061770885',
  whatsappDisplay: '+234 906 177 0885',
  responseTime: 'within 24 hours',
  businessName: 'Gran Jefe Solutions',
  registration: 'BN 9529101',
  location: 'Ibadan, Nigeria. Working with clients worldwide.',
}

export const whatsappLink = (text = 'Hi Gran Jefe Studio, I would like a quote for my business.') =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`

export const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/packages', label: 'Packages' },
  { href: '/studio', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export const primaryCta = { href: '/contact', label: 'Get a custom quote' }

// Hero switcher: each business type shows a real site we built for that kind of business
export const showcase = [
  { key: 'fashion', label: 'Fashion & bags', projectId: 'craftycottage', caption: 'Online store with custom orders and order tracking' },
  { key: 'beauty', label: 'Beauty', projectId: 'shesandhers', caption: 'Browse the full range, then order on WhatsApp' },
  { key: 'food', label: 'Food', projectId: 'bexterybites', caption: 'Cakes, pastries and catering, ordered online' },
  { key: 'property', label: 'Property', projectId: 'projectcatalogue', caption: 'Luxury homes presented to buyers at home and abroad' },
  { key: 'education', label: 'Education', projectId: 'techcompass_landing', caption: 'Programmes explained clearly, enrolment built in' },
] as const

export const offers = [
  {
    key: 'store',
    title: 'Take orders while you sleep',
    kind: 'Online store',
    body: 'Your products, prices and stock in one place. Customers browse, pay by card or transfer, and track their order without messaging you.',
    projectId: 'craftycottage',
    includes: ['Product catalogue with photos and variants', 'Card or bank transfer checkout', 'Order tracking for customers', 'Simple admin to manage stock and orders'],
    timeline: 'Typically live in 3 to 5 business days',
  },
  {
    key: 'website',
    title: 'Look as good online as you are',
    kind: 'Business website',
    body: 'A fast, polished site that explains what you do, shows your best work and turns visitors into enquiries.',
    projectId: 'projectcatalogue',
    includes: ['Pages for services, gallery and contact', 'Enquiry form and WhatsApp button', 'Set up to be found on Google', 'Works beautifully on phones'],
    timeline: 'Rebuilds of an existing site in about 7 business days',
  },
  {
    key: 'app',
    title: 'Run your business from one screen',
    kind: 'Web & mobile apps',
    body: 'Booking systems, portals, dashboards and iPhone or Android apps, built around how your business actually works.',
    projectId: 'romanseries',
    includes: ['Customer accounts and logins', 'Payments and transaction history', 'Admin dashboards and reports', 'iPhone and Android from one build'],
    timeline: 'Timeline agreed after a short scoping call',
  },
] as const

export const steps = [
  {
    title: 'Tell us about your business',
    body: 'Fill in a short form or send a WhatsApp message. What you sell, who buys it, and what you want the site to do.',
    projectId: 'graffytea',
  },
  {
    title: 'Get a plan and quote',
    body: 'We reply within 24 hours with a clear plan, a timeline and a fixed quote. No obligation.',
    projectId: 'techcompass',
  },
  {
    title: 'We build, you approve, we launch',
    body: 'You see progress as we go and approve every page before it goes live. We stay on hand after launch.',
    projectId: 'craftycottage',
  },
] as const


export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'Every business is different, so every quote is custom. Tell us what you need and we reply within 24 hours with a fixed price and timeline. No obligation.',
  },
  {
    q: 'How long does it take?',
    a: 'An online store is typically live in 3 to 5 business days once we have your photos and product details. A rebuild of an existing site takes about 7 business days. Larger apps get a timeline after a short call.',
  },
  {
    q: 'I am not technical. Will I be able to manage it?',
    a: 'Yes. You get a simple admin to update products, prices and orders, and a walkthrough before launch. If you get stuck, message us.',
  },
  {
    q: 'Can customers still order on WhatsApp?',
    a: 'Yes. Many of our clients keep WhatsApp. The site lets customers see everything first, so the messages you get are ready-to-buy orders, not questions.',
  },
  {
    q: 'What happens after launch?',
    a: 'We stay on hand for fixes and changes. Hosting, your domain and updates can all be handled for you, so you can focus on the business.',
  },
] as const

// Plain-English business type for each project category (used on cards and the work filter)
export const categoryNames = {
  beauty_retail: 'Shops & brands',
  edtech: 'Education',
  saas: 'Services & tools',
  health_inst: 'Health & institutions',
  fintech: 'Payments',
} as const
