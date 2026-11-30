import { Designs } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/design-gallery/');
export default function Page() {
  return <><Ld path="/design-gallery/" /><Designs /></>;
}
