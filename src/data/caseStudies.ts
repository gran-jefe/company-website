// Challenge and outcome for each studio project, approved by the owner on behalf of consenting clients.
// Rule: describe what changed for the business. No invented numbers; only figures from projects.ts.

export type CaseStudy = { challenge: string; outcome: string }

export const caseStudies: Record<string, CaseStudy> = {
  craftycottage: {
    challenge: 'Every order, custom bag request and payment proof arrived by DM. Stock lived in the owner’s head, and customers kept asking where their order was.',
    outcome: 'Customers now browse, order custom pieces and pay by transfer on the site, then track their order with a reference code. The admin shows stock, orders and expenses in one place, with reports ready to export.',
  },
  shesandhers: {
    challenge: 'With 3,000+ clients and a large range of wigs, hair, makeup and jewellery, most WhatsApp chats started with “what do you have?” and “how much?”.',
    outcome: 'The full range is now online to browse first. Chats that reach the shop are ready-to-buy orders, and in-store and WhatsApp ordering carry on as before.',
  },
  romanseries: {
    challenge: 'Students preparing for Post-UTME had past questions on paper with no way to practise under real exam timing or see where they were weak.',
    outcome: 'Students sit timed tests for UI, OAU, UNILAG, ABU and FUTA, get scored instantly, and see which topics need more work.',
  },
  techcompass: {
    challenge: 'Students looking for tech internships had no single place to find verified openings or guidance on what to learn next.',
    outcome: 'Students and employers meet on one platform, with verified internships and mentorship pathways in place of scattered group-chat links.',
  },
  graffytea: {
    challenge: 'A carefully curated tea range needed a shop that felt as considered as the product, and that worked smoothly on phones.',
    outcome: 'A calm, focused storefront that explains each blend and lets customers check out quickly from their phone.',
  },
  projectcatalogue: {
    challenge: 'High-end developments were being shown through scattered photos and PDFs, which undersold the work to buyers at home and abroad.',
    outcome: 'Each project is presented with the polish a luxury buyer expects, so the firm can send one link that does the selling before the first meeting.',
  },
  sawt: {
    challenge: 'Creators wanted clean, vocals-only versions of trending audio without learning editing software.',
    outcome: 'Upload a track, get a clean vocal stem back and download it, all in the browser in a few clicks.',
  },
  justbreathe: {
    challenge: 'University students facing anxiety and burnout often avoid asking for help because they don’t want to be identified.',
    outcome: 'An anonymous space where students can find resources and book time with a peer or coach without giving their name.',
  },
  daarul: {
    challenge: 'Enrolment and class information for students around the world was handled one message at a time.',
    outcome: 'Students can see the structured curriculum, enrol and access their portal online, wherever they live.',
  },
  cvmirror: {
    challenge: 'Job seekers send CVs without knowing whether the layout or content will pass a recruiter’s or an applicant-tracking system’s first look.',
    outcome: 'Upload a CV and get a structured score with clear, specific fixes before applying.',
  },
  techcompass_landing: {
    challenge: 'Parents and older learners needed to understand two different programmes, RoboKids and RoboSteer, quickly and from a UK audience’s point of view.',
    outcome: 'A clear site that explains each track, previews the courses and takes enrolments directly.',
  },
  uniabuja: {
    challenge: 'Faculty news, staff profiles and course information were spread across notice boards and outdated pages.',
    outcome: 'One portal where students and staff find departments, courses, people and events, and where the faculty can publish updates themselves.',
  },
  bluelakes: {
    challenge: 'Investors needed to see the firm’s track record and current developments in England before getting in touch.',
    outcome: 'A trustworthy site that sets out the portfolio and investment approach, so enquiries arrive already informed.',
  },
  bexterybites: {
    challenge: 'Cake, pastry and catering orders came through calls and chats, with details easy to lose between messages.',
    outcome: 'Customers choose from the menu, request custom cakes or catering and check out on their phone, so each order arrives complete.',
  },
}
