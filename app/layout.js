import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getSettings } from '@/lib/data';
import { SITE_URL } from '@/lib/config';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'BCT IT SOLUTIONS — প্রফেশনাল আইটি সার্ভিস ও ফ্রি টুলস', template: '%s | BCT IT SOLUTIONS' },
  description: 'ওয়েবসাইট, অ্যাপ, গ্রাফিক ডিজাইন, সোশ্যাল মিডিয়া ও সাইবার সিকিউরিটি সার্ভিস, সাথে ৭০+ ফ্রি অনলাইন টুলস।',
  openGraph: { type: 'website', siteName: 'BCT IT SOLUTIONS', images: ['/logo.png'] },
  icons: { icon: '/logo.png' },
};

export default async function RootLayout({ children }) {
  const s = await getSettings();
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('bct-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}" }} />
      </head>
      <body>
        <Header name={s.site_name || 'BCT IT SOLUTIONS'} />
        <main>{children}</main>
        <Footer s={s} />
        <WhatsAppButton number={s.whatsapp} />
      </body>
    </html>
  );
}
