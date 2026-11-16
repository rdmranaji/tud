// Resolves asset paths; the single-file preview build swaps them for embedded data URIs.
export const asset = (p) => (typeof window !== 'undefined' && window.__ASSETS && window.__ASSETS[p]) || p;
