// Single source for every piece of copy and every company fact on the site.
// Edit here; the pages only render what is in this file.
//
// Anything still marked TODO must be filled in before the site goes public.
// `npm run check:todo` lists what is left.

export const site = {
  name: 'HardTech Visionaries',
  shortName: 'HTV',
  url: 'https://hardtechvisionaries.com',
  email: 'contact@hardtechvisionaries.com', // TODO: confirm this mailbox or alias exists in the HTV M365 tenant
  linkedin: '' as string, // TODO: company LinkedIn page URL, once created

  // Meta description for search results and link previews, about 150 characters.
  description:
    'TODO: one sentence, about 150 characters: what HardTech Visionaries does and for whom.',

  hero: {
    eyebrow: 'Munich', // TODO: confirm, or replace with e.g. "Munich · founded 2026"
    headline: 'TODO: positioning headline. What HTV does, for whom.',
    lede:
      'TODO: two or three sentences. The problem you solve, the companies you work with, and what makes the two of you credible doing it.',
  },

  // "What we do": three items is the sweet spot for a holding page.
  focus: [
    {
      title: 'TODO: first offer',
      text: 'TODO: one or two sentences, specific: what you deliver and the result for the client.',
    },
    {
      title: 'TODO: second offer',
      text: 'TODO: one or two sentences.',
    },
    {
      title: 'TODO: third offer',
      text: 'TODO: one or two sentences.',
    },
  ],

  founders: [
    {
      name: 'Navneeta TODO-surname',
      role: 'Co-founder', // TODO: title, if any
      bio: 'TODO: two sentences. Background, named companies, what she brings to HTV.',
      linkedin: '' as string,
    },
    {
      name: 'Etienne Winkelmuller',
      role: 'Co-founder',
      // Draft from your CV facts. Check wording against the HTV positioning.
      bio: 'Semiconductor product marketing and business leadership at IDT (now Renesas), SiTime and Indie Semiconductor, from product-line P&L to EVP Sales & Operations. Founder of The Engine Factory.',
      linkedin: 'https://www.linkedin.com/in/etiennewinkelmuller',
    },
  ],

  contact: {
    heading: 'Talk to us',
    text: 'TODO: one sentence on who should get in touch and about what.',
  },

  // Impressum and Datenschutz. Depends on the legal form: a UG or GmbH (also
  // "in Gründung") needs the registered name, Handelsregister court and number,
  // and the Geschäftsführer. Until the company is registered, the Impressum must
  // name whoever runs the site (you or both founders, as natural persons).
  legal: {
    entity: 'TODO: legal name, e.g. HardTech Visionaries GmbH (in Gründung)',
    representedBy: 'TODO: Geschäftsführer (names)',
    street: 'TODO: Straße Hausnummer',
    postalCode: 'TODO',
    city: 'München',
    country: 'Deutschland',
    register: '' as string, // e.g. 'Amtsgericht München, HRB 123456'; leave empty until registered
    vatId: '' as string, // USt-IdNr., once issued; leave empty until then
    responsibleForContent: 'TODO: name(s) and address per § 18 Abs. 2 MStV',
  },

  ogImage: '/og.png', // TODO: 1200 x 630 share image; none in /public yet
} as const;
