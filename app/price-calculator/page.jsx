import { Calculator } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/price-calculator/');
export default function Page() {
  return <><Ld path="/price-calculator/" /><Calculator /></>;
}
