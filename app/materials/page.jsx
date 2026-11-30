import { Materials } from '@/views/Catalogue';
import { meta, Ld } from '../seo';
export const metadata = meta('/materials/');
export default function Page() { return <><Ld path="/materials/" /><Materials /></>; }
