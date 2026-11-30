import { ROUTES } from '@/routes';
import { SITE } from '@/data/site';
export const dynamic = 'force-static';
export default function sitemap() {
  return ROUTES.filter((r) => !r.noindex).map((r) => ({ url: SITE.domain + r.path, lastModified: new Date(), priority: r.path === '/' ? 1 : 0.7 }));
}
