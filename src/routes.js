import { SITE, FAQ, CITIES } from './data/site';
import { SERVICES, CITY_PAGES, cityFaq, GUIDES } from './data/pages';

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
  { path: '/design-gallery/', title: 'Interior Design Gallery, Real 2026 Homes | TUD Spaces', desc: 'Living rooms, bedrooms, kitchens and dining rooms TUD Spaces designed for client homes in Ahmedabad in 2026. Filter by home size and room.', schema: [] },
  { path: '/projects/', title: 'Interior Projects in Ahmedabad, 2026 | TUD Spaces', desc: '13 client homes TUD Spaces designed in Ahmedabad in 2026, from 1 BHK to 3 BHK, in Gota, Raysan, Motera, Navrangpura and more.', schema: [] },
  { path: '/price-calculator/', title: 'Home Interior Price Calculator, Ahmedabad | TUD', desc: 'Work out where your home interior starts with TUD Spaces packages, or send kitchen and wardrobe sizes for a price on WhatsApp.', schema: [] },
  { path: '/services/', title: 'Interior Design Services, Homes & Offices | TUD Spaces', desc: 'Full homes, modular kitchens, wardrobes, living rooms, bedrooms, offices, showrooms and cafes, designed and built by TUD Spaces.', schema: [] },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}/`, title: s.title, desc: s.desc, schema: [] })),
  { path: '/cities/', title: 'Cities We Work In: Gujarat and Metros | TUD Spaces', desc: 'TUD Spaces site teams in Ahmedabad, Surat and Navi Mumbai; Gandhinagar, Vadodara and Bhavnagar next; more Gujarat cities and metros coming.', schema: [] },
  ...CITY_PAGES.map((c) => ({ path: `/${c.slug}/`, title: c.title, desc: c.desc, schema: c.status === 'live' ? [faq(cityFaq(c.city))] : [] })),
  { path: '/how-it-works/', title: 'How TUD Spaces Works: Process, Payments, Delivery', desc: 'Free 3D design in 72 hours, a written quotation, 50/30/20 milestone payments, 45 working days delivery* and one accountable team.', schema: [faq(FAQ)] },
  { path: '/experience-center/', title: 'Experience Center in Motera, Ahmedabad | TUD Spaces', desc: 'Visit the TUD Spaces Experience Center at 330 Emporis, beside Decathlon, Tapovan Circle, Motera. See finishes and meet a designer.', schema: [] },
  { path: '/partner-with-us/', title: 'Partner with TUD Spaces, Tudpreneur Programme | TUD', desc: 'Interior designers and contractors: run TUD Spaces projects in your city with our brand, leads, systems and billing. Book a partner call.', schema: [] },
  { path: '/guides/interior-cost-ahmedabad/', title: GUIDES[0].title, desc: GUIDES[0].desc, schema: [{ '@type': 'Article', headline: GUIDES[0].h1, datePublished: '2026-11-30', author: { '@type': 'Organization', name: SITE.name } }, faq([['How much do full home interiors cost in Ahmedabad?', GUIDES[0].answer]])] },
  { path: '/faq/', title: 'Interior Design FAQs: Cost, Payments, Time | TUD Spaces', desc: 'Answers on TUD Spaces prices, free 3D designs, milestone payments, delivery time, offices and the cities we work in.', schema: [faq(FAQ)] },
  { path: '/materials/', title: 'Interior Materials: Plywood, Laminates, Hardware | TUD', desc: 'BWP and MR plywood, HDHMR, laminates, acrylic, PU, veneer, soft-close hardware and countertops explained, with where each works best.', schema: [] },
  { path: '/modular-furniture/', title: 'Modular Kitchens, Wardrobes & Furniture | TUD Spaces', desc: 'Modular kitchen layouts, wardrobe types and every module TUD Spaces makes, from TV units to pooja units, factory-made and fitted on site.', schema: [] },
  { path: '/walkthrough/', title: 'Walk Through a TUD Home: 3D Interior Designs | TUD', desc: 'Scroll through a living room, dining, kitchen, bedroom and kids room designed in 3D by TUD Spaces for client homes in Ahmedabad. Get your own free 3D design.', schema: [] },
  { path: '/offers/', title: 'Interior Offers in Ahmedabad, Book by 31 December | TUD', desc: 'TUD Spaces year-end offer: book by 31 December 2026 for a free kitchen accessory upgrade and a price locked until handover. Free 3D design.', schema: [] },
  { path: '/thank-you/', title: 'Thank you | TUD Spaces', desc: 'We have received your details.', schema: [], noindex: true },
  { path: '/404.html', title: 'Page not found | TUD Spaces', desc: 'Page not found.', schema: [], noindex: true },
];
export const metaFor = (p) => ROUTES.find((r) => r.path === p);
export const ORG = org;
