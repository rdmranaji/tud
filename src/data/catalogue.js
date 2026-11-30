// Materials and modular furniture catalogue. General, factual descriptions of materials and modules,
// with where each is best used. Exact materials for a home are fixed in its quotation. Brands appear as plain text only (no logos).
// OWNER TO CONFIRM: the "on request" brand list below; only Hettich and Faber are in the published packages.

export const BOARDS = [
  { name: 'BWP plywood', std: 'IS 710, marine grade', where: 'Kitchen base units, under-sink cabinets, bathroom vanities', why: 'Boiling-water-proof glue, so it holds up where water and steam are a daily fact.' },
  { name: 'BWR plywood', std: 'IS 303', where: 'Kitchen wall units, wardrobes in wet climates', why: 'Water-resistant and strong, a step down in cost from BWP.' },
  { name: 'MR plywood', std: 'IS 303', where: 'Wardrobes, TV units, beds, study tables', why: 'Moisture-resistant and economical for dry rooms.' },
  { name: 'HDHMR board', std: 'High density, high moisture resistance', where: 'Shutters, wardrobes, kitchen shutters', why: 'Dense and flat, so shutters stay straight and take routing and grooves well.' },
  { name: 'MDF', std: 'Medium density fibreboard', where: 'Painted and lacquered shutters, CNC-cut panels', why: 'Smooth surface for paint, PU and fluted designs. Kept away from water.' },
];

export const FINISHES = [
  { name: 'Laminate', look: 'Matte, suede, gloss, wood and stone textures', care: 'Scratch-resistant and easy to wipe. The most practical choice for daily use.', tier: 'Good for every room' },
  { name: 'Acrylic', look: 'Mirror-like high gloss, solid colours', care: 'Rich shine; shows fingerprints, so best on wall units and shutters at eye level.', tier: 'Best on wall units and shutters' },
  { name: 'PU or lacquer', look: 'Seamless painted finish in any colour, matte or gloss', care: 'Luxurious and repairable; needs gentle cleaning.', tier: 'For a premium painted look' },
  { name: 'Veneer', look: 'Real wood grain, walnut, oak, teak', care: 'Natural warmth for panelling and wardrobes; polished to protect it.', tier: 'For panelling and wardrobes' },
  { name: 'Fluted panels', look: 'Vertical grooves in wood, laminate or paint', care: 'Adds depth to wardrobes and feature walls.', tier: 'For feature walls and wardrobes' },
  { name: 'Glass and aluminium profile', look: 'Fluted, frosted or clear glass in slim frames', care: 'Lightens a wall of storage and shows off crockery.', tier: 'TV and crockery units' },
];

export const HARDWARE = [
  { name: 'Soft-close hinges', what: 'Doors close slowly and silently, with no slamming.', where: 'Every wardrobe and kitchen shutter' },
  { name: 'Tandem drawer runners', what: 'Full-extension, soft-close drawer slides that carry heavy pots.', where: 'Kitchen drawers' },
  { name: 'Kitchen accessories', what: 'Cutlery tray, plate rack, plain basket, bottle pull-out, pull-out waste bin.', where: '6 Hettich accessories in every kitchen; more in Premium and Luxe' },
  { name: 'Lift-up mechanisms', what: 'Wall-unit doors that swing up and stay open.', where: 'Kitchen wall units, on request' },
  { name: 'Corner solutions', what: 'Magic corners and carousels that use the blind corner of an L or U kitchen.', where: 'L and U kitchens, on request' },
  { name: 'Profile handles', what: 'Slim aluminium or G-profile handles, or handle-less push-to-open.', where: 'Kitchens and wardrobes' },
];

export const COUNTERS = [
  { name: 'Granite', what: 'Natural stone, heat-proof and very hard. The everyday Indian kitchen standard.' },
  { name: 'Quartz', what: 'Engineered stone with even colour, non-porous and stain-resistant.' },
  { name: 'Solid surface', what: 'Seamless, repairable surface with invisible joints and integrated sinks.' },
];

export const BRANDS = {
  included: [['Hettich', 'Hinges, drawer runners and kitchen accessories (15-year warranty on Hettich parts*)'], ['Faber', 'Kitchen hood and hob in every package']],
  onRequest: [
    ['Hardware', ['Häfele', 'Blum', 'Ebco']],
    ['Plywood and boards', ['CenturyPly', 'Greenply', 'Action Tesa']],
    ['Laminates and surfaces', ['Merino', 'Greenlam', 'Royale Touche']],
    ['Paints', ['Asian Paints', 'Berger']],
    ['Appliances', ['Elica', 'Bosch']],
  ],
};

export const KITCHEN_LAYOUTS = [
  { key: 'straight', name: 'Straight', fit: 'Narrow kitchens and studio flats', path: 'M20 30h160v34H20z' },
  { key: 'l', name: 'L-shaped', fit: 'Most 2 and 3 BHK kitchens; good work triangle', path: 'M20 30h160v34H54v86H20z' },
  { key: 'u', name: 'U-shaped', fit: 'Larger kitchens; maximum storage', path: 'M20 30h160v120h-34V64H54v86H20z' },
  { key: 'parallel', name: 'Parallel', fit: 'Long galley kitchens; two cooks', path: 'M20 30h160v34H20zM20 116h160v34H20z' },
  { key: 'island', name: 'Island', fit: 'Open kitchens joined to dining', path: 'M20 30h160v34H20zM60 104h80v40H60z' },
];

export const MODULES = [
  { group: 'Kitchen', items: ['Base units with drawers and shutters', 'Wall units, open or with glass', 'Tall unit for pantry or built-in oven', 'Corner unit', 'Sink unit with waste bin', 'Breakfast counter'] },
  { group: 'Wardrobes', items: ['Hinged, soft-close', 'Sliding, for tight rooms', 'Ceiling-height loft storage', 'Walk-in wardrobe', 'Internals: drawers, trouser rack, shoe rack, locker'] },
  { group: 'Living and dining', items: ['TV display unit', 'Pooja unit', 'Crockery unit', 'Bar unit', 'Living-dining partition', 'Shoe rack and foyer unit'] },
  { group: 'Bedroom and study', items: ['Bed with storage', 'Dressing unit', 'Study table and bookshelf', 'Kids bunk and study combos', 'Bedside tables'] },
];
