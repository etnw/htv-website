// Company facts used across pages: name, contact, booking link, legal data.
// The home page copy itself lives in src/pages/index.astro.
//
// Anything still marked TODO must be filled in before the site goes public.
// `npm run check:todo` lists what is left.

export const site = {
  name: 'HardTech Visionaries',
  shortName: 'HTV',
  url: 'https://hardtechvisionaries.com',
  email: 'contact@hardtechvisionaries.com',
  // Same landline and booking page as the TEF site (ETNW Consulting is the provider for now).
  phone: '+49 89 55273295',
  phoneE164: '+498955273295', // digits only, for tel: hrefs
  // Opened as a plain link, never embedded. The Datenschutz page has a Zeeg section for it.
  booking: 'https://zeeg.me/etiennewinkelmullerzeeg/introcall',
  // Navneeta's booking page (Calendly), opened as a plain link like the one above.
  bookingNavneeta: 'https://calendly.com/navneeta-hardtechvisionaries/30min' as string,

  // Meta description, taken from Navneeta's draft.
  description:
    'HardTech Visionaries is a deep tech advisory firm. We are builders at heart and engineers by education, working with companies, investors, startups and research institutes across silicon, IoT and security.',

  // Impressum and Datenschutz. Until HardTech Visionaries exists as a registered
  // company, the provider of this site is ETNW Consulting (sole proprietorship),
  // with the same data as on theenginefactory.com. Replace this block, and review
  // both legal pages, once the HTV entity is registered.
  legal: {
    person: 'Etienne Winkelmuller',
    entity: 'ETNW Consulting (Einzelunternehmen)',
    street: 'Sendlinger Strasse 29',
    postalCode: '80331',
    city: 'München',
    country: 'Deutschland',
    vatId: 'DE461952429',
    taxNumber: '148/203/21503',
  },

  ogImage: '' as string, // TODO: 1200 x 630 share image, e.g. '/og.png'; none in /public yet
} as const;
