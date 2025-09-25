import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { ValueProps } from '@/components/value-props'
import { HowItWorks } from '@/components/how-it-works'
import { PreviewDemo } from '@/components/preview-demo'
import { Testimonials } from '@/components/testimonials'
import { Pricing } from '@/components/pricing'
import { FAQ } from '@/components/faq'
import { CTABanner } from '@/components/cta-banner'
import { Footer } from '@/components/footer'
import { jsonLd } from '@/lib/seo'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main>
        <Hero />
        <ValueProps />
        <HowItWorks />
        <PreviewDemo />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTABanner />
      </main>

      <Footer />
    </div>
  )
}