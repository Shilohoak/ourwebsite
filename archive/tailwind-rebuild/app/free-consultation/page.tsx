"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, CheckCircle2, ShieldCheck, Calendar, ArrowRight, Phone } from "lucide-react";

export default function FreeConsultationPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#f4eee7] to-white py-16 border-b border-gray-100">
        <div className="container-custom text-center max-w-3xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#eafdf0] text-[#3e5e49] text-xs font-semibold tracking-wider uppercase font-heading">
            Zero Cost • 15 Minutes
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#1b1f29] font-bold">
            Schedule a Consultation
          </h1>
          <h4 className="text-xl sm:text-2xl font-serif text-[#3e5e49] font-medium">
            We cater for Individual or family Psychiatric need
          </h4>
          <p className="text-base text-[#434856] leading-relaxed font-light">
            Take 15 minutes to speak directly with Chinwe A. Ojiyi, APRN, PMHNP-BC. Discuss your goals, ask questions about treatment, and explore how we can support you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-[#faf8f5]">
        <div className="container-custom max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Left: What to expect */}
            <div className="md:col-span-5 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
                <h3 className="font-serif font-bold text-xl text-[#1b1f29]">
                  What Happens in 15 Minutes?
                </h3>
                <ul className="space-y-3 text-sm text-[#434856] font-light">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
                    <span>Brief discussion of current symptoms or concerns</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
                    <span>Overview of our medication and clinical approach</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
                    <span>Verification of insurance benefits and state licensing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
                    <span>Mutual assessment if we are the right clinical fit</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-[#3e5e49] text-white rounded-3xl space-y-3 shadow-md">
                <h4 className="font-heading font-bold text-base">
                  Need an Immediate Calendar Slot?
                </h4>
                <p className="text-xs text-emerald-100 leading-relaxed font-light">
                  Skip the back-and-forth email scheduling. Book directly onto our calendar using Alma:
                </p>
                <div className="pt-2">
                  <a
                    href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#3e5e49] text-xs font-semibold hover:bg-emerald-50 transition-colors"
                  >
                    Instant Alma Booking <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Request Form */}
            <div className="md:col-span-7">
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-[#1b1f29] mb-2">
                  Request a Free Consultation Call
                </h3>
                <p className="text-sm text-[#434856] mb-6 font-light">
                  Fill in your details below and we will contact you to confirm a call time.
                </p>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-[#eafdf0] border border-emerald-200 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-200 text-[#3e5e49] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-serif font-bold text-[#1b1f29]">
                      Consultation Request Received!
                    </h4>
                    <p className="text-sm text-gray-600">
                      We look forward to speaking with you. Our clinical coordinator will reach out shortly.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1 font-heading">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Doe"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e5e49]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1 font-heading">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="(210) 000-0000"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e5e49]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1 font-heading">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jane@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e5e49]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1 font-heading">
                          State of Residence *
                        </label>
                        <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e5e49] bg-white">
                          <option>Texas</option>
                          <option>New Mexico</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1 font-heading">
                          Best Time of Day
                        </label>
                        <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3e5e49] bg-white">
                          <option>Morning (9 AM - 12 PM)</option>
                          <option>Afternoon (12 PM - 4 PM)</option>
                          <option>Evening (4 PM - 7 PM)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button type="submit" className="btn-primary w-full py-3">
                        Request Free Consultation
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
