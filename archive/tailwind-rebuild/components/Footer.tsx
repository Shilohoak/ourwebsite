import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#f4eee7] text-[#434856] pt-16 pb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-[170px] h-[40px]">
                <Image
                  src="/images/logo.png"
                  alt="Shiloh Oak Behavioral Health PLLC"
                  width={170}
                  height={40}
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-[#434856] leading-relaxed max-w-xs">
              Compassionate, Flexible Mental Health Care Starting Ages 6.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-2xl text-[#1b1f29] mb-5 font-normal">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#434856]">
              <li>
                <Link
                  href="/live-online-sessions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Psychiatric Evaluations
                </Link>
              </li>
              <li>
                <Link
                  href="/live-online-sessions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  ADHD Treatment
                </Link>
              </li>
              <li>
                <Link
                  href="/live-online-sessions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Medication Management
                </Link>
              </li>
              <li>
                <Link
                  href="/live-online-sessions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Anxiety &amp; Depression Support
                </Link>
              </li>
              <li>
                <Link
                  href="/live-online-sessions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Eating Disorder Care
                </Link>
              </li>
              <li>
                <Link
                  href="/live-online-sessions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Accommodation Letters
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful link */}
          <div>
            <h3 className="font-serif text-2xl text-[#1b1f29] mb-5 font-normal">
              Useful link
            </h3>
            <ul className="space-y-2.5 text-sm text-[#434856]">
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/our-blog"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Our Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/personal-assessment"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Personal Assessment
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-[#3e5e49] transition-colors block"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl text-[#1b1f29] mb-5 font-normal">
              Contact Info
            </h3>
            <div className="space-y-3 text-sm text-[#434856]">
              <p>Shiloh Oak Behavioral Health PLLC,</p>
              <p>3903 Wiseman Blvd #101B, San Antonio, TX 78251</p>
              <p className="pt-2">
                <a
                  href="tel:2103389701"
                  className="hover:text-[#3e5e49] transition-colors"
                >
                  (210) 338-9701
                </a>
                {", "}
                <a
                  href="mailto:support@shilohoak.org"
                  className="hover:text-[#3e5e49] transition-colors"
                >
                  support@shilohoak.org
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#3e5e49]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#434856]">
          <p>© {new Date().getFullYear()} Shiloh Oak | Powered by Shiloh Oak</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <Link href="/privacy-policy" className="hover:text-[#3e5e49]">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-[#3e5e49]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
