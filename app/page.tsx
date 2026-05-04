import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { GlobalReachSection } from "@/components/global-reach-section"
import { FloatingButtons } from "@/components/floating-buttons"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <GlobalReachSection />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
