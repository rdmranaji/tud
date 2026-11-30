import { FaqPage } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/faq/');
export default function Page() {
  return <><Ld path="/faq/" /><FaqPage /></>;
}
