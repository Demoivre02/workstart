"use client"

import Image from "next/image"
import whatisworkstart from "@/public/images/whatisworkstart.png"


export default function WhatIsWorkStart() {
  return (
    <div className="max-w-7xl mx-auto my-8 flex items-center justify-between">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-0.5 w-16 bg-[#0D2A4A]" />
          <p className="text-[#0D2A4A] md:text-[20px] uppercase tracking-widest font-bold">Premium Service</p>
        </div>
        <h2 className="text-base sm:text-[32px] font-bold text-[#0D2A4A] mb-4">What is WorkStart?</h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-[508px] mb-6">
          WorkStart is a career launchpad for aspiring tech professionals. We offer free learning paths, hands-on
          projects, mentorship, and portfolio-building tools to help individuals become job‑ready — no experience or
          degree required.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Image 
          src={whatisworkstart} 
          alt="City buildings" 
          width={640} 
          height={480} 
          className="md:w-[605px] md:h-[382px] object-cover rounded-2xl" 
        />
        
      </div>
    </div>
  )
}

