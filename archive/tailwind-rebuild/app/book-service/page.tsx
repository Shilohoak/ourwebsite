"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, ShieldCheck, ArrowRight, Clock, Check, Phone, Video, MapPin, CheckCircle2 } from "lucide-react";

export default function BookServicePage() {
  const [selectedService, setSelectedService] = useState(0);
  const [selectedModality, setSelectedModality] = useState("telehealth");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const services = [
    {
      id: 0,
      name: "Initial Comprehensive Psychiatric Evaluation",
      time: "60 - 90 mins",
      price: "In-Network / Self-Pay",
      desc: "Full psychiatric assessment, clinical diagnostic workup, medical history review, and personalized treatment plan formulation.",
    },
    {
      id: 1,
      name: "Psychiatric Follow-up & Medication Management",
      time: "20 - 30 mins",
      price: "In-Network / Self-Pay",
      desc: "Ongoing evaluation of symptom response, medication monitoring, dose titration, and continuous clinical support.",
    },
    {
      id: 2,
      name: "ADHD Comprehensive Evaluation & Treatment",
      time: "60 mins",
      price: "In-Network / Self-Pay",
      desc: "Specialized clinical ADHD testing, executive functioning assessment, and multimodal treatment for children (6+), teens & adults.",
    },
    {
      id: 3,
      name: "Accommodation & Emotional Support Animal (ESA) Letter",
      time: "45 mins",
      price: "Clinical Evaluation",
      desc: "Formal psychiatric assessment and documentation for ESA housing accommodations, academic 504/IEP, or workplace requests.",
    },
    {
      id: 4,
      name: "Free 15-Minute Informational Consultation",
      time: "15 mins",
      price: "Free ($0)",
      desc: "Introductory phone call to ask questions, review insurance coverage, and ensure our practice is the right fit.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#f4eee7] to-white py-16 border-b border-gray-100">
        <div className="container-custom text-center max-w-3xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#eafdf0] text-[#3e5e49] text-xs font-semibold tracking-wider uppercase font-heading">
            Direct Scheduling
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#1b1f29] font-bold">
            Book Service
          </h1>
          <p className="text-base sm:text-lg text-[#434856] leading-relaxed font-light">
            We provide comprehensive psychiatric care designed to help everyone at any stage they are. Select a service below to reserve your appointment.
          </p>
        </div>
      </section>

      {/* Booking Form Interface */}
      <section className="py-20 bg-[#faf8f5]">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Step Header */}
            <div className="bg-[#3e5e49] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-emerald-200 uppercase tracking-widest font-heading">
                  Online Booking Engine
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
                  Choose Your Appointment Type
                </h3>
              </div>
              <a
                href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#3e5e49] text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-emerald-50 transition-colors shrink-0"
              >
                Instant Alma Calendar <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Service Selector */}
            <div className="p-6 sm:p-10 space-y-8">
              {/* Step 1: Services List */}
              <div className="space-y-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-heading">
                  Step 1: Select Service
                </label>
                <div className="grid grid-cols-1 gap-3.5">
                  {services.map((svc) => (
                    <div
                      key={svc.id}
                      onClick={() => setSelectedService(svc.id)}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        selectedService === svc.id
                          ? "bg-[#eafdf0]/50 border-[#3e5e49] ring-2 ring-[#3e5e49]/20 shadow-sm"
                          : "bg-white border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              selectedService === svc.id
                                ? "border-[#3e5e49] bg-[#3e5e49]"
                                : "border-gray-300"
                            }`}
                          >
                            {selectedService === svc.id && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                            )}
                          </span>
                          <h4 className="font-heading font-bold text-base text-[#1b1f29]">
                            {svc.name}
                          </h4>
                        </div>
                        <p className="text-xs text-[#434856] pl-6.5 font-light leading-relaxed">
                          {svc.desc}
                        </p>
                      </div>

                      <div className="sm:text-right pl-6.5 sm:pl-0 shrink-0">
                        <span className="inline-block text-xs font-semibold text-[#3e5e49] bg-white px-3 py-1 rounded-full border border-emerald-200">
                          {svc.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Modality Selector */}
              <div className="space-y-4 pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 font-heading">
                  Step 2: Choose Visit Format
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    onClick={() => setSelectedModality("telehealth")}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                      selectedModality === "telehealth"
                        ? "bg-[#eafdf0]/50 border-[#3e5e49] ring-2 ring-[#3e5e49]/20"
                        : "bg-white border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Video className="w-6 h-6 text-[#3e5e49] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-heading font-bold text-sm text-[#1b1f29]">
                        Telehealth Video Visit
                      </h5>
                      <p className="text-xs text-gray-500 mt-1 font-light">
                        Available statewide for residents in Texas &amp; New Mexico.
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => setSelectedModality("in-person")}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                      selectedModality === "in-person"
                        ? "bg-[#eafdf0]/50 border-[#3e5e49] ring-2 ring-[#3e5e49]/20"
                        : "bg-white border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <MapPin className="w-6 h-6 text-[#3e5e49] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-heading font-bold text-sm text-[#1b1f29]">
                        In-Person Appointment
                      </h5>
                      <p className="text-xs text-gray-500 mt-1 font-light">
                        At our clinic: 3903 Wiseman Blvd #101B, San Antonio, TX.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a
                  href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto px-8 py-3.5 shadow-md flex items-center justify-center gap-2"
                >
                  Continue to Select Date &amp; Time on Alma <ArrowRight className="w-4 h-4" />
                </a>
                <a href="tel:2103389701" className="text-xs font-semibold text-gray-600 hover:text-[#3e5e49] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Or call us: (210) 338-9701
                </a>
              </div>
            </div>
          </div>

          {/* Insurance Information Box */}
          <div className="mt-12 p-8 bg-white rounded-3xl border border-gray-200/80 space-y-4">
            <h4 className="font-serif font-bold text-xl text-[#1b1f29]">
              Insurance &amp; Payment Options
            </h4>
            <p className="text-sm text-[#434856] leading-relaxed font-light">
              We proudly accept Optum, Blue Cross and Blue Shield of Texas, Aetna, Cigna, UnitedHealthcare, and self-pay clients. Your exact copay and deductible are verified before your appointment so there are zero surprise bills.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-gray-600 font-heading">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#3e5e49]" /> Verified Ahead of Time
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#3e5e49]" /> HSA / FSA Cards Accepted
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#3e5e49]" /> Superbills Available for Out-of-Network
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
