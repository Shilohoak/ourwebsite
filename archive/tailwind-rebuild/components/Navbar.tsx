"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="w-full bg-[#f4eee7] sticky top-0 z-50 transition-all border-b border-[#3e5e49]/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Site Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <div className="relative w-[170px] h-[40px]">
            <Image
              src="/images/logo.png"
              alt="Shiloh Oak Behavioral Health PLLC"
              width={170}
              height={40}
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Menu - Center */}
        <nav className="hidden lg:flex items-center space-x-7 text-[15px] font-medium text-[#1b1f29]">
          <Link
            href="/"
            className="hover:text-[#3e5e49] transition-colors py-1"
          >
            Home
          </Link>
          <Link
            href="/about-us"
            className="hover:text-[#3e5e49] transition-colors py-1"
          >
            About Us
          </Link>
          <Link
            href="/live-online-sessions"
            className="hover:text-[#3e5e49] transition-colors py-1"
          >
            Psychiatric Sessions
          </Link>
          <Link
            href="/customer-cabinet"
            className="hover:text-[#3e5e49] transition-colors py-1"
          >
            Patient Portal
          </Link>

          {/* More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 hover:text-[#3e5e49] transition-colors py-1 focus:outline-none"
            >
              More
              <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 w-56 pt-2 z-50">
                <div className="bg-[#f4eee7] rounded-xl shadow-lg border border-[#3e5e49]/20 py-2 overflow-hidden">
                  <Link
                    href="/personal-assessment"
                    className="block px-4 py-2 text-sm text-[#1b1f29] hover:bg-white/70 hover:text-[#3e5e49] transition-colors"
                  >
                    Personal Assessment
                  </Link>
                  <Link
                    href="/our-blog"
                    className="block px-4 py-2 text-sm text-[#1b1f29] hover:bg-white/70 hover:text-[#3e5e49] transition-colors"
                  >
                    Our Blog
                  </Link>
                  <Link
                    href="/contact-us"
                    className="block px-4 py-2 text-sm text-[#1b1f29] hover:bg-white/70 hover:text-[#3e5e49] transition-colors"
                  >
                    Contact Us
                  </Link>
                  <div className="my-1.5 border-t border-[#3e5e49]/15"></div>
                  <Link
                    href="/privacy-policy"
                    className="block px-4 py-1.5 text-xs text-[#434856] hover:bg-white/70 transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms-and-conditions"
                    className="block px-4 py-1.5 text-xs text-[#434856] hover:bg-white/70 transition-colors"
                  >
                    Terms and Conditions
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Area: Call Us + Free 15 Mins Button */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="text-[14px] text-[#1b1f29]">
            <span>Call Us: </span>
            <a
              href="tel:2103389701"
              className="hover:text-[#3e5e49] transition-colors font-medium"
            >
              (210) 338-9701
            </a>
          </div>

          <a
            href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#3e5e49] hover:bg-[#2d4536] text-white text-[12px] font-bold tracking-wider uppercase px-6 py-2.5 rounded-full transition-all"
          >
            FREE 15 MINS
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-3">
          <a
            href="tel:2103389701"
            className="text-xs font-semibold text-[#1b1f29]"
          >
            (210) 338-9701
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1b1f29] hover:text-[#3e5e49] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#f4eee7] border-t border-[#3e5e49]/15 px-4 pt-3 pb-6 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            Home
          </Link>
          <Link
            href="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            About Us
          </Link>
          <Link
            href="/live-online-sessions"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            Psychiatric Sessions
          </Link>
          <Link
            href="/customer-cabinet"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            Patient Portal
          </Link>
          <Link
            href="/personal-assessment"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            Personal Assessment
          </Link>
          <Link
            href="/our-blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            Our Blog
          </Link>
          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-[#1b1f29] hover:text-[#3e5e49]"
          >
            Contact Us
          </Link>

          <div className="pt-4 flex flex-col gap-3">
            <a
              href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center bg-[#3e5e49] text-white py-3 rounded-full font-bold text-xs uppercase tracking-wider"
            >
              FREE 15 MINS
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
