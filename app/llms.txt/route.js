// llms.txt: a plain-text summary for AI assistants, with prices and every page.
import { ROUTES } from '@/routes';
import { SITE, PACKAGES, CITIES } from '@/data/site';
export const dynamic = 'force-static';
export function GET() {
  const t = `# TUD Spaces\n\n> ${SITE.legal}, Ahmedabad, India. Turnkey interior design and execution for homes, offices, showrooms and cafes in ${CITIES.map((c) => c.name).join(', ')}. Milestone payments (50% booking, 30% mid-execution, 20% handover) and a free 3D design in 72 hours.\n\nContact: ${SITE.email}, ${SITE.phone} (WhatsApp)\n\n## Packages\n${PACKAGES.map((p) => `- ${p.name}: starting at ₹${p.price} Lac* for a ${p.home}. ${p.line}`).join('\n')}\n\n*Starting prices; the final price is fixed in a written quotation for the client's floor plan.\n\n## Pages\n${ROUTES.filter((r) => !r.noindex).map((r) => `- [${r.title}](${SITE.domain}${r.path}): ${r.desc}`).join('\n')}\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
