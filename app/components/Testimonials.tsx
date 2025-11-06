"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import testimonialsImage from "@/public/images/testimonials.png"
import nancy from "@/public/images/nancy.png"

export default function TestimonialsSection() {
  const [activePage, setActivePage] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(3)

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        // Mobile: 1 item
        setItemsPerPage(1)
      } else if (window.innerWidth < 1024) {
        // Tablet: 2 items
        setItemsPerPage(2)
      } else {
        // Desktop: 3 items
        setItemsPerPage(3)
      }
    }

    updateItemsPerPage()
    window.addEventListener('resize', updateItemsPerPage)
    return () => window.removeEventListener('resize', updateItemsPerPage)
  }, [])

  const testimonialItems = [
    {
      id: 1,
      text: "Using this platform has been of great help. The ability to gain access to various job offers and mentors has helped me in my career journey.",
      name: "Nancy Joseph",
      role: "Aspiring Professional",
      avatar: nancy
    },
    {
      id: 2,
      text: "Using this platform has been of great help. The ability to gain access to various job offers and mentors has helped me in my career journey.",
      name: "ope Joseph",
      role: "Aspiring Professional",
      avatar: nancy
    },
    {
      id: 3,
      text: "Using this platform has been of great help. The ability to gain access to various job offers and mentors has helped me in my career journey.",
      name: "david Joseph",
      role: "Aspiring Professional",
      avatar: nancy
    },
    {
      id: 4,
      text: "I found mentors quickly and improved my portfolio with real projects.",
      name: "Amina Bello",
      role: "Junior Developer",
      avatar: nancy
    },
    {
      id: 5,
      text: "Clear learning paths helped me transition careers confidently.",
      name: "Chris O.",
      role: "Career Switcher",
      avatar: nancy
    },
    {
      id: 6,
      text: "Team projects made learning practical and engaging for me.",
      name: "Lara D.",
      role: "Student",
      avatar: nancy
    }
  ]

  const totalPages = Math.ceil(testimonialItems.length / itemsPerPage)
  const startIndex = activePage * itemsPerPage
  const currentItems = testimonialItems.slice(startIndex, startIndex + itemsPerPage)

  // Reset to first page when itemsPerPage changes
  useEffect(() => {
    setActivePage(0)
  }, [itemsPerPage])

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl p-4 sm:p-6 md:p-8 bg-[#F9FAFC] rounded-2xl md:rounded-3xl relative md:min-h-[500px] lg:min-h-[600px]">
        <div className="grid lg:grid-cols-2 max-w-6xl mx-auto gap-8 md:gap-12 items-start">
          {/* LEFT: Image */}
          <div className="rounded-2xl md:rounded-3xl overflow-hidden order-2 lg:order-1">
            <Image
              src={testimonialsImage}
              height={300}
              width={300}
              alt="Happy user"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* RIGHT: Content */}
          <div className="w-full lg:max-w-[427px] order-1 lg:order-2">
            {/* Header */}
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="w-12 sm:w-16 h-0.5 sm:h-1 bg-[#0D2A4A]"></div>
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#0D2A4A]">Testimonials</h2>
            </div>

            {/* Main Heading */}
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0D2A4A] mb-4 sm:mb-6 leading-tight">
              1000+ Happy Users Said To Us They Are Satisfied
            </h3>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base mb-8 sm:mb-10 md:mb-12">
              Various individuals from different areas have quite a lot of positive things to be said about our platform.
            </p>

            {/* Testimonial Cards (responsive per page) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8 lg:absolute lg:bottom-0 lg:right-0 lg:w-[80%] lg:z-10">
              {currentItems.map((item) => (
                <div key={item.id} className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg">
                  <div className="text-blue-600 text-3xl sm:text-4xl font-serif mb-2 sm:mb-3">"</div>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">{item.text}</p>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-[#0D2A4A] text-xs sm:text-sm truncate">{item.name}</h4>
                      <p className="text-slate-500 text-xs truncate">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination (by page) */}
            <div className="flex gap-2 justify-center lg:justify-start lg:absolute lg:bottom-[-40px] lg:right-0 lg:w-[80%] mt-6 sm:mt-8 lg:mt-0">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActivePage(index)}
                  className={`h-2 rounded-full transition-all ${
                    activePage === index ? "bg-[#0D2A4A] w-8" : "bg-slate-300 w-2"
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}