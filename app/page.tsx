import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ValuesSection } from "@/components/values-section"
import { CategoriesSection } from "@/components/categories-section"
import { CultureSection } from "@/components/culture-section"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <CategoriesSection />
      <CultureSection />
      <SiteFooter />
    </main>
  )
}
