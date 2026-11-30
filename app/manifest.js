// Web app manifest: lets visitors add TUD Spaces to their phone's home screen.
export const dynamic = 'force-static';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
export default function manifest() {
  return {
    name: 'TUD Spaces: Home and Office Interiors',
    short_name: 'TUD Spaces',
    description: 'See your home in 3D, price it room by room, and build it with TUD Spaces.',
    id: B + '/',
    start_url: B + '/?source=app',
    scope: B + '/',
    display: 'standalone',
    background_color: '#FAFAF7',
    theme_color: '#0F4C5C',
    lang: 'en-IN',
    categories: ['lifestyle', 'shopping', 'business'],
    icons: [
      { src: B + '/assets/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: B + '/assets/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: B + '/assets/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Get my free 3D design', url: B + '/#start' },
      { name: 'Price calculator', url: B + '/price-calculator/' },
      { name: 'Design your home', url: B + '/design-your-home/' },
    ],
  };
}
