import { SITE } from '@/data/site';
export const dynamic = 'force-static';
export default function robots() {
  if (process.env.NOINDEX) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/thank-you/', '/api/', '/backend/'] }, sitemap: `${SITE.domain}/sitemap.xml` };
}
