// Content for the inner pages: services, cities, guides, partner programme, policies.
// Facts only from the owner's published packages and site settings. Prices are starting prices with conditions (*).
import { PACKAGES, HOME_ROOMS, OFFICE_ROOMS, PROJECTS, SITE } from './site';

const P = Object.fromEntries(PACKAGES.map((p) => [p.key, p]));
const room = (k) => HOME_ROOMS.find((r) => r.key === k);
const pics = (...ids) => ids.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);

export const PRICE_LINE = `Essential ${P.essential.home} from ₹${P.essential.price} Lac*, Premium ${P.premium.home} from ₹${P.premium.price} Lac*, Luxe ${P.luxe.home} from ₹${P.luxe.price} Lac*`;

/* ---------- Services ---------- */
export const SERVICES = [
  {
    slug: 'full-home-interiors', name: 'Full home interiors', short: 'Full home',
    title: 'Full Home Interiors in Ahmedabad, 2 BHK & 3 BHK | TUD',
    desc: 'Turnkey full home interiors from ₹6.49 Lac* for a 2 BHK. Design, 3D, civil work, furniture and installation by one team, with 20% paid at handover.',
    lead: 'Every room of your 2 BHK, 3 BHK, 4 BHK or villa, designed and built as one project under one agreement.',
    rooms: ['foyer', 'living', 'dining', 'kitchen', 'master', 'kids', 'guest'],
    images: pics('D5', 'H7', 'I1', 'G8', 'E10', 'N2'),
    points: ['One agreement covers design, civil work, furniture and installation', 'Three packages with room-by-room inclusions published', '45 working days assured delivery*', '20% of the payment stays with you until handover'],
  },
  {
    slug: 'modular-kitchen', name: 'Modular kitchen', short: 'Kitchen',
    title: 'Modular Kitchen Design in Ahmedabad with Hettich | TUD',
    desc: 'Modular kitchens with top and bottom cabinets, Hettich accessories and a Faber hood and hob. Free 3D design of your kitchen within 72 hours.',
    lead: 'Top and bottom cabinets with Hettich accessories and a Faber hood and hob, planned around how your family cooks.',
    rooms: ['kitchen'],
    images: pics('I4', 'H4', 'C2', 'G8', 'F3'),
    points: ['Hettich accessories, with a 15-year warranty on Hettich parts*', 'Faber hood and hob in every package', 'Cutlery tray, plate rack, bottle pull-out and pull-out bin from Premium', 'See finishes at the Motera Experience Center'],
  },
  {
    slug: 'wardrobes', name: 'Wardrobes and storage', short: 'Wardrobes',
    title: 'Wardrobe Design in Ahmedabad, Soft-Close Hinged | TUD',
    desc: 'Soft-close hinged and ceiling-height wardrobes, dressing units, study units and TV units, designed for your room and built by TUD Spaces.',
    lead: 'Soft-close hinged wardrobes, ceiling-height storage, dressing units, study units and TV units.',
    rooms: ['master', 'guest'],
    images: pics('F9', 'K6', 'E7', 'C4'),
    points: ['Soft-close hinged wardrobes in every package', 'Ceiling-height wardrobes in Premium kids and guest rooms', 'Dressing and study units from Premium', 'Planned in 3D before anything is made'],
  },
  {
    slug: 'living-room', name: 'Living room interiors', short: 'Living room',
    title: 'Living Room Interior Design in Ahmedabad | TUD Spaces',
    desc: 'TV units, prayer units, wall panelling, sofas and curtains. See real 2026 TUD living room designs and get a free 3D design for yours.',
    lead: 'TV units, prayer units, wall panelling and loose furniture, designed as the room your guests see first.',
    rooms: ['living', 'dining'],
    images: pics('D5', 'I1', 'N2', 'L3', 'M2', 'H2'),
    points: ['TV display unit in every package', 'Prayer unit with open storage from Premium', 'Wall panelling, sofa, carpet and curtains in Luxe', 'Living-dining partition from Premium'],
  },
  {
    slug: 'bedroom', name: 'Bedroom interiors', short: 'Bedroom',
    title: 'Bedroom Interior Design in Ahmedabad | TUD Spaces',
    desc: 'Master, kids and guest bedrooms with beds, wardrobes, dressing and study units. Real 2026 TUD bedroom designs and a free 3D design.',
    lead: 'Master, kids and guest bedrooms with beds, wardrobes, dressing units and study tables.',
    rooms: ['master', 'kids', 'guest'],
    images: pics('H7', 'J7', 'K6', 'B9', 'F6', 'E10'),
    points: ['Queen bed with headboard from Essential, king bed in Luxe', 'Kids room with study table from Premium', 'Wallpaper, blinds and mattress in Luxe', 'Soft-close hinged wardrobes throughout'],
  },
  {
    slug: 'office-interiors', name: 'Office interiors', short: 'Offices',
    title: 'Office Interior Design & Fit-Out in Ahmedabad | TUD',
    desc: 'Turnkey office fit-outs: reception, workstations, cabins, conference rooms and pantry, built to your brand under one agreement.',
    lead: 'Reception, workstations, cabins, conference rooms and pantry, fitted out to your brand under one agreement.',
    office: true, images: [],
    points: ['Free 3D design of your office before you commit', 'Quotation built on your floor plan and team size', 'Same milestone payments as our homes', 'One site team from civil work to handover'],
  },
  {
    slug: 'showroom-cafe-interiors', name: 'Showroom and cafe interiors', short: 'Showrooms and cafes',
    title: 'Showroom & Cafe Interior Design in Ahmedabad | TUD',
    desc: 'Retail and hospitality interiors from the display wall to the counter, designed to your brand and built by one TUD Spaces team.',
    lead: 'Retail and hospitality interiors, from the display wall to the counter, built around how your customers move and buy.',
    office: true, zones: [
      { name: 'Shopfront and entry', items: ['Signage wall', 'Entry and glazing', 'Window display'] },
      { name: 'Display and seating', items: ['Display walls and shelving', 'Feature lighting', 'Seating for cafes'] },
      { name: 'Counter and back of house', items: ['Billing or service counter', 'Storage and pantry', 'Electrical and plumbing points'] },
    ], images: [],
    points: ['Free 3D design before you commit', 'Designed to your brand colours and logo', 'Timeline given with the quotation', 'One accountable team on site'],
  },
  {
    slug: 'luxury-interiors', name: 'Luxury homes and villas', short: 'Luxury',
    title: 'Luxury Home & Villa Interiors in Ahmedabad | TUD Spaces',
    desc: 'Luxury interiors for large homes and villas by TUD Spaces: fully custom design, premium finishes and one accountable team to handover.',
    lead: 'For large homes and villas: fully custom design, with finishes chosen piece by piece and one TUD Spaces team to handover.',
    rooms: ['living', 'master'], pkg: 'luxe',
    images: pics('D5', 'H7', 'I1', 'L3'),
    points: ['Fully custom design, no catalogue modules', 'Luxe finishes: wall panelling, wallpaper, blinds, loose furniture', 'A senior designer from first meeting to handover', 'Executed by the TUD Spaces site team'],
  },
];

