import { ThankYou } from '@/views/Pages';
import { meta, Ld } from '../seo';

export const metadata = meta('/thank-you/');
export default function Page() {
  return <><Ld path="/thank-you/" /><ThankYou /></>;
}
