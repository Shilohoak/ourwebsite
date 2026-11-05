"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-[#f4eee7] text-[#434856] min-h-screen py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
        {/* Main Dark Green Contact Container */}
        <div className="bg-[#3e5e49] text-white rounded-br-[100px] p-8 sm:p-14 lg:p-16 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl text-white font-normal mb-4">
                  Contact Me
                </h1>
                <h2 className="font-serif text-2xl sm:text-3xl text-white/95 font-normal leading-snug mb-4">
                  Feel free to contact us for any questions and doubts
                </h2>
                <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                  At Shiloh Oak Behavioral Health PLLC, we make it easy to connect &mdash; by phone,
                  email, or our secure online form.
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-white/15">
                <div>
                  <h3 className="font-bold text-lg text-white mb-2 font-heading">
                    Office Hours
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Flexible scheduling available &mdash; including evenings and weekends by request.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">ℹ️</span>
                    <h4 className="font-bold text-base text-white font-heading">
                      In-Person Appointments
                    </h4>
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed pl-6">
                    Available at our San Antonio office by request.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">💻</span>
                    <h4 className="font-bold text-base text-white font-heading">
                      Telehealth Sessions
                    </h4>
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed pl-6">
                    Convenient, secure video visits available for patients across{" "}
                    <span className="font-semibold text-white">Texas</span> and{" "}
                    <span className="font-semibold text-white">New Mexico</span>.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15">
                <span className="text-xs uppercase font-bold tracking-wider text-white/80 block mb-3 font-heading">
                  STAY IN TOUCH
                </span>
                <div className="flex items-center gap-6">
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="space-y-4 mb-6">
                <h3 className="font-serif text-3xl text-white font-normal">
                  We would love to hear from you
                </h3>
                <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                  Whether you&apos;re ready to schedule your first appointment or simply have a
                  question, we&apos;d love to hear from you.
                </p>
              </div>

              {submitted ? (
                <div className="bg-white/10 border border-white/20 rounded-2xl p-8 text-center text-white">
                  <h4 className="text-xl font-bold mb-2">Thank you!</h4>
                  <p className="text-sm text-white/80">
                    Your message has been sent. We will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="First name"
                      className="w-full bg-white text-[#1b1f29] placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f4eee7]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Last name"
                      className="w-full bg-white text-[#1b1f29] placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f4eee7]"
                    />
                  </div>

                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    className="w-full bg-white text-[#1b1f29] placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f4eee7]"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Subject"
                    className="w-full bg-white text-[#1b1f29] placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f4eee7]"
                  />

                  <textarea
                    rows={5}
                    required
                    placeholder="Your message"
                    className="w-full bg-white text-[#1b1f29] placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f4eee7]"
                  />

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="bg-white hover:bg-[#f4eee7] text-[#3e5e49] text-xs font-bold tracking-wider uppercase px-8 py-3.5 rounded-full shadow transition-all font-heading"
                    >
                      SEND MESSAGE
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
