"use client"

import Image from "next/image"
import Link from "next/link"
import heroImage from "@/public/images/mobile-hero.png"
import herolines from "@/public/svg/herolines.svg"

export default function Hero() {
  return (
    <section className="w-full py-12   sm:py-8 md:py-12 px-4 sm:px-6 md:px-12 lg:px-20 bg-white relative overflow-hidden">
      <Image src={herolines} alt="Hero Lines" width={10} height={10} className="hidden md:block absolute top-[-20%] left-[50%] w-[10%] h-full opacity-60" />
      <Image src={herolines} alt="Hero Lines" width={10} height={10} className="hidden md:block absolute top-0 right-[20%] w-[10%] h-full opacity-60" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-8 items-center">
        {/* LEFT: TEXT CONTENT */}
        <div className="w-full md:max-w-[645px] order-2 md:order-1">
          <p className="text-xs sm:text-sm text-blue-500 font-semibold mb-2 sm:mb-3 tracking-wide">Welcome to WorkStart</p>
          <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-[56px] font-black text-slate-900 leading-tight mb-4 sm:mb-6">
            Launch Your Tech Career Learn by Doing
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-md">
            AI-personalized learning and real-world project experience for aspiring tech professionals.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link href="/coming-soon" className="px-5 sm:px-6 py-2.5 sm:py-3 bg-slate-900 text-white font-semibold text-sm sm:text-base rounded-lg hover:bg-slate-800 transition w-full sm:w-auto text-center">
              Get Started
            </Link>
            <Link href="/coming-soon" className="px-5 sm:px-6 py-2.5 sm:py-3 text-blue-400 bg-blue-100 font-semibold text-sm sm:text-base rounded-lg hover:bg-blue-200 transition w-full sm:w-auto text-center">
              Log In
            </Link>
          </div>
        </div>

        {/* RIGHT: IMAGE GRID WITH PHOTOS AND DECORATIVE ELEMENTS */}
        <div className="relative h-64 sm:h-80 md:h-96 lg:h-full min-h-[300px] sm:min-h-[400px] md:min-h-[500px] order-1 md:order-2">
          {/* Decorative blue dotted curve - top right */}
          <div className="hidden md:block absolute -top-12 right-20 w-24 h-24 lg:w-32 lg:h-32 border-2 border-dashed border-blue-300 rounded-full opacity-60" />

          {/* Decorative solid blue circle - top right corner */}
          <div className="absolute top-2 right-4 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-blue-500" />

          {/* Decorative yellow star - top right */}
          <div className="hidden sm:block absolute top-20 -right-4 text-2xl lg:text-3xl">✦</div>

          {/* Decorative yellow star - bottom center */}
          <div className="hidden sm:block absolute bottom-20 left-12 text-2xl lg:text-3xl">✦</div>

          {/* Light blue circle - bottom right */}
          <div className="hidden md:block absolute bottom-32 right-8 w-4 h-4 lg:w-6 lg:h-6 rounded-full bg-blue-200 opacity-70" />
          <Image src={heroImage} alt="Hero Image" width={1500} height={1500} className="w-full h-full object-cover rounded-lg md:rounded-none" />
        </div>
      </div>
    </section>
  )
}
