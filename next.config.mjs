// Static HTML export: `npm run build` writes the whole site to out/ (plain HTML, CSS, JS, images).
// BASE_PATH lets the same build run under a sub-path, e.g. GitHub Pages at /tud (pages.yml sets it).
const basePath = process.env.BASE_PATH || '';
export default {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_NOINDEX: process.env.NOINDEX || '' },
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};
