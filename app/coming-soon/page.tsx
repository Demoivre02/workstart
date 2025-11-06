"use client"

import Header from "../components/Header"
import Footer from "../components/footer"

export default function ComingSoonPage() {
  return (
    <main className="w-full bg-white min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0D2A4A] mb-4">
            Coming Soon
          </h1>
          <p className="text-slate-600 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto">
            We're working hard to bring you something amazing. Stay tuned!
          </p>
        </div>
      </div>
      <Footer />
    </main>
  )
}

