"use client"
import Image from "next/image"
import Link from "next/link"
import howitworkslines from "@/public/svg/Pathway.svg"

interface Step {
  title: string
  desc: string
}

export default function HowItWorks() {
  const steps: Step[] = [
    {
      title: "Explore",
      desc: "Find the right path with curated course tracks. Get guidance on where to begin based on your goals, interests, and skill level.",
    },
    {
      title: "Learn",
      desc: "Dive into beginner-friendly courses for clarity, engaging content, and hands-on practice—designed to build confidence and real skills.",
    },
    {
      title: "Collaborate",
      desc: "Join real-world, team-based projects. Apply what you've learned, gain feedback, and start building a portfolio that shows your potential.",
    },
    {
      title: "Launch",
      desc: "Turn experience into opportunity. Get job-ready with practical skills, industry insight, and projects that demonstrate real-world capability.",
    },
  ]

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl md:rounded-3xl bg-[#0D2A4A] text-white p-6 sm:p-8 md:p-12 lg:p-16">
          <div className="flex flex-col lg:flex-row gap-8 md:gap-12">
            {/* LEFT: Step cards in responsive grid */}
            <div className="w-full lg:w-auto lg:flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {steps.map((item: Step, index: number) => (
                  <div
                    key={index}
                    className={`bg-transparent p-4 sm:p-6 border border-[#F9FAFC] hover:border-teal-400/60 transition rounded-lg sm:rounded-none ${
                      (index === 1 || index === 3) ? "sm:translate-y-10" : ""
                    }`}
                  >
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white text-slate-950 font-bold flex items-center justify-center mb-3 sm:mb-4 text-base sm:text-lg">
                      {index + 1}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{item.title}</h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Description and CTA */}
            <div className="w-full lg:w-auto lg:flex-1 flex flex-col justify-start lg:pl-8 my-auto relative">
              <Image src={howitworkslines} alt="How it Works Lines" width={100} height={10} className="hidden lg:block absolute top-50 right-0 w-[100%] h-full opacity-60" />
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="h-0.5 w-12 sm:w-16 bg-[#F9FAFC]" />
                <p className="text-[#F9FAFC] text-xs uppercase tracking-widest font-semibold">How it Works</p>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight mb-4 sm:mb-6 max-w-md">
                Your path from beginner to job‑ready—step by step.
              </h2>
              <p className="text-slate-300 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base max-w-xl">
                Whether you're starting fresh or switching careers, our guided process helps you build real skills, work
                on meaningful projects, and launch with confidence. Just follow the steps—from exploring your options to
                landing your first opportunity.
              </p>
              <Link href="/coming-soon" className="w-full sm:w-fit px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 text-white font-semibold text-sm sm:text-base rounded-lg hover:bg-blue-700 transition text-center inline-block">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
