import Image from "next/image"
import logo from "@/public/images/logo.png"

export default function Footer() {
    return (
      <footer className="text-white py-8 sm:py-12 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-7xl bg-[#0D2A4A] py-6 sm:py-10 md:py-16 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-16 rounded-2xl md:rounded-3xl">
          {/* Top Border Line */}
          <div className="border-t border-white/20 mb-8 sm:mb-10 md:mb-12"></div>
  
          {/* Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
            {/* Logo & Copyright */}
            <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1">
              <div className="mb-4">
                <Image 
                    src={logo} 
                    alt="WorkStart Logo"
                    width={100}
                    height={100}
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
                />
              </div>
              <p className="text-white/80 text-xs sm:text-sm">All Rights Reserved.</p>
            </div>
  
            {/* Company */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Company</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li>
                  <a href="#about" className="text-white/80 hover:text-white transition text-sm sm:text-base">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-white/80 hover:text-white transition text-sm sm:text-base">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Legal */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Legal</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li>
                  <a href="#privacy" className="text-white/80 hover:text-white transition text-sm sm:text-base">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#terms" className="text-white/80 hover:text-white transition text-sm sm:text-base">
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Support */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Support</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li>
                  <a href="#faq" className="text-white/80 hover:text-white transition text-sm sm:text-base">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact-us" className="text-white/80 hover:text-white transition text-sm sm:text-base">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
  
          {/* Bottom Border Line */}
          <div className="border-t border-white/20 mt-8 sm:mt-10 md:mt-12"></div>
        </div>
      </footer>
    )
  }