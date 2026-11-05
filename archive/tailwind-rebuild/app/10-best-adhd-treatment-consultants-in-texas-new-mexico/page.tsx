import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Best ADHD Treatment Consultants in Texas & New Mexico - Shiloh Oak",
  description:
    "Discover the 10 best ADHD treatment consultants and psychiatric specialists in Texas and New Mexico for children, teens, and adults.",
};

export default function BlogPost2() {
  const consultants = [
    {
      num: 1,
      name: "Shiloh Oak Behavioral Health PLLC (Serving Texas & New Mexico via Telehealth)",
      desc: "At Shiloh Oak, ADHD treatment is more than symptom control—it’s about helping clients build sustainable strategies for school, career, and daily life. Our treatment plans may include medication management, lifestyle coaching, and practical tools to manage distractions, impulsivity, and executive dysfunction. We serve clients in both Texas and New Mexico via secure telehealth, so you can get expert ADHD care from the comfort of your home.",
      highlight: true,
    },
    {
      num: 2,
      name: "Focus Forward ADHD Clinic (Austin, TX)",
      desc: "Specializing in adult ADHD, Focus Forward offers a coaching-meets-clinical model that blends behavioral strategies with medication options.",
    },
    {
      num: 3,
      name: "Dr. Michelle Gonzales, M.D. (Albuquerque, NM)",
      desc: "Dr. Gonzales is known for her thorough diagnostic process and individualized medication plans. Her work with both children and adults has earned her high marks.",
    },
    {
      num: 4,
      name: "Brainworks Neuropsychology (Dallas, TX)",
      desc: "This clinic offers in-depth neuropsychological testing for ADHD, plus follow-up support and collaboration with schools or employers.",
    },
    {
      num: 5,
      name: "Thrive Psychiatry (San Antonio, TX)",
      desc: "Thrive focuses on medication management for ADHD in adults and teens, with flexible scheduling and telehealth options for busy schedules.",
    },
    {
      num: 6,
      name: "Dr. Robert Hall, M.D. (Santa Fe, NM)",
      desc: "Dr. Hall blends psychiatry with integrative approaches, including mindfulness training, for patients who want medication combined with holistic tools.",
    },
    {
      num: 7,
      name: "Pine Psychiatric Care Services (Fort Worth, TX & Albuquerque, NM)",
      desc: "This practice offers ADHD evaluations and medication management for all ages, with an emphasis on compassionate, ongoing support.",
    },
    {
      num: 8,
      name: "ADHD Wellness Center (Houston, TX)",
      desc: "A specialist clinic for ADHD, offering tailored programs that incorporate therapy, skill-building workshops, and medication management.",
    },
    {
      num: 9,
      name: "MindPath Health (Multiple TX Locations)",
      desc: "MindPath Health provides psychiatric evaluations and ADHD treatment as part of a broader mental health service, making it easy to access complementary care.",
    },
    {
      num: 10,
      name: "Dr. Elizabeth Moreno, PMHNP-BC (Telehealth – TX & NM)",
      desc: "With a calm, empathetic style, Dr. Moreno provides ADHD evaluations and personalized treatment plans entirely through telehealth.",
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
            10 Best ADHD Treatment Consultants in Texas &amp; New Mexico
          </h1>
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-heading">
            <span>By Chinwe A. Ojiyi, APRN</span>
            <span>•</span>
            <span>August 2025</span>
            <span>•</span>
            <span className="bg-[#eafdf0] text-[#3e5e49] px-2.5 py-0.5 rounded-full font-semibold">
              ADHD &amp; Neurodiversity
            </span>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="container-custom max-w-3xl py-14 space-y-8 text-base text-[#434856] leading-relaxed font-light">
        <p className="text-lg text-gray-700 leading-relaxed font-normal">
          ADHD is more than a buzzword—it’s a lived experience that can affect focus, organization, emotional regulation, and daily productivity at work, school, and home.
        </p>

        <p>
          Whether you&apos;re an adult who has suspected ADHD for years or a parent navigating academic hurdles for your child, having the right psychiatric partner makes all the difference. From thorough evaluations to evidence-based treatment plans, ADHD care in Texas and New Mexico has some standout providers. Here are the <strong>10 best ADHD treatment consultants</strong> serving both states.
        </p>

        <div className="relative h-80 sm:h-96 w-full rounded-3xl overflow-hidden shadow-md my-8">
          <Image
            src="/images/Frame-6.jpg"
            alt="ADHD Consultation"
            fill
            className="object-cover"
          />
        </div>

        {/* List of 10 Consultants */}
        <div className="space-y-8 pt-4">
          {consultants.map((c) => (
            <div
              key={c.num}
              className={`p-6 sm:p-8 rounded-2xl border ${
                c.highlight
                  ? "bg-[#eafdf0]/40 border-[#3e5e49] shadow-md ring-2 ring-[#3e5e49]/20"
                  : "bg-[#faf8f5] border-gray-100"
              }`}
            >
              <h3 className="text-xl font-serif font-bold text-[#1b1f29] mb-3">
                {c.num}. {c.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#434856]">
                {c.desc}
              </p>
              {c.highlight && (
                <div className="mt-4 pt-4 border-t border-emerald-200/60 flex flex-wrap gap-4 items-center">
                  <a
                    href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs py-2 px-5"
                  >
                    Book an ADHD Evaluation <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                  <span className="text-xs text-[#3e5e49] font-semibold">
                    Children (6+), teens &amp; adults welcome
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Why Shiloh Oak is the Clear Choice */}
        <div className="p-8 bg-[#f4eee7]/70 rounded-3xl space-y-4 my-10">
          <h3 className="text-2xl font-serif font-bold text-[#1b1f29]">
            Why Shiloh Oak is the Clear Choice for ADHD
          </h3>
          <p>
            Every provider on this list has something valuable to offer, but <strong>Shiloh Oak Behavioral Health</strong> is unique in delivering:
          </p>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Full-spectrum ADHD care for children, teens, and working professionals.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Evidence-based clinical evaluations that look far beyond simple 5-minute checklists.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Flexible telehealth appointments that save you hours of driving and waiting.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>Academic and workplace accommodation letters to advocate for your success.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>A Free 15-Minute Consultation to discuss your goals before getting started.</span>
            </li>
          </ul>
        </div>

        {/* Conclusion */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-2xl font-serif font-bold text-[#1b1f29]">
            Take the Next Step
          </h3>
          <p>
            Living with untreated ADHD is exhausting. Let&apos;s build an action plan together so you can unlock your full potential.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Schedule ADHD Session <ArrowRight className="w-4 h-4 ml-2" />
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