/* ---------- Cities ---------- */
export const CITY_PAGES = [
  {
    slug: 'interior-designers-ahmedabad', status: 'live', state: 'Gujarat', city: 'Ahmedabad',
    title: 'Interior Designers in Ahmedabad, Packages from ₹6.49L | TUD',
    desc: 'Turnkey interior designers in Ahmedabad. 2 BHK from ₹6.49 Lac*, 3 BHK from ₹11.90 Lac*, free 3D design, Experience Center at Motera.',
    lead: 'Our head office and Experience Center are at Motera. This year we designed homes in Gota, Raysan, Nana Chiloda, Bapunagar, Motera and Navrangpura.',
    centre: { name: 'Experience Center, Motera', address: SITE.address, hours: SITE.hours, map: 'https://maps.google.com/?q=330+Emporis+Tapovan+Circle+Motera+Ahmedabad' },
    areas: ['Motera', 'Gota', 'Navrangpura', 'Sola', 'Raysan', 'Bapunagar', 'Nana Chiloda'],
    showWork: true,
  },
  {
    slug: 'interior-designers-navi-mumbai', status: 'live', state: 'Maharashtra', city: 'Navi Mumbai',
    title: 'Interior Designers in Navi Mumbai, Turnkey Homes | TUD',
    desc: 'Turnkey home and office interiors in Kharghar, Vashi, Sanpada, CBD Belapur and Palm Beach Road. Free 3D design and milestone payments.',
    lead: 'We design and build homes and offices in Kharghar, Vashi, Sanpada, CBD Belapur and along Palm Beach Road, with a local site team.',
    areas: ['Kharghar', 'Vashi', 'Sanpada', 'CBD Belapur', 'Palm Beach Road'],
  },
  {
    slug: 'interior-designers-surat', status: 'live', state: 'Gujarat', city: 'Surat',
    title: 'Interior Designers in Surat, Turnkey Homes & Offices | TUD',
    desc: 'Turnkey interiors in Surat with an Experience Center at Varachha. Packages from ₹6.49 Lac*, free 3D design and 20% paid at handover.',
    lead: 'Our Surat Experience Center is at Varachha. Visit to see finishes and meet a designer before you decide.',
    centre: { name: 'Experience Center, Varachha', address: 'Varachha, Surat (send us a WhatsApp message for the exact location)', hours: SITE.hours },
    areas: ['Varachha'],
  },
];
// Cities TUD does not execute in yet. 'next' = named expansion targets; 'planned' = later.
// Each page says so plainly, offers an online 3D design and register-interest, and invites city partners.
const SOON = [
  ['Gandhinagar', 'Gujarat', 'next'], ['Vadodara', 'Gujarat', 'next'], ['Bhavnagar', 'Gujarat', 'next'],
  ['Rajkot', 'Gujarat', 'planned'], ['Jamnagar', 'Gujarat', 'planned'], ['Junagadh', 'Gujarat', 'planned'], ['Anand', 'Gujarat', 'planned'],
  ['Nadiad', 'Gujarat', 'planned'], ['Mehsana', 'Gujarat', 'planned'], ['Bharuch', 'Gujarat', 'planned'], ['Ankleshwar', 'Gujarat', 'planned'],
  ['Navsari', 'Gujarat', 'planned'], ['Valsad', 'Gujarat', 'planned'], ['Vapi', 'Gujarat', 'planned'], ['Morbi', 'Gujarat', 'planned'],
  ['Gandhidham', 'Gujarat', 'planned'], ['Porbandar', 'Gujarat', 'planned'], ['Palanpur', 'Gujarat', 'planned'],
  ['Mumbai', 'Maharashtra', 'planned'], ['Thane', 'Maharashtra', 'planned'], ['Pune', 'Maharashtra', 'planned'], ['Delhi NCR', 'Delhi', 'planned'],
  ['Bengaluru', 'Karnataka', 'planned'], ['Hyderabad', 'Telangana', 'planned'], ['Chennai', 'Tamil Nadu', 'planned'], ['Kolkata', 'West Bengal', 'planned'],
];
const slugify = (c) => 'interior-designers-' + c.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-+$/, '');
SOON.forEach(([city, state, status]) => CITY_PAGES.push({
  slug: slugify(city), city, state, status,
  title: `Interior Designers in ${city}: TUD Spaces ${status === 'next' ? 'Coming Next' : 'Coming Soon'}`.slice(0, 60),
  desc: `TUD Spaces is ${status === 'next' ? 'expanding to' : 'planning'} ${city}. Get a 3D design of your home online today, register interest, or partner with TUD in ${city}.`,
  lead: status === 'next'
    ? `${city} is one of the next cities on our list. We don't have a site team there yet, but you can start with a 3D design of your home online today.`
    : `We don't build in ${city} yet. Register your interest, start with a 3D design online, or help us open here as a TUD partner.`,
  areas: [],
}));


