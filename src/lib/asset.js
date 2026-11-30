// Resolves asset paths; the single-file preview build swaps them for embedded data URIs.
const BASE = import.meta.env.BASE_URL || '/';
export const asset = (p) => (typeof window !== 'undefined' && window.__ASSETS && window.__ASSETS[p]) || (BASE !== '/' && p.startsWith('/') ? BASE.replace(/\/$/, '') + p : p);
