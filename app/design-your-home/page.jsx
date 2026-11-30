import DesignHome from '@/views/DesignHome';
import { meta, Ld } from '../seo';

export const metadata = meta('/design-your-home/');
export default function Page() {
  return <><Ld path="/design-your-home/" /><DesignHome /></>;
}
