import type { Metadata } from 'next'
import HeroSlider from '@/components/hero/HeroSlider'
import ProductsSection from '@/components/products/ProductsSection'
import TechnicalInsights from '@/components/TechnicalInsights'
import CertificationsPreview from '@/components/CertificationsPreview'
import DistributorCTA from '@/components/DistributorCTA'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.parulchemicals.in'),
  title: 'Triethyl Citrate (TEC) & Diethyl Phthalate (DEP) Manufacturer, India | Parul Chemicals',
  description:
    'Manufacturer of high-purity Diethyl Phthalate (DEP) and Triethyl Citrate (TEC) in Vadodara, Gujarat, India, serving pharmaceutical, food, fragrance, and cosmetics industries.',
  alternates: {
    canonical: 'https://www.parulchemicals.in',
  },
  openGraph: {
    title: 'Triethyl Citrate (TEC) & Diethyl Phthalate (DEP) Manufacturer, India | Parul Chemicals',
    description:
      'Manufacturer of high-purity Diethyl Phthalate (DEP) and Triethyl Citrate (TEC) in Vadodara, Gujarat, India, serving pharmaceutical, food, fragrance, and cosmetics industries.',
    url: 'https://www.parulchemicals.in',
    siteName: 'Parul Chemicals',
    locale: 'en_IN',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ProductsSection />
      <TechnicalInsights />
      <CertificationsPreview />
      <DistributorCTA />
      <Testimonials />
      <FAQ />
    </>
  )
}
