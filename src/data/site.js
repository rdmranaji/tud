// All site content lives in content.json; this file re-exports it and holds the menu.
import C from './content.json';
export const SITE = C.site;
export const FACTS = C.facts;
export const PACKAGES = C.packages;
export const HOME_ROOMS = C.home_rooms;
export const OFFICE_ROOMS = C.office_rooms;
export const OFFERINGS = C.offerings;
export const STEPS = C.steps;
export const CITIES = C.cities;
export const GALLERY = C.gallery;
export const FAQ = C.faq;
export const TERMS = C.terms;
export const HERO_NOTES = C.hero_notes;
export const PALETTE = C.palette;
export const WA = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
// Single source for the header, mobile menu and footer. Sections of the home page until inner pages exist.
export const MENU = [
  { name: 'What we build', hash: 'offerings' },
  { name: 'Floor plan', hash: 'plan' },
  { name: 'Designs', hash: 'gallery' },
  { name: 'How we work', hash: 'how' },
  { name: 'Cities', hash: 'cities' },
  { name: 'Partner with us', hash: 'partner' },
];
// Words the home H1 cycles through. Only the first is prerendered so the H1 in the HTML stays clean.
export const BUILDS = ['homes', 'offices', 'showrooms', 'cafes'];
