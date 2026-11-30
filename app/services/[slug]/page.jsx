import { ServicePage } from '@/views/Inner';
import { SERVICES } from '@/data/pages';
import { meta, Ld } from '../../seo';

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; return meta(`/services/${slug}/`); }
export default async function Page({ params }) {
  const { slug } = await params;
  return <><Ld path={`/services/${slug}/`} /><ServicePage slug={slug} /></>;
}
