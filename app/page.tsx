import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Specialties } from "@/components/specialties"
import { About } from "@/components/about"
import { Reviews } from "@/components/reviews"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Specialties />
      <About />
      <Reviews />
      <CTA />
      <Footer />
    </main>
  )
}