export const cityFaq = (city) => [
  [`How much do home interiors cost in ${city}?`, `TUD Spaces packages start at ₹${P.essential.price} Lac* for a 2 BHK (Essential), ₹${P.premium.price} Lac* for a 3 BHK (Premium) and ₹${P.luxe.price} Lac* for a 3 BHK (Luxe). The final price depends on your floor plan and finishes and is fixed in a written quotation.`],
  [`Do you give a free 3D design in ${city}?`, 'Yes. Share your floor plan or society name on WhatsApp and a 3D design for your rooms follows within 72 hours. There is no booking amount for it.'],
  ['How do payments work?', '50% at booking, 30% at mid-execution and 20% at handover, all paid to TUD Spaces Pvt. Ltd.'],
  ['How long does a full home take?', 'Our home packages carry an assured delivery of 45 working days*. Your agreement states the start date and conditions.'],
];

/* ---------- How it works: commitments and policies ---------- */
export const COMMITMENTS = [
  { k: '72 hours', t: 'Free 3D design', d: 'A 3D design for your own floor plan within 72 hours of getting it, before any booking amount.' },
  { k: 'Written', t: 'Quotation before work', d: 'Your price, room by room and material by material, fixed in writing before work starts.' },
  { k: '20%', t: 'Held until handover', d: 'You pay 50% at booking, 30% at mid-execution and the last 20% only when we hand over.' },
  { k: '45 days', t: 'Assured delivery*', d: 'Home packages are delivered in 45 working days from the agreed start date, on the conditions in your agreement.' },
  { k: '10 years', t: 'Woodwork warranty*', d: 'A written 10-year warranty on factory-made woodwork, plus 15 years on Hettich accessories.' },
  { k: '0% EMI', t: 'Up to 12 months*', d: 'Spread the cost with no-cost EMI through partner lenders, subject to approval.' },
  { k: 'One team', t: 'Accountable on site', d: 'TUD Spaces signs the agreement, supervises the site and checks quality at each milestone.' },
];

