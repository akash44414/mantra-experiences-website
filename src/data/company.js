import { SITE_URL, buildCanonicalUrl } from '../config/site';

export const COMPANY = {
  name: 'Mantra Experiences LLP',
  shortName: 'Mantra Experiences',
  tagline: 'Travel New Path.',
  domain: SITE_URL,
  phones: {
    primary: '+91 70423 79789',
    primaryRaw: '917042379789',
    alternate: '+91 99996 46644',
    alternateRaw: '919999646644',
  },
  whatsapp: {
    number: '+91 70423 79789',
    url: 'https://wa.me/917042379789',
  },
  emails: {
    primary: 'connect@mantraxp.com',
    alternate: 'nitin@mantraxp.com',
  },
  offices: [
    {
      id: 'faridabad',
      city: 'Faridabad',
      label: 'Faridabad Office',
      streetAddress: '501, T-39, B.P.T.P. Park II, Sector 76',
      addressLocality: 'Faridabad',
      addressRegion: 'Haryana',
      postalCode: '121004',
      addressCountry: 'IN',
      addressLines: [
        '501, T-39, B.P.T.P. Park II,',
        'Sector 76, Faridabad,',
        'Haryana 121004, India.',
      ],
      fullAddress: '501, T-39, B.P.T.P. Park II, Sector 76, Faridabad, Haryana 121004, India',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=BPTP+Park+II+Sector+76+Faridabad+Haryana+121004+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=501+T-39+BPTP+Park+II+Sector+76+Faridabad+Haryana+121004+India',
    },
    {
      id: 'mawana',
      city: 'Mawana',
      label: 'Mawana Office',
      streetAddress: '1623 Hiralal, Mawana',
      addressLocality: 'Meerut',
      addressRegion: 'Uttar Pradesh',
      postalCode: '250401',
      addressCountry: 'IN',
      addressLines: [
        '1623 Hiralal,',
        'Mawana, Meerut,',
        'Uttar Pradesh 250401, India.',
      ],
      fullAddress: '1623 Hiralal, Mawana, Meerut, Uttar Pradesh 250401, India',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=1623+Hiralal+Mawana+Meerut+Uttar+Pradesh+250401+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
      directionsUrl:
        'https://www.google.com/maps/search/?api=1&query=1623+Hiralal+Mawana+Meerut+Uttar+Pradesh+250401+India',
    },
  ],
  hours: [
    { days: 'Monday – Friday', time: '10:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 12:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  serviceRegions: [
    'Faridabad',
    'Meerut',
    'Hapur',
    'Moradabad',
    'Chandpur',
    'Muzaffarnagar',
  ],
  social: {
    instagram: 'https://www.instagram.com/mantraexperiences/',
    facebook: 'https://www.facebook.com/mantraexperiences/',
    linkedin: 'https://www.linkedin.com/company/mantra-experiences-llp/',
  },
  founder: {
    name: 'NITIN RASTOGI',
    designation: 'FOUNDER',
    descriptor: 'TRAVEL ENTREPRENEUR | FOUNDER | EXPERIENCES & HOSPITALITY',
    bioParagraphs: [
      'Nitin Rastogi is the Founder of Mantra Experiences LLP, bringing a business-driven vision to the world of travel and experiences. His approach centres on understanding the unique expectations of every traveller and transforming them into thoughtfully curated journeys.',
      "With a focus on personalized travel solutions, seamless coordination, and lasting client relationships, he leads the company's vision across domestic and international travel, destination experiences, and corporate MICE solutions.",
      'Under his leadership vision, Mantra Experiences aims to make every journey more meaningful through attention to detail, dependable service, and a commitment to customer satisfaction.',
    ],
  },
  leadership: [],
  testimonials: [],
};

export function buildTravelAgencySchema(pagePath = '/') {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: COMPANY.name,
    url: buildCanonicalUrl(pagePath),
    logo: `${SITE_URL}/favicon.png`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: [COMPANY.phones.primary, COMPANY.phones.alternate],
    email: COMPANY.emails.primary,
    sameAs: [COMPANY.social.instagram, COMPANY.social.facebook, COMPANY.social.linkedin],
    areaServed: [
      ...COMPANY.serviceRegions.map((city) => ({ '@type': 'City', name: city })),
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:00',
        closes: '12:00',
      },
    ],
    address: COMPANY.offices.map((o) => ({
      '@type': 'PostalAddress',
      streetAddress: o.streetAddress,
      addressLocality: o.addressLocality,
      addressRegion: o.addressRegion,
      postalCode: o.postalCode,
      addressCountry: o.addressCountry,
    })),
  };
}
