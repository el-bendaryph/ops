import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://www.bendaryph.com'
const brandLogo = '/bendary-assets/1f679769500545ba-image_20261126_065221.webp'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'صيدليات البنداري | رعاية صحية من القلب منذ 1980',
  description: 'صيدليات البنداري — رعاية صحية من القلب منذ 1980. ابحث في كتالوج الأدوية ومنتجات العناية، واعرف فروعنا وخدماتنا على مدار الساعة.',
  keywords: ['صيدليات البنداري', 'صيدلية', 'أدوية', 'منتجات العناية', 'صيدليات طنطا', 'El-Bendary Pharmacy'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: siteUrl,
    title: 'صيدليات البنداري - رعاية من القلب',
    description: 'اطلب دواءك، ارفع روشتتك، وتواصل مع صيدليات البنداري.',
    images: [brandLogo],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'صيدليات البنداري - رعاية من القلب',
    description: 'متجر وفروع صيدليات البنداري.',
    images: [brandLogo],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: brandLogo, type: 'image/webp' }],
    apple: brandLogo,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#C8102E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Pharmacy',
              name: 'صيدليات البنداري - El-Bendary Pharmacies',
              ...(siteUrl ? { url: siteUrl } : {}),
              telephone: '+201200400094',
              slogan: 'رعاية من القلب',
              description: 'صيدليات البنداري - متجر وفروع ومخزون وشات موحد BenDa ChaT',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'EG',
                addressLocality: 'Tanta',
              },
              openingHours: 'Mo-Su 00:00-24:00',
              priceRange: 'EGP',
            }),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        {process.env.NODE_ENV === 'production' && <SpeedInsights />}
      </body>
    </html>
  )
}
