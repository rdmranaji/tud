import { Projects } from '@/views/Inner';
import { meta, Ld } from '../seo';

export const metadata = meta('/projects/');
export default function Page() {
  return <><Ld path="/projects/" /><Projects /></>;
}
