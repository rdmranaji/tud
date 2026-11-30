import { CityPage } from '@/views/Inner';
import { CITY_PAGES } from '@/data/pages';
import { meta, Ld } from '../seo';

export const dynamicParams = false;
export function generateStaticParams() { return CITY_PAGES.map((c) => ({ city: c.slug })); }
export async function generateMetadata({ params }) { const { city } = await params; return meta(`/${city}/`); }
export default async function Page({ params }) {
  const { city } = await params;
  return <><Ld path={`/${city}/`} /><CityPage slug={city} /></>;
}
