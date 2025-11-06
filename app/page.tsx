import Header from "./components/Header"
import Hero from "./components/Hero"
import HowItWorks from "./components/HowItWorks"
import Benefits from "./components/Benefits"
import WhoCanUse from "./components/WhoCanUse"
import Testimonials from "./components/Testimonials"
import CTA from "./components/CTA"
import Footer from "./components/footer"

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <HowItWorks />
      <Benefits />
      <WhoCanUse />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
