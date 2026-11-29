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
export const PROJECTS = C.projects;
export const ROOM_LOOKS = Object.fromEntries(Object.entries(C.room_looks).map(([k, ids]) => [k, ids.map((id) => C.projects.find((p) => p.id === id))]));
export const HERO_ROOMS = C.hero_rooms.map((id) => C.projects.find((p) => p.id === id));
export const WA = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
// Single source for the header, mobile menu and footer. Sections of the home page until inner pages exist.
export const MENU = [
  { name: 'Our work', hash: 'work' },
  { name: 'Design your home', to: '/design-your-home/' },
  { name: 'Prices', hash: 'price' },
  { name: 'How we work', hash: 'how' },
  { name: 'Experience Center', hash: 'cities' },
];
// Words the home H1 cycles through. Only the first is prerendered so the H1 in the HTML stays clean.
export const BUILDS = ['homes', 'offices', 'showrooms', 'cafes'];
