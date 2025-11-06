"use client"
import Image from "next/image"
import Link from "next/link"
import logo from "@/public/images/logo.png"

export default function Header() {
  return (
    <header className="w-full bg-white">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
          <Image src={logo} alt="Logo" width={80} height={80} className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24" />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-16">
          <Link href="/about" className="text-[#08171F] hover:text-slate-900 text-sm lg:text-base transition">
            About Us
          </Link>
          <a href="#" className="text-[#08171F] hover:text-slate-900 text-sm lg:text-base transition">
            Product
          </a>
          <a href="#" className="text-[#08171F] hover:text-slate-900 text-sm lg:text-base transition">
            Contact Us
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/coming-soon" className="px-3 py-2 sm:px-4 sm:py-2 h-[40px] sm:h-[48px] w-[90px] sm:w-[120px] bg-[#C7E5F4] text-blue-600 hover:text-blue-700 font-medium text-xs sm:text-sm border border-blue-200 rounded-md hover:bg-blue-50 transition text-center flex items-center justify-center">
            Log In
          </Link>
          <Link href="/coming-soon" className="px-3 py-2 sm:px-4 sm:py-2 h-[40px] sm:h-[48px] w-[90px] sm:w-[120px] bg-[#0D2A4A] text-white font-medium text-xs sm:text-sm rounded-md hover:bg-slate-900 transition text-center flex items-center justify-center">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}
