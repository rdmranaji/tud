import { Cities } from '@/views/Inner';
import { meta, Ld } from '../seo';
export const metadata = meta('/cities/');
export default function Page() { return <><Ld path="/cities/" /><Cities /></>; }
