import { Partner } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/partner-with-us/');
export default function Page() {
  return <><Ld path="/partner-with-us/" /><Partner /></>;
}
