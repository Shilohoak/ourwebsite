import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight, CheckCircle2, ShieldCheck, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Best Mental Health Care Providers in Texas & New Mexico - Shiloh Oak",
  description:
    "Spotlight on the top 10 mental health care providers across Texas and New Mexico, and why Shiloh Oak Behavioral Health PLLC offers the premier choice.",
};

export default function BlogPost1() {
  const providers = [
    {
      num: 1,
      name: "Shiloh Oak Behavioral Health PLLC (Serving Texas & New Mexico via Telehealth & In-Person in San Antonio)",
      desc: "At Shiloh Oak, mental health care is never one-size-fits-all. We specialize in psychiatric evaluations, medication management, ADHD care, depression & anxiety support, eating disorder care, and accommodation letters (including ESA letters). Our team believes in meeting you where you are—literally. That’s why we offer both in-person visits at our San Antonio office and telehealth across Texas and New Mexico. Our goal? To provide accessible, stigma-free care that helps you find peace, clarity, and improved daily functioning.",
      highlight: true,
    },
    {
      num: 2,
      name: "Thrive Psychiatry (San Antonio, TX)",
      desc: "Known for their patient-first approach, Thrive Psychiatry offers medication management and supportive therapy for a range of conditions, with convenient telehealth options.",
    },
    {
      num: 3,
      name: "Dr. Michelle Gonzales, M.D. (Albuquerque, NM)",
      desc: "A highly respected psychiatrist, Dr. Gonzales offers thorough evaluations and tailored treatment plans for mood disorders, anxiety, and trauma, serving both teens and adults.",
    },
    {
      num: 4,
      name: "MindPath Health (Multiple TX Locations)",
      desc: "MindPath Health delivers integrated mental health services, including therapy and psychiatry, across Texas. Their network of clinicians covers a broad scope of specialties.",
    },
    {
      num: 5,
      name: "The Center for Health & Healing (Austin, TX)",
      desc: "This center combines traditional psychiatric care with holistic wellness approaches, addressing both mental and physical health in their treatment models.",
    },
    {
      num: 6,
      name: "Pine Psychiatric Care Services (Fort Worth, TX & Albuquerque, NM)",
      desc: "Pine Psychiatric specializes in personalized psychiatric care for children, adolescents, and adults, with a strong reputation for compassionate support.",
    },
    {
      num: 7,
      name: "New Mexico Wellness Center (Santa Fe, NM)",
      desc: "This clinic offers both therapy and psychiatric services, focusing on personalized treatment plans for depression, anxiety, and substance use support.",
    },
    {
      num: 8,
      name: "Focus Forward Clinic (Austin, TX)",
      desc: "While well-known for their ADHD services, Focus Forward also provides comprehensive mental health care, including treatment for depression, anxiety, and life stress.",
    },
    {
      num: 9,
      name: "Mindful Transitions Psychiatry (Dallas, TX)",
      desc: "Mindful Transitions focuses on life changes and the mental health challenges that come with them, offering medication management and therapy.",
    },
    {
      num: 10,
      name: "Balanced Mind Psychiatry (Las Cruces, NM)",
      desc: "Balanced Mind provides both in-person and telehealth psychiatric care for children, teens, and adults, with a warm, approachable provider team.",
    },
  ];

  return (
    <article className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-b from-[#f4eee7] to-white py-16 border-b border-gray-100">
        <div className="container-custom max-w-4xl text-center space-y-4">
          <Link
            href="/our-blog"
            className="inline-block text-xs font-semibold text-[#3e5e49] uppercase tracking-wider font-heading hover:underline mb-2"
          >
            ← Back to All Articles
          </Link>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1b1f29] font-bold leading-tight">
            10 Best Mental Health Care Providers in Texas &amp; New Mexico
          </h1>
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-heading">
            <span>By Chinwe A. Ojiyi, APRN</span>
            <span>•</span>
            <span>August 2025</span>
            <span>•</span>
            <span className="bg-[#eafdf0] text-[#3e5e49] px-2.5 py-0.5 rounded-full font-semibold">
              Mental Health Guide
            </span>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="container-custom max-w-3xl py-14 space-y-8 text-base text-[#434856] leading-relaxed font-light">
        <p className="text-lg text-gray-700 leading-relaxed font-normal">
          Finding the right mental health care provider can feel overwhelming, especially when you want someone who truly understands your background, listens closely, and provides care tailored to your unique circumstances.
        </p>

        <p>
          Whether you&apos;re seeking support for anxiety, depression, ADHD, trauma, or life transitions, finding a skilled and compassionate provider is the most critical first step. In this guide, we spotlight the <strong>top 10 mental health care providers in Texas and New Mexico</strong>—and share why <em>Shiloh Oak Behavioral Health PLLC</em> stands out as the premier partner for your wellness journey.
        </p>

        <div className="relative h-80 sm:h-96 w-full rounded-3xl overflow-hidden shadow-md my-8">
          <Image
            src="/images/young-people-with-books-posing-scaled.jpg"
            alt="Mental health care providers"
            fill
            className="object-cover"
          />
        </div>

        {/* List of 10 Providers */}
        <div className="space-y-8 pt-4">
          {providers.map((p) => (
            <div
              key={p.num}
              className={`p-6 sm:p-8 rounded-2xl border ${
                p.highlight
                  ? "bg-[#eafdf0]/40 border-[#3e5e49] shadow-md ring-2 ring-[#3e5e49]/20"
                  : "bg-[#faf8f5] border-gray-100"
              }`}
            >
              <h3 className="text-xl font-serif font-bold text-[#1b1f29] mb-3">
                {p.num}. {p.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#434856]">
                {p.desc}
              </p>
              {p.highlight && (
                <div className="mt-4 pt-4 border-t border-emerald-200/60 flex flex-wrap gap-4 items-center">
                  <a
                    href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs py-2 px-5"
                  >
                    Schedule With Shiloh Oak <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                  <span className="text-xs text-[#3e5e49] font-semibold">
                    Same-week availability online &amp; in-person
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Why Shiloh Oak stands out */}
        <div className="p-8 bg-[#f4eee7]/70 rounded-3xl space-y-4 my-10">
          <h3 className="text-2xl font-serif font-bold text-[#1b1f29]">
            Why Shiloh Oak is the Clear Choice
          </h3>
          <p>
            While each provider on this list offers excellent care, <strong>Shiloh Oak Behavioral Health PLLC</strong> stands out for:
          </p>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Serving both Texas and New Mexico patients with unparalleled flexibility and accessibility.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Offering specialized care for all ages starting at 6 years old through adulthood.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Providing a full spectrum of services from medication management to accommodation &amp; ESA letters.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Maintaining a truly compassionate, judgment-free clinical environment.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Giving patients the option to schedule a Free 15-Minute Consultation call beforehand.</span>
            </li>
          </ul>
        </div>

        {/* Conclusion & CTA */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-2xl font-serif font-bold text-[#1b1f29]">
            Take the First Step Toward Better Mental Health
          </h3>
          <p>
            You don&apos;t have to wait months on an intimidating waiting list. Connect with Chinwe A. Ojiyi and the Shiloh Oak team today.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book an Appointment <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <a href="tel:2103389701" className="btn-outline flex items-center gap-2">
              <Phone className="w-4 h-4" /> (210) 338-9701
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
