import Home from '@/views/Home';
import { meta, Ld } from './seo';

export const metadata = meta('/');
export default function Page() {
  return <><Ld path="/" /><Home /></>;
}