/* ---------- Partner programme (Tudpreneur) ---------- */
export const PARTNER = {
  lead: 'Run TUD Spaces projects in your city. We bring the brand, the leads, the systems and the billing. You bring the craft on site.',
  tiers: [
    { name: 'TUD Custodian', who: 'State-level partner', text: 'Builds the TUD network across a state and appoints city partners.' },
    { name: 'TUD Captain', who: 'City-level partner', text: 'Owns TUD Spaces in one city: local sales, the Experience Center and partner teams.' },
    { name: 'Tudpreneur', who: 'Interior designer or executor', text: 'Delivers TUD projects on site with our designs, materials, process and quality checks.' },
  ],
  gives: ['Leads from TUD marketing in your city', 'Packages, pricing and quotation formats', 'Design and 3D support', 'Billing and client payments through TUD Spaces', 'Training on the TUD process'],
};

/* ---------- Guides (written from TUD's own published facts) ---------- */
export const GUIDES = [
  {
    slug: 'interior-cost-ahmedabad', title: 'Home Interior Cost in Ahmedabad, 2026 | TUD Spaces',
    h1: 'What full home interiors cost in Ahmedabad in 2026',
    desc: 'TUD Spaces 2026 prices for 2 BHK and 3 BHK interiors in Ahmedabad: Essential ₹6.49 Lac*, Premium ₹11.90 Lac*, Luxe ₹16.99 Lac*, and what each includes.',
    answer: `At TUD Spaces, a full 2 BHK interior starts at ₹${P.essential.price} Lac* (Essential). A 3 BHK starts at ₹${P.premium.price} Lac* (Premium) or ₹${P.luxe.price} Lac* (Luxe). Prices are starting prices for TUD's published scope; your final price is fixed in a written quotation for your floor plan.`,
    date: 'November 2026',
  },
];

