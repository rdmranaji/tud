import { Offers } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/offers/');
export default function Page() {
  return <><Ld path="/offers/" /><Offers /></>;
}
