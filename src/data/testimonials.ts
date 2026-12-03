// Server-only on purpose: never import this from a 'use client' file, or the unapproved
// drafts below would ship in the public JavaScript bundle.
// Only entries with approved: true are ever rendered. Drafts wait for client sign-off.
export const testimonials = [
  {
    projectId: 'craftycottage',
    quote: "I just recorded my first order on the website and it's so seamless. Thank you.",
    author: 'Founder, Crafty Cottage',
    approved: true,
  },
  {
    projectId: 'shesandhers',
    quote: 'Our customers can now browse everything before they message us on WhatsApp. Orders come in clearer and faster, and the site looks like the brand we have built.',
    author: "She's & Hers",
    approved: false,
  },
  {
    projectId: 'projectcatalogue',
    quote: 'Buyers abroad now see our properties properly before they call. The site loads quickly and feels as premium as the homes we build.',
    author: 'Project Catalogue',
    approved: false,
  },
  {
    projectId: 'techcompass',
    quote: 'Students understand our programmes from the website alone, and enquiries arrive already knowing what they want.',
    author: 'TechCompass',
    approved: false,
  },
  {
    projectId: 'graffytea',
    quote: 'Our products finally look as good online as they do in the cup. Customers order without having to ask a dozen questions first.',
    author: 'Graffy Tea',
    approved: false,
  },
  {
    projectId: 'bexterybites',
    quote: 'People see the menu and prices and order straight away. It saves us hours of replying to messages every week.',
    author: 'Bextery Bites',
    approved: false,
  },
] as const

export const approvedTestimonials = testimonials.filter((t) => t.approved)