/* ---------- Announcement bar: set text to '' to hide ---------- */
export const ANNOUNCE = { text: 'Year-end offer: book by 31 December for a free kitchen accessory upgrade and a locked price.', cta: 'See the offer', to: '/offers/' };

export const OFFICE_ZONES = OFFICE_ROOMS;
export { room };

/* ---------- Navigation (header mega menu, mobile menu, footer) ---------- */
export const NAV = [
  { name: 'Designs', items: [['Walk through a home', '/walkthrough/', 'Scroll through a home, room by room'], ['Design gallery', '/design-gallery/', 'Real rooms from 2026 client homes'], ['Our 2026 projects', '/projects/', 'Home by home'], ['Design your home', '/design-your-home/', 'Pick a look for every room'], ['Modular furniture', '/modular-furniture/', 'Kitchens, wardrobes, every module'], ['Materials and finishes', '/materials/', 'Boards, finishes, hardware, brands']] },
  { name: 'Services', items: SERVICES.map((s) => [s.name, `/services/${s.slug}/`]) },
  { name: 'Prices', items: [['Price calculator', '/price-calculator/', 'Home, kitchen and wardrobe'], ['Packages and inclusions', '/#price', 'Essential, Premium, Luxe'], ['Interior cost in Ahmedabad', '/guides/interior-cost-ahmedabad/', '2026 guide'], ['Year-end offer', '/offers/', 'Book by 31 December']] },
  { name: 'How we work', to: '/how-it-works/' },
  { name: 'Experience Center', to: '/experience-center/' },
];

export const FOOT = {
  Services: SERVICES.map((s) => [s.short, `/services/${s.slug}/`]),
  Cities: [...CITY_PAGES.filter((c) => c.status === 'live').map((c) => [c.city, `/${c.slug}/`]), ['All cities', '/cities/']],
  Company: [['Materials', '/materials/'], ['Modular furniture', '/modular-furniture/'], ['Offers', '/offers/'], ['How we work', '/how-it-works/'], ['Projects', '/projects/'], ['Price calculator', '/price-calculator/'], ['FAQ', '/faq/'], ['Partner with us', '/partner-with-us/'], ['Experience Center', '/experience-center/']],
};

/* ---------- Trust terms. OWNER MUST CONFIRM each before the site goes live. ---------- */
// Year-end offer. Set OFFER.on = false to hide it everywhere (banner, home band, /offers/, calculator).
export const OFFER = {
  on: true,
  ends: '2026-12-31',
  title: 'Year-end offer: book by 31 December 2026',
  short: 'Book by 31 Dec: free kitchen accessory upgrade and your price locked',
  points: [
    { t: 'Free kitchen accessory upgrade', d: 'Essential homes get the Premium kitchen kit free: cutlery tray, plate rack, plain basket, bottle pull-out and pull-out waste bin.' },
    { t: 'Price locked until handover', d: 'The price in your signed quotation does not change, even if material rates rise in 2027.' },
    { t: 'Free 3D design first', d: 'See your rooms in 3D within 72 hours before you decide. No booking amount for the design.' },
  ],
  terms: 'Valid on full home bookings signed and paid (50% booking amount) between 1 and 31 December 2026. One offer per home; cannot be exchanged for cash.',
};
// No-cost EMI through a partner lender. Set EMI.on = false until a lender is signed up.
export const EMI = { on: true, months: [3, 6, 9, 12], note: 'No-cost EMI through partner lenders, subject to the lender\'s approval and documents. A processing fee may apply.' };
// Written warranties.
export const WARRANTY = { woodwork: 10, hettich: 15, note: 'Woodwork warranty covers manufacturing and installation defects in factory-made modules. The 15-year warranty applies to Hettich accessories.' };
// Photos of finished TUD homes and offices: add { src, w, h, room, bhk, area, render? } once photographed (files in /media/built/).
// "render" is the matching 3D design for a 3D-versus-built slider. Sections stay hidden while these lists are empty.
export const BUILT = [];
export const OFFICE_PHOTOS = [];
