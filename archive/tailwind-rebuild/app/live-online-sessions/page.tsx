import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ClipboardList,
  Hourglass,
  Disc,
  PieChart,
  Mail,
  Palette,
  Check,
  Video,
  Clock,
  Shield,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Psychiatric Sessions - Shiloh Oak Behavioral Health",
  description:
    "Explore our psychiatric sessions: thorough psychiatric evaluations, medication management, anxiety & depression care, ADHD treatment, and accommodation letters.",
};

export default function SessionsPage() {
  const services = [
    {
      title: "Psychiatric Evaluations",
      desc: "We'll review your history, symptoms, and goals to create a personalized treatment plan.",
      icon: <ClipboardList className="w-6 h-6 text-[#3e5e49]" />,
    },
    {
      title: "Medication Management",
      desc: "We offer expert guidance on psychiatric medications with ongoing monitoring and adjustments for optimal results.",
      icon: <Hourglass className="w-6 h-6 text-[#3e5e49]" />,
    },
    {
      title: "Anxiety & Depression Support",
      desc: "We provide evidence-based treatment approaches to help you manage symptoms and improve your quality of life.",
      icon: <Disc className="w-6 h-6 text-[#3e5e49]" />,
    },
    {
      title: "Eating Disorder Care",
      desc: "We offer specialized support for various eating disorders with compassionate, evidence-based approaches.",
      icon: <PieChart className="w-6 h-6 text-[#3e5e49]" />,
    },
    {
      title: "Accommodation Letters",
      desc: "We write professional evaluations for emotional support animal and workplace/educational accommodation letters.",
      icon: <Mail className="w-6 h-6 text-[#3e5e49]" />,
    },
    {
      title: "ADHD Treatment",
      desc: "We offer comprehensive ADHD evaluations and treatment plans for children, teens, and adults.",
      icon: <Palette className="w-6 h-6 text-[#3e5e49]" />,
    },
  ];

  return (
    <div className="bg-[#f4eee7] text-[#434856] min-h-screen">
      {/* 1. HERO BANNER */}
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
            Psychiatric Sessions
          </h1>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed font-light">
            We provide comprehensive psychiatric care designed to help everyone at any stage they are.
          </p>
        </div>
      </section>

      {/* 2. EXPERIENCE THE CHANGE TODAY (Service Rows) */}
      <section className="py-24 bg-[#f4eee7]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1f29] font-normal">
              Experience the Change Today!
            </h2>
          </div>

          <div className="divide-y divide-[#3e5e49]/15">
            {services.map((item, idx) => (
              <div
                key={idx}
                className="py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                {/* Left: Icon square + Title */}
                <div className="flex items-center gap-5 md:w-1/3">
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 border border-[#3e5e49]/10">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-lg text-[#1b1f29] font-heading">
                    {item.title}
                  </h3>
                </div>

                {/* Center: Description */}
                <div className="md:w-1/2">
                  <p className="text-sm text-[#434856] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Right: Outlined Pill Button */}
                <div className="shrink-0 w-full md:w-auto">
                  <a
                    href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full md:w-auto text-center border border-[#3e5e49] hover:bg-[#3e5e49] hover:text-white text-[#3e5e49] rounded-full px-6 py-2.5 font-bold text-xs tracking-wider uppercase transition-all font-heading"
                  >
                    SCHEDULE CONSULTATION
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (In-Person & Telehealth) */}
      <section className="py-20 bg-[#f4eee7]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1b1f29] font-normal text-center mb-12">
            Flexible Care on Your Schedule
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <Video className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                Secure Telehealth
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                Attend visits from anywhere in Texas or New Mexico with HIPAA-compliant, high-definition video.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                Same-Week Booking
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                Get started fast with appointments often available within 48 to 72 hours.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#3e5e49]/10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#1b1f29] mb-2 font-heading">
                Insurance Accepted
              </h4>
              <p className="text-xs text-[#434856] leading-relaxed">
                In-network with United Healthcare, Cigna, Optum, Aetna, Blue Cross Blue Shield, and Quest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM BANNER */}
      <section className="py-12 bg-[#f4eee7] mb-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#3e5e49] text-white rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden shadow-md">
            <div className="relative z-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-3">
                Take the First Step Today
              </h2>
              <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                Connect with Nurse Chinwe to find the right support for your unique mental health goals.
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
