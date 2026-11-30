// Page metadata and JSON-LD for every route, from ROUTES in src/routes.js.
import { metaFor, ORG } from '@/routes';
import { SITE } from '@/data/site';

const NOINDEX = !!process.env.NOINDEX;

export function meta(path) {
  const r = metaFor(path);
  if (!r) throw new Error(`No ROUTES entry for ${path}`);
  const url = SITE.domain + path; // canonical always points at tudspaces.com
  return {
    title: r.title,
    description: r.desc,
    alternates: { canonical: url },
    robots: r.noindex || NOINDEX ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: { type: 'website', siteName: SITE.name, title: r.title, description: r.desc, url, images: [SITE.domain + (r.image || '/media/hero-living.jpg')] },
    twitter: { card: 'summary_large_image' },
  };
}

export function Ld({ path }) {
  const r = metaFor(path);
  const ld = { '@context': 'https://schema.org', '@graph': [ORG, ...((r && r.schema) || [])] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />;
}
