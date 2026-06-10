import { SmoothScrollProvider } from '@/lib/SmoothScroll'
import { PointerParallaxProvider } from '@/lib/PointerParallax'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import Header from '@/components/Header'
import Hero from '@/sections/Hero'
import WhoWeAre from '@/sections/WhoWeAre'
import Products from '@/sections/Products'
import ResourceQuality from '@/sections/ResourceQuality'
import BrandExperience from '@/sections/BrandExperience'
import CustomerExperience from '@/sections/CustomerExperience'
import Contact from '@/sections/Contact'

export default function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <Header />
        <PointerParallaxProvider>
          <main id="top">
            <Hero />
            <WhoWeAre />
            <Products />
            <ResourceQuality />
            <BrandExperience />
            <CustomerExperience />
            <Contact />
          </main>
        </PointerParallaxProvider>
      </SmoothScrollProvider>
    </LanguageProvider>
  )
}
