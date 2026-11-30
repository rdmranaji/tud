// Renders every route to static HTML (dist/<route>/index.html) for SEO + shared hosting.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const { render, ROUTES, ORG, SITE, PACKAGES, CITIES, BASE } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function tracking() {
  let s = '';
  if (SITE.gtm) s += `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtm}');</script>\n`;
  const gid = SITE.ga4 || SITE.gads;
  if (gid) {
    const cfg = [SITE.ga4, SITE.gads].filter(Boolean).map((x) => `gtag('config','${x}');`).join('');
    s += `<script async src="https://www.googletagmanager.com/gtag/js?id=${gid}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());${cfg}</script>\n`;
  }
  if (SITE.gads && SITE.gads_lead_label) s += `<script>window.TUD_ADS='${SITE.gads}/${SITE.gads_lead_label}'</script>\n`;
  if (SITE.meta_pixel) s += `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${SITE.meta_pixel}');fbq('track','PageView');</script>\n`;
  return s;
}
const TRACK = tracking();

for (const r of ROUTES) {
  const html = render(r.path);
  const url = SITE.domain + (r.path === '/404.html' ? '/' : r.path); // canonical stays on tudspaces.com
  const ld = { '@context': 'https://schema.org', '@graph': [ORG, ...r.schema] };
  const head = `<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.desc)}" />
<link rel="canonical" href="${url}" />
<meta name="robots" content="${r.noindex || process.env.NOINDEX ? 'noindex,follow' : 'index,follow,max-image-preview:large'}" />
<meta property="og:type" content="website" /><meta property="og:site_name" content="${SITE.name}" />
<meta property="og:title" content="${esc(r.title)}" /><meta property="og:description" content="${esc(r.desc)}" />
<meta property="og:url" content="${url}" /><meta property="og:image" content="${SITE.domain}${r.image || '/media/hero-living.jpg'}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="preload" as="image" href="${BASE}media/hero-living.jpg" />
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
  const out = tpl.replace('<!--app-head-->', head).replace('<!--app-tracking-->', TRACK).replace('<!--app-html-->', html);
  const file = r.path === '/404.html' ? path.join(dist, '404.html') : path.join(dist, r.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
}

// sitemap, robots, llms.txt
const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.filter((r) => !r.noindex).map((r) => r.path);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE.domain}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : '0.7'}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), process.env.NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /thank-you/\nDisallow: /api/\nDisallow: /backend/\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'llms.txt'), `# TUD Spaces\n\n> ${SITE.legal}, Ahmedabad, India. Turnkey interior design and execution for homes, offices, showrooms and cafes in ${CITIES.map((c) => c.name).join(', ')}. Milestone payments (50% booking, 30% mid-execution, 20% handover) and a free 3D design in 72 hours.\n\nContact: ${SITE.email} · ${SITE.phone} (WhatsApp)\n\n## Packages\n${PACKAGES.map((p) => `- ${p.name}: starting at ₹${p.price} Lac* for a ${p.home}. ${p.line}`).join('\n')}\n\n*Starting prices; the final price is fixed in a written quotation for the client's floor plan.\n\n## Pages\n${ROUTES.filter((r) => !r.noindex).map((r) => `- [${r.title}](${SITE.domain}${r.path}): ${r.desc}`).join('\n')}\n`);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length} pages`);
