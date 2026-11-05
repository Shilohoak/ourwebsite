import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Portal - Shiloh Oak Behavioral Health",
  description:
    "Login to easily manage your payments, billing, and appointments via the Shiloh Oak patient portal.",
};

export default function CustomerCabinetPage() {
  return (
    <div className="bg-[#f4eee7] text-[#434856] min-h-[calc(100vh-140px)] py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1b1f29] font-normal leading-tight">
              Our patient Portal
            </h1>
            <p className="text-base sm:text-lg text-[#434856] leading-relaxed max-w-lg">
              Login to easily manage all of your payments and invoices. Pay your bill on the our
              portal. The ease of recurring payments, get access to your payment history, pay your
              bill on the our portal.
            </p>
            <div className="pt-2">
              <a
                href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#3e5e49] hover:bg-[#2d4536] text-white text-xs font-bold tracking-wider uppercase px-8 py-3.5 rounded-full shadow transition-all font-heading"
              >
                Customer Dashboard
              </a>
            </div>
          </div>

          {/* Right Column: Portal Hero Photo */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/portal-hero.webp"
                alt="Shiloh Oak Patient Consultation Session"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
