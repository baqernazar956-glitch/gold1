import type { Metadata, Viewport } from 'next';
import { Cairo, Space_Mono } from 'next/font/google';
import './globals.css';
import { MarketProvider } from '@/context/MarketContext';
import { AppShell } from '@/components/AppShell';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-cairo',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-space-mono',
});

export const viewport: Viewport = {
  themeColor: '#b45309',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app'),
  title: {
    default: 'بورصة العراق | أسعار الدولار والذهب اليوم في بغداد والمحافظات',
    template: '%s | بورصة العراق',
  },
  description: 'الموقع المعتمد لمتابعة أسعار صرف الدولار لحظة بلحظة في بورصة الكفاح، الحارثية، أربيل، البصرة وسعر مثقال الذهب عيار 21 و24 وحاسبة الصرف.',
  keywords: [
    'سعر الدولار في العراق',
    'سعر الدولار اليوم في بغداد',
    'سعر الدولار في بورصة الكفاح',
    'سعر الدولار في بورصة الحارثية',
    'سعر مثقال الذهب اليوم في العراق',
    'سعر مثقال الذهب عيار 21',
    'سعر الدولار في أربيل',
    'سعر الدولار في البصرة',
    'سعر الدولار في كربلاء',
    'سعر الدولار في النجف',
    'سعر الدولار في الموصل',
    'البنك المركزي العراقي CBI',
    'حاسبة الذهب العراقية',
    'حاسبة الدولار مقابل الدينار',
    'سعر غرام الذهب في العراق',
    'سعر صرف الدولار بالسوق الموازي'
  ],
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'بورصة العراق' }],
  creator: 'بورصة العراق',
  publisher: 'بورصة العراق',
  manifest: '/manifest.json',
  openGraph: {
    title: 'بورصة العراق | أسعار الذهب والدولار لحظة بلحظة',
    description: 'تتبع مباشر وموثوق لأسعار الدولار في كافة المحافظات العراقية ومثاقيل الذهب مع حاسبة تحويل فورية.',
    type: 'website',
    locale: 'ar_IQ',
    siteName: 'بورصة العراق',
    url: 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'بورصة العراق | أسعار الذهب والدولار',
    description: 'متابعة لحظية ومباشرة لأسعار الصرف والذهب في البورصات والمحافظات العراقية.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app/#website',
        url: 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app',
        name: 'بورصة العراق',
        description: 'المنصة الأولى المعتمدة لمتابعة أسعار صرف الدولار ومثاقيل الذهب في العراق',
        inLanguage: 'ar',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app/provinces?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FinancialService',
        '@id': 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app/#organization',
        name: 'بورصة العراق وأسعار الذهب',
        url: 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app',
        logo: 'https://ais-pre-olwv3xy5na35eb2oo4r5vw-254250167233.europe-west2.run.app/favicon.ico',
        areaServed: 'IQ',
        currenciesAccepted: 'IQD, USD',
        paymentAccepted: 'Cash',
        priceRange: '$$',
      },
    ],
  };

  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${spaceMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#f8f7f4] text-[#1a1a1a] font-sans min-h-screen antialiased selection:bg-[#b45309] selection:text-[#f8f7f4]" suppressHydrationWarning>
        <MarketProvider>
          <AppShell>
            {children}
          </AppShell>
        </MarketProvider>
      </body>
    </html>
  );
}

