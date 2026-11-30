// Prefixes /media and /assets paths with the site's base path (empty on tudspaces.com, /tud on GitHub Pages).
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p) => (BASE && p.startsWith('/') ? BASE + p : p);
export const BASE_PATH = BASE;
