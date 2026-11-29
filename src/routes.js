import { SITE, FAQ, CITIES } from './data/site';

const D = SITE.domain;
const org = { '@type': 'HomeAndConstructionBusiness', '@id': D + '/#org', name: SITE.name, legalName: SITE.legal, url: D + '/', email: SITE.email, telephone: SITE.phone_raw,
  image: D + '/media/hero-living.jpg', logo: D + '/assets/apple-touch-icon.png', openingHours: 'Mo-Sa 09:30-19:00',
  address: { '@type': 'PostalAddress', streetAddress: '330 Emporis, B/s. Decathlon, Tapovan Circle, Motera', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', postalCode: '380005', addressCountry: 'IN' },
  areaServed: CITIES.map((c) => c.name), sameAs: Object.values(SITE.social || {}).filter(Boolean) };
const faq = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// Every page needs an entry here AND a <Route> in App.jsx, or it is not prerendered or listed in the sitemap.
export const ROUTES = [
  { path: '/', title: 'Interior Designers in Ahmedabad for Home & Office | TUD', desc: 'TUD Spaces builds turnkey home and office interiors in Ahmedabad, Navi Mumbai and Surat. Packages from ₹6.49 Lac*, milestone payments, free 3D design.', schema: [faq(FAQ), { '@type': 'WebSite', url: D + '/', name: SITE.name }] },
  { path: '/design-your-home/', title: 'Design Your Home Interior Online, Room by Room | TUD', desc: 'Pick a TUD Spaces package and a look for every room, see what is included and the starting price, then get a free 3D design for your floor plan.', schema: [] },
  { path: '/thank-you/', title: 'Thank you | TUD Spaces', desc: 'We have received your details.', schema: [], noindex: true },
  { path: '/404.html', title: 'Page not found | TUD Spaces', desc: 'Page not found.', schema: [], noindex: true },
];
export const metaFor = (p) => ROUTES.find((r) => r.path === p);
export const ORG = org;
