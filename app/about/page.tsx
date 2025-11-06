"use client"

import Header from "../components/Header"
import Footer from "../components/footer"
import AboutHero from "../components/AboutHero"
import WhatIsWorkStart from "../components/WhatIsWorkStart"
import WhyUs from "../components/WhyUs"
import WhatWeOffer from "../components/WhatWeOffer"

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      <Header />
      <AboutHero />
      <WhatIsWorkStart />
      <WhyUs />

      <WhatWeOffer />
      <Footer />
    </main>
  )
}


