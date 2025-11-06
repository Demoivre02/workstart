"use client"

import whyus from "@/public/images/whyUs.png"
import Image from "next/image"
import Link from "next/link"

export default function WhyUs() {
  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
      <div>
        <Image src={whyus} alt="Why Us" width={100} height={100} className="w-full h-full object-cover"/>
      </div>

      <div className="bg-white rounded-2xl p-6  border-slate-200/60 md:w-[568px] w-full">
      <h3 className="text-xl sm:text-2xl font-bold text-[#0D2A4A] mb-4">Why US!</h3>
        <p className="text-[20px] font-semibold text-[#0D2A4A] mb-1">Our Mission & Vision</p>
        <div className="mt-4">
          <p className="text-[#1877F2] font-bold text-[20px]">Mission:</p>
          <p className="text-slate-600 text-[20px] mb-4">
            To democratize access to tech careers by combining free education with real‑world project experience and peer mentorship.
          </p>
          <p className="text-[#1877F2] font-semibold text-[20px]">Vision:</p>
          <p className="text-slate-600 text-[20px]">
            To build the most trusted launch platform for talent entering the digital economy.
          </p>
        </div>
        <Link href="/coming-soon" className="inline-block mt-6 px-5 py-2.5 bg-[#0D2A4A] text-white text-sm font-semibold rounded-md hover:opacity-90 transition w-full sm:w-auto text-center">
          Get Started
        </Link>
      </div>
    </div>
  )
}

