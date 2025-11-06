"use client"

import Image from "next/image"
import whatweoffer from "@/public/images/whatWeOffer.png"

import bookIcon from "@/public/svg/book.png"
import globalIcon from "@/public/svg/global.svg"
import teacherIcon from "@/public/svg/teacher.svg"

interface Feature {
  icon: any
  title: string
  desc: string
}

function FeatureItem({ icon, title, desc }: Feature) {
  return (
    <div className="flex items-start gap-4  md:w-[150%]">
      <div className="flex items-center justify-center  h-10 sm:w-12 sm:h-12 rounded-full border-2 border-slate-300 flex-shrink-0">
        <Image src={icon} alt={title} width={24} height={24} />
      </div>
      <div>
        <h3 className="font-bold text-[#0D2A4A] text-base sm:text-lg mb-1">{title}</h3>
        <p className="text-slate-700 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

export default function WhatWeOffer() {
  const features: Feature[] = [
    {
      icon: bookIcon,
      title: "Free Learning Tracks",
      desc: "Access curated learning paths to help you start strong in tech — no bootcamps, no fluff. Learn at your own pace using trusted free resources."
    },
    {
      icon: globalIcon,
      title: "Real‑World Projects",
      desc: "Join hands‑on, team‑based projects to apply what you learn in real time. Build a portfolio that proves your skills — not just certificates."
    },
    {
      icon: teacherIcon,
      title: "Mentorship Support",
      desc: "Get guidance from mentors already working in tech. From project reviews to career advice, you're never learning alone."
    },
    {
      icon: teacherIcon,
      title: "Job & Gig Opportunities",
      desc: "Explore openings from our employer network. Apply directly with your verified WorkStart profile."
    }
  ]

  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-20 py-10 md:mt-[5em]  border-slate-200/60 rounded-2xl">
      <div className="max-w-7xl mx-auto ">
        <div className="flex items-center justify-between  mx-auto">
          <div className="">
            <div className="flex items-center gap-3 mb-4 ">
              <div className="h-0.5 w-16 bg-[#0D2A4A]" />
              <p className="text-[#0D2A4A] text-xs uppercase tracking-widest font-bold">Premium Service</p>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0D2A4A] mb-8">What We Offer!</h2>

            <div className="grid md:grid-cols-2 gap-10  items-start">
              {/* Features */}
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <FeatureItem key={index} {...feature} />
                ))}
              </div>
            </div>
          </div>
          {/* Image collage */}
          <div className="">
            <Image src={whatweoffer} alt="What We Offer" width={100} height={100} className="w-[70%] h-full ml-[2em]"/>
          </div>
        </div>
      </div>
    </section>
  )
}

