import { Contact } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/experience-center/');
export default function Page() {
  return <><Ld path="/experience-center/" /><Contact /></>;
}
