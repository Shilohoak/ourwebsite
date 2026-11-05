import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight, CheckCircle2, Phone, Star } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "10 Best Psychiatric Consultants in Texas & New Mexico – And Why Shiloh Oak is #1",
  description:
    "A curated guide to the top 10 psychiatric consultants across Texas and New Mexico, and why Shiloh Oak Behavioral Health PLLC earns the #1 spot.",
};

export default function BlogPost3() {
  const consultants = [
    {
      num: 1,
      name: "Shiloh Oak Behavioral Health PLLC (San Antonio, TX & Telehealth across TX/NM)",
      desc: "Why #1? We literally walk the path with you—through psychiatric evaluations, medication management, anxiety & depression support, eating disorder care, and accommodation letters. Why it matters: Your mental health journey isn't one-size-fits-all. We tailor treatment to your unique needs, provide both in-person and telehealth appointments, and serve patients starting at age 6.",
      highlight: true,
    },
    {
      num: 2,
      name: "Southwest Integrated Behavioral Health (New Mexico)",
      desc: "Located in Albuquerque, this multidisciplinary clinic includes stellar psychiatrists who use evidence-based approaches to treat mood, anxiety, and trauma disorders with holistic sensitivity.",
    },
    {
      num: 3,
      name: "Dr. Mauricio Tohen, M.D., DrPH (University of New Mexico)",
      desc: "A distinguished professor and chair at UNM, Dr. Tohen is renowned internationally for his bipolar disorder and psychotic disorder research and clinical consultations.",
    },
    {
      num: 4,
      name: "Dr. Carol Tamminga, M.D. (UT Southwestern, Dallas, TX)",
      desc: "As head of psychiatric research at UTSW, Dr. Tamminga specializes in complex mood disorders and neurobiology, setting benchmark standards for psychiatric care.",
    },
    {
      num: 5,
      name: "Professor Rajendra D. Badgaiyan, M.D. (UT Health San Antonio)",
      desc: "Dr. Badgaiyan combines clinical psychiatry with cutting-edge neuroimaging research, pioneering advanced diagnostic techniques for neuropsychiatric conditions.",
    },
    {
      num: 6,
      name: "Pine Psychiatric Care Services (Fort Worth, TX & Albuquerque, NM)",
      desc: "This private practice serves teens and adults with a holistic, compassionate model. They offer psychiatric assessments, medication management, and ongoing support.",
    },
    {
      num: 7,
      name: "All-Mercy Psychiatry & Integrative Care (Fort Worth, TX)",
      desc: "Praised for their integrative and holistic approach—blending conservative medication protocols, lifestyle recommendations, and emotional support.",
    },
    {
      num: 8,
      name: "Ross A. Brown, PMHNP-BC (Texas & New Mexico, Telehealth)",
      desc: "Specializes in mood disorders and provides LGBTQIA2S+ affirming care via telehealth, known for a nonjudgmental, highly collaborative communication style.",
    },
    {
      num: 9,
      name: "Faith Sapit, PMHNP-BC (New Mexico & Texas, Telehealth)",
      desc: "Specializing in pediatric and adult populations, providing virtual psychiatric evaluations and medication management across both states.",
    },
    {
      num: 10,
      name: "Dr. Josie Pokorny, M.D. (Southwest Integrated Behavioral Health, NM)",
      desc: "A board-certified psychiatrist with a strong academic background, bringing deep clinical acumen to complex depressive and anxiety conditions.",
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
            10 Best Psychiatric Consultants in Texas &amp; New Mexico – And Why Shiloh Oak Behavioral Health is #1
          </h1>
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-heading">
            <span>By Chinwe A. Ojiyi, APRN</span>
            <span>•</span>
            <span>August 2025</span>
            <span>•</span>
            <span className="bg-[#eafdf0] text-[#3e5e49] px-2.5 py-0.5 rounded-full font-semibold">
              Psychiatric Ranking
            </span>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="container-custom max-w-3xl py-14 space-y-8 text-base text-[#434856] leading-relaxed font-light">
        <p className="text-lg text-gray-700 leading-relaxed font-normal">
          Searching for the right psychiatric care can feel overwhelming—especially when your wellness and daily peace of mind are at stake.
        </p>

        <p>
          Whether you&apos;re struggling with chronic anxiety, ADHD, mood swings, or burnout, finding a provider who combines diagnostic expertise with genuine bedside manner is essential. That&apos;s why we compiled this curated list of the <strong>10 best psychiatric consultants in Texas and New Mexico</strong>—from respected academic institutions to boutique private practices.
        </p>

        <div className="relative h-80 sm:h-96 w-full rounded-3xl overflow-hidden shadow-md my-8">
          <Image
            src="/images/image-11.jpg"
            alt="Psychiatric consultation expert"
            fill
            className="object-cover object-top"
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
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-serif font-bold text-[#1b1f29]">
                  {c.num}. {c.name}
                </h3>
                {c.highlight && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3e5e49] bg-white px-2.5 py-1 rounded-full shadow-sm font-heading">
                    <Star className="w-3.5 h-3.5 fill-[#3e5e49]" /> Ranked #1
                  </span>
                )}
              </div>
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
                    Book with Chinwe Ojiyi <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                  <span className="text-xs text-[#3e5e49] font-semibold">
                    In-person San Antonio &amp; virtual across TX/NM
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Why Shiloh Oak is #1 */}
        <div className="p-8 bg-[#f4eee7]/70 rounded-3xl space-y-4 my-10">
          <h3 className="text-2xl font-serif font-bold text-[#1b1f29]">
            Why Shiloh Oak Comes Out on Top
          </h3>
          <p>
            Every provider on this list is exceptional. But <strong>Shiloh Oak Behavioral Health PLLC</strong> earns the top spot because:
          </p>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>We provide comprehensive, flexible care for diverse needs—mental health evaluations, medication, emotional support letters, and lifestyle plans.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>We serve Texas and New Mexico seamlessly via telehealth, removing barriers of travel or rigid clinic hours.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>We start with a Free 15-Minute Consultation, offering a zero-pressure opportunity to understand your needs.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#3e5e49] shrink-0 mt-0.5" />
              <span>We combine clinical excellence with genuine empathy, treating every client as a whole human being.</span>
            </li>
          </ul>
        </div>

        {/* Invitation & Next Steps */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-2xl font-serif font-bold text-[#1b1f29]">
            Your Next Step: A Compassionate Invitation
          </h3>
          <p>
            You don&apos;t have to navigate this alone—or wait weeks to begin feeling better. Schedule your consultation with Shiloh Oak Behavioral Health today.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Schedule Online Session <ArrowRight className="w-4 h-4 ml-2" />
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
