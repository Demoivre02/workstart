"use client"

import Image from "next/image"
import Link from "next/link"
import star from "@/public/svg/Star.svg"

export default function AboutHero() {
  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 pt-10 sm:pt-12 md:pt-16 pb-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xs sm:text-sm text-blue-500 font-semibold my-2">About WorkStart</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] max-w-6xl mx-auto font-black text-[#08171F] leading-tight">
          Empowering the Next Generation of Tech <span className="flex items-center justify-center">
            <Image src={star} alt="Talent" width={10} height={10} className="w-[56px] h-[56px] object-cover"/>
            Talent</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-lg max-w-5xl mt-4 mx-auto">
          At WorkStart, we're breaking barriers to tech careers through free learning, hands-on projects, and mentorship for all.
        </p>
        <div className="mt-6">
          <Link href="/coming-soon" className="inline-block px-5 py-2.5 bg-[#0D2A4A] text-white text-sm font-semibold rounded-md hover:opacity-90 transition">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  )
}

