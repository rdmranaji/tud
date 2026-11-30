import { ServicesHub } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/services/');
export default function Page() {
  return <><Ld path="/services/" /><ServicesHub /></>;
}
