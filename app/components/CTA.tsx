"use client"
import Image from "next/image"
import Link from "next/link"
import rocket from "@/public/images/rocket.png"

export default function CTA() {
  return (
    <section className="relative py-16 md:py-24 px-6 md:px-20 bg-white overflow-hidden  ">
      <div className="absolute top-6 left-8 w-8 h-8 bg-blue-500 rounded-full" />
      <div className="absolute top-20 right-32 w-3 h-3 bg-yellow-400 rounded-full" />
      <div className="absolute bottom-32 left-20 w-2 h-2 bg-blue-300 rounded-full" />
      <div className="absolute bottom-16 right-40 w-2 h-2 bg-blue-200 rounded-full" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Ready To Launch Your Career?</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            Gain access to various professional courses, mentorship and job offers across the globe
          </p>

          <Link href="/coming-soon" className="inline-block px-8 py-3 bg-slate-900 text-white font-semibold rounded-md hover:bg-slate-800 transition">
            Get Started
          </Link>
        </div>

        <div className="relative h-80 flex items-center justify-center">
          <Image
            src={rocket}
            width={500}
            height={500}
            alt="Rocket launch celebration illustration"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  )
}
