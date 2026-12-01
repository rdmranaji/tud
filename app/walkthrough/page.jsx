import Walkthrough from '@/views/Walkthrough';
import { meta, Ld } from '../seo';

export const metadata = meta('/walkthrough/');
export default function Page() {
  return <><Ld path="/walkthrough/" /><Walkthrough /></>;
}
