"use client"
import Image from "next/image"
import glasses from "@/public/images/glasses.png"
import book from "@/public/svg/book.png"
import global from "@/public/svg/global.svg"
import teacher from "@/public/svg/teacher.svg"

interface Benefit {
  title: string
  desc: string
  icon: string
}

export default function Benefits() {
  const benefits: Benefit[] = [
    {
      title: "Personalized Learning Pathway",
      desc: "Unlock your full potential with tailored learning pathways that adapt to your unique needs, interest and learning style.",
      icon: book
    },
    {
      title: "Real-World Experience",
      desc: "Bridge the gap between theory and practice with real-world experience that prepares you for the challenges of your chosen career",
      icon: global
    },
    {
      title: "Career-Ready Skills",
      desc: "Launch your career with confidence and clarity, equipped with the skills, knowledge and mindset demanded by top employers.",
      icon: teacher
    },
  ]



  return (
    <section className="relative bg-[#fff]">
      <div className="max-w-7xl mx-auto bg-[#F9FAFC] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 shadow-2xl rounded-2xl md:rounded-3xl">
        <div className="gap-8 md:gap-12 items-start relative">
          {/* Left side - heading and cards */}
          <div className="w-full relative z-10">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="h-0.5 w-12 sm:w-16 bg-[#0D2A4A]" />
              <p className="text-[#0D2A4A] text-xs uppercase tracking-widest font-bold">Key Benefits</p>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D2A4A] mb-8 sm:mb-10 md:mb-12 leading-tight max-w-full md:max-w-[646px]">
              Benefits That Matter: Transform your future with our unique approach
            </h2>

            <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-6 items-stretch sm:items-center">
              {benefits.map((benefit, i) => {
                return (
                  <div key={i} className="flex flex-col rounded-xl w-full sm:flex-1 lg:w-[350px] p-4 sm:p-6 bg-[#FFFFFF] lg:h-[304px] h-full lg:justify-between justify-start items-start">
                    <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-slate-300 mb-3 sm:mb-4 flex-shrink-0">
                      {benefit.icon && <Image src={benefit.icon} alt={benefit.title} width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2">{benefit.title}</h3>
                    <p className="text-slate-700 leading-relaxed text-xs sm:text-sm mb-4 flex-grow">{benefit.desc}</p>
                    <button className="bg-slate-900 text-white font-semibold px-3 sm:px-4 py-2 text-xs sm:text-sm rounded hover:bg-slate-800 transition w-full sm:w-fit">
                      Learn More
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right side - decorative illustration */}
          <div className="hidden lg:block absolute right-0 top-0 z-0 opacity-30 lg:opacity-100">
            <Image src={glasses} alt="Glasses" width={700} height={700} className="w-[60%] lg:w-[80%] h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
