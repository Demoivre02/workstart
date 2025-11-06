"use client"

import { useState } from "react"
import Image from "next/image"
import togetherness from "@/public/images/togetherness.png"

interface Tab {
  id: string
  label: string
  description: string
}

export default function WhoCanUse() {
  const [activeTab, setActiveTab] = useState("learners")

  const tabs: Tab[] = [
    {
      id: "learners",
      label: "Learners",
      description:
        "Whether you're switching careers or just getting started in tech, WorkStart helps you learn practical skills, build real projects, and get job-ready with mentor support.",
    },
    {
      id: "mentors",
      label: "Mentors",
      description:
        "Support the next generation of talent by guiding learners through their career journey. Share insights, review projects, and grow your impact.",
    },
    {
      id: "employers",
      label: "Employers",
      description: "Access a pool of pre-vetted, project-ready candidates. Post jobs or gigs, review portfolios, and discover rising talent trained for real-world roles.",
    },
  ]

  return (
    <section className="bg-white border border-transparent">
      <div className="mx-auto max-w-7xl bg-[#0D2A4A] mt-4 sm:mt-8 lg:mt-16 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 rounded-2xl md:rounded-3xl">
        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12 md:mb-16">
          <div className="w-12 sm:w-16 h-0.5 sm:h-1 bg-white"></div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold">Who Can Use WorkStart?</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* LEFT: Vertical Tabs with Left Border */}
          <div className="flex flex-col gap-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left px-0 py-4 sm:py-6 md:py-8 font-medium transition border-l-4 pl-4 sm:pl-6 ${
                  activeTab === tab.id
                    ? "border-l-white text-white"
                    : "border-l-[#808080] text-slate-400 hover:text-slate-300"
                }`}
              >
                <div className="text-base sm:text-lg md:text-xl font-semibold">{tab.label}</div>
                {activeTab === tab.id && (
                  <p className="text-[#EFF2F7] text-sm sm:text-base leading-relaxed mt-2 max-w-full md:max-w-[400px]">{tab.description}</p>
                )}
              </button>
            ))}
          </div>

          {/* RIGHT: Image */}
          <div className="rounded-2xl md:rounded-3xl overflow-hidden order-first md:order-last">
            <Image
              src={togetherness}
              alt="Team collaborating with laptops"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
