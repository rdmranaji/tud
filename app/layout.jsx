import Layout from '@/components/Layout';
import { SITE } from '@/data/site';
import '@/styles.css';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  metadataBase: new URL(SITE.domain),
  applicationName: SITE.name,
  manifest: BASE + '/manifest.webmanifest',
  icons: { icon: BASE + '/assets/favicon-32.png', apple: BASE + '/assets/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'TUD Spaces', statusBarStyle: 'default' },
  formatDetection: { telephone: true },
};
export const viewport = { themeColor: '#FAFAF7', width: 'device-width', initialScale: 1 };

function tracking() {
  let s = '';
  if (SITE.gtm) s += `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtm}');`;
  if (SITE.gads && SITE.gads_lead_label) s += `window.TUD_ADS='${SITE.gads}/${SITE.gads_lead_label}';`;
  if (SITE.meta_pixel) s += `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${SITE.meta_pixel}');fbq('track','PageView');`;
  return s;
}
const gid = SITE.ga4 || SITE.gads;

export default function RootLayout({ children }) {
  const t = tracking();
  return <html lang="en-IN">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Manrope:wght@400..700&display=swap" />
      {gid && <script async src={`https://www.googletagmanager.com/gtag/js?id=${gid}`} />}
      {gid && <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());${[SITE.ga4, SITE.gads].filter(Boolean).map((x) => `gtag('config','${x}');`).join('')}` }} />}
      {t && <script dangerouslySetInnerHTML={{ __html: t }} />}
    </head>
    <body><Layout>{children}</Layout></body>
  </html>;
}
