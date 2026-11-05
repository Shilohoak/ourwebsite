import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Award, Heart, GraduationCap, FileCheck, Stethoscope } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Shiloh Oak Behavioral Health",
  description:
    "Learn about Chinwe A. Ojiyi, DNP, PMHNP-BC and Shiloh Oak Behavioral Health. Board-certified psychiatric care for individuals and families in Texas and New Mexico.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#f4eee7] text-[#434856] min-h-screen">
      {/* 1. HERO BANNER (Dark Green rounded bottom right) */}
      <section className="relative overflow-hidden bg-[#3e5e49] text-white rounded-br-[100px] py-20 px-6 sm:px-12 text-center">
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none flex items-center justify-center">
          <Image
            src="/images/Frame-14.svg"
            alt=""
            width={800}
            height={800}
            className="object-contain"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal">
            About us
          </h1>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed font-light">
            We believe deeply that mental health care should be accessible, supportive, and tailored to your unique life circumstances.
          </p>
        </div>
      </section>

      {/* 2. INSURANCE PARTNERS */}
      <section className="py-8 bg-[#f4eee7] border-b border-[#3e5e49]/20">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-center gap-6">
          <h6 className="text-xs uppercase font-bold tracking-wider text-[#1b1f29] shrink-0 font-heading">
            OUR INSURANCE PARTNERS:
          </h6>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full items-center">
            <div className="bg-white rounded-xl shadow-sm px-4 py-2.5 flex items-center justify-center h-16">
              <Image
                src="/images/united-healthcare.png"
                alt="United Healthcare"
                width={140}
                height={35}
                className="max-h-9 object-contain"
              />
            </div>
            <div className="bg-white rounded-xl shadow-sm px-4 py-2.5 flex items-center justify-center h-16">
              <Image
                src="/images/cigna.jpg"
                alt="Cigna Healthcare"
                width={110}
                height={35}
                className="max-h-9 object-contain"
              />
            </div>
            <div className="bg-white rounded-xl shadow-sm px-4 py-2.5 flex items-center justify-center h-16">
              <Image
                src="/images/quest.jpg"
                alt="Quest Behavioral Health"
                width={130}
                height={35}
                className="max-h-9 object-contain"
              />
            </div>
            <div className="bg-white rounded-xl shadow-sm px-4 py-2.5 flex items-center justify-center h-16">
              <Image
                src="/images/optum-health.jpg"
                alt="Optum Health"
                width={130}
                height={35}
                className="max-h-8 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPASSIONATE, FLEXIBLE MENTAL HEALTH CARE */}
      <section className="py-20 bg-[#f4eee7]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1f29] font-normal leading-tight">
            Compassionate, Flexible Mental Health Care &mdash; In Person or Online
          </h2>
          <p className="text-base sm:text-lg text-[#434856] leading-relaxed">
            At Shiloh Oak Behavioral Health PLLC, we believe that mental health care should be
            accessible, supportive, and personalized to fit your life. Whether you&apos;re navigating
            anxiety, depression, ADHD, trauma, or life transitions, we offer comprehensive
            evaluations and medication management designed to help you thrive.
          </p>
        </div>
      </section>

      {/* 4. MEET CHINWE OJIYI */}
      <section className="py-16 bg-[#f4eee7]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="/images/chinwe-ojiyi.jpg"
                alt="Chinwe A. Ojiyi, DNP, PMHNP-BC"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase font-bold tracking-widest text-[#3e5e49] block font-heading">
              MEET OUR FOUNDER
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1b1f29] font-normal">
              Chinwe A. Ojiyi, DNP, PMHNP-BC
            </h2>
            <p className="font-semibold text-base text-[#1b1f29]">
              Board-Certified Psychiatric Mental Health Nurse Practitioner
            </p>
            <p className="text-sm sm:text-base text-[#434856] leading-relaxed">
              Dr. Chinwe Ojiyi is a doctoral-prepared, board-certified psychiatric nurse practitioner
              licensed in Texas and New Mexico. With advanced clinical training and years of dedicated
              practice, she provides individualized diagnostic evaluations and evidence-based
              medication management for children (ages 6+), adolescents, and adults.
            </p>
            <p className="text-sm sm:text-base text-[#434856] leading-relaxed">
              Her holistic clinical approach recognizes that emotional wellness is deeply tied to
              physical health, lifestyle, family dynamics, and personal purpose. She partners with
              patients to craft achievable treatment paths rooted in empathy and mutual respect.
            </p>
            <div className="pt-4">
              <a
                href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#3e5e49] hover:bg-[#2d4536] text-white text-xs font-bold tracking-wider uppercase px-7 py-3 rounded-full transition-all"
              >
                BOOK WITH NURSE CHINWE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CREDENTIALS & VALUES GRID */}
      <section className="py-20 bg-[#f4eee7]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1b1f29] font-normal text-center mb-12">
            Why Patients Trust Shiloh Oak
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                Doctor of Nursing Practice (DNP)
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                Doctoral-level expertise in psychiatric diagnostic evaluations and pharmacology.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <FileCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                Licensed in TX &amp; NM
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                Licensed to provide in-person and secure telehealth sessions across Texas and New Mexico.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                PMHNP-BC Certified
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                Board-certified by the American Nurses Credentialing Center (ANCC).
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                Evidence-Based Care
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                Clinically proven treatments combined with compassionate, patient-centered guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM BANNER */}
      <section className="py-12 bg-[#f4eee7] mb-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#3e5e49] text-white rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden shadow-md">
            <div className="relative z-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-3">
                Ready to Take the Next Step?
              </h2>
              <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                Schedule your free 15-minute consultation to see how we can help you or your loved one.
              </p>
              <a
                href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white hover:bg-[#f4eee7] text-[#3e5e49] text-xs font-bold tracking-wider uppercase px-8 py-3.5 rounded-full shadow transition-all font-heading"
              >
                SCHEDULE CONSULTATION
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
