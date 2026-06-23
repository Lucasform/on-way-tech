import { Hero } from '../components/sections/Hero'
import { TrustStrip } from '../components/sections/TrustStrip'
import { TechStrip } from '../components/sections/TechStrip'
import { ProductsSection } from '../components/sections/ProductsSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { FeaturesSection } from '../components/sections/FeaturesSection'
import { StatsSection } from '../components/sections/StatsSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { PricingSection } from '../components/sections/PricingSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { FAQSection } from '../components/sections/FAQSection'
import { CTASection } from '../components/sections/CTASection'
import { Seo } from '../components/Seo'

export function Home() {
  return (
    <>
      <Seo
        title="On Way Tech — SaaS, IA e produtos tech sob medida"
        description="Produtos digitais prontos para a sua marca, inteligência artificial e software sob medida. Conheça On Way Financial, Education e Condo."
        path="/"
      />
      <Hero />
      <TrustStrip />
      <TechStrip />
      <ProductsSection />
      <ServicesSection />
      <FeaturesSection />
      <StatsSection />
      <ProcessSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  )
}
