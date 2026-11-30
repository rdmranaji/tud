import { HowItWorks } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/how-it-works/');
export default function Page() {
  return <><Ld path="/how-it-works/" /><HowItWorks /></>;
}
