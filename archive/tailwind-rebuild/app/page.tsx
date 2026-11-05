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
  Play,
  Star,
  Quote,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-[#f4eee7] text-[#434856] overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#1b1f29] rounded-br-[100px] text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/medium-shot-women-enjoying-blue-matcha-home_23-2150687547.avif"
            alt="Women enjoying calm moment at home"
            fill
            className="object-cover object-[center_right]"
            priority
          />
          {/* Gradient overlay matching live site: linear-gradient(230deg, #1B1F2954 0%, #1B1F29 72%) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(230deg, rgba(27, 31, 41, 0.33) 0%, rgba(27, 31, 41, 0.82) 72%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 sm:px-12 lg:px-16 pt-24 pb-28">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[11px] font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6">
            <span className="text-[#61ce70] text-sm">✦</span>
            <span>LICENSED PSYCHIATRIC PRACTITIONER</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.12] mb-6 max-w-2xl">
            Compassionate Mental <br />
            Health Care for Every Stage.
          </h1>

          {/* Subtext */}
          <p className="text-white/90 text-base sm:text-lg max-w-xl mb-8 leading-relaxed font-light">
            We offer flexible, personalized mental health support for individuals &amp; families.
            <br />
            Same-week appointments available online and in-person.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#3e5e49]/90 hover:bg-[#3e5e49] border border-white/20 text-white font-bold text-xs tracking-wider uppercase px-7 py-3.5 rounded-full transition-all"
            >
              GET STARTED NOW
            </a>
            <Link
              href="/personal-assessment"
              className="border border-white/40 hover:bg-white/10 text-white font-bold text-xs tracking-wider uppercase px-7 py-3.5 rounded-full transition-all"
            >
              TAKE PERSONAL ASSESSMENT
            </Link>
          </div>
        </div>
      </section>

      {/* 2. INSURANCE PARTNERS CAROUSEL / ROW */}
      <section className="py-8 bg-[#f4eee7] border-b border-[#3e5e49]/20">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-center gap-6">
          <h6 className="text-xs uppercase font-bold tracking-wider text-[#1b1f29] shrink-0 font-heading">
            OUR INSURANCE PARTNERS:
          </h6>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full items-center">
            <div className="bg-white rounded-xl shadow-sm px-4 py-2.5 flex items-center justify-center h-16">
              <Image
                src="/images/aetna.webp"
                alt="Aetna"
                width={120}
                height={35}
                className="max-h-9 object-contain"
              />
            </div>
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
            <div className="bg-white rounded-xl shadow-sm px-4 py-2.5 flex items-center justify-center h-16">
              <Image
                src="/images/blue-cross.jpg"
                alt="Blue Cross Blue Shield"
                width={140}
                height={35}
                className="max-h-8 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. A CLINICAL APPROACH THAT JUST WORKS */}
      <section className="py-20 bg-[#f4eee7] text-center">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1f29] font-normal mb-3">
            A clinical approach that just works
          </h2>
          <p className="text-xs uppercase font-semibold tracking-widest text-[#3e5e49] mb-12 font-heading">
            BOOK A SAME-DAY APPOINTMENT TODAY!
          </p>

          <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-sm bg-white/60 p-4 sm:p-6 border border-[#3e5e49]/15">
            <Image
              src="/images/Frame-4.svg"
              alt="A clinical approach that just works"
              width={1000}
              height={600}
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* 4. WHAT ARE YOU STRUGGLING WITH? (Icon Box Grid) */}
      <section className="py-20 bg-[#f4eee7]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1f29] font-normal mb-4">
              What Are You Struggling With?
            </h2>
            <p className="text-sm sm:text-base text-[#434856] leading-relaxed">
              At Shiloh Oak, we help you find peace, clarity, and balance to improved daily functioning,
              and a renewed sense of hope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-14 max-w-5xl mx-auto text-center">
            {/* 1 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#3e5e49] mb-4">
                <ClipboardList className="w-10 h-10 stroke-[1.75]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-[#1b1f29] mb-2 font-heading">
                Psychiatric Evaluations
              </h3>
              <p className="text-sm text-[#434856] leading-relaxed">
                We do thorough assessments to understand your mental health needs and develop
                personalized treatment plans.
              </p>
            </div>

            {/* 2 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#3e5e49] mb-4">
                <Hourglass className="w-10 h-10 stroke-[1.75]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-[#1b1f29] mb-2 font-heading">
                Medication Management
              </h3>
              <p className="text-sm text-[#434856] leading-relaxed">
                We offer expert guidance on psychiatric medications with ongoing monitoring and
                adjustments for optimal results.
              </p>
            </div>

            {/* 3 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#3e5e49] mb-4">
                <Disc className="w-10 h-10 stroke-[1.75]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-[#1b1f29] mb-2 font-heading">
                Anxiety &amp; Depression Support
              </h3>
              <p className="text-sm text-[#434856] leading-relaxed">
                We provide evidence-based treatment approaches to help you manage symptoms and
                improve your quality of life.
              </p>
            </div>

            {/* 4 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#3e5e49] mb-4">
                <PieChart className="w-10 h-10 stroke-[1.75]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-[#1b1f29] mb-2 font-heading">
                Eating Disorder Care
              </h3>
              <p className="text-sm text-[#434856] leading-relaxed">
                We offer specialized support for various eating disorders with compassionate,
                evidence-based approaches.
              </p>
            </div>

            {/* 5 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#3e5e49] mb-4">
                <Mail className="w-10 h-10 stroke-[1.75]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-[#1b1f29] mb-2 font-heading">
                Accommodation Letters
              </h3>
              <p className="text-sm text-[#434856] leading-relaxed">
                We write professional evaluations for emotional support animal and
                workplace/educational accommodation letters.
              </p>
            </div>

            {/* 6 */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#3e5e49] mb-4">
                <Palette className="w-10 h-10 stroke-[1.75]" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl text-[#1b1f29] mb-2 font-heading">
                ADHD Treatment
              </h3>
              <p className="text-sm text-[#434856] leading-relaxed">
                We offer comprehensive ADHD evaluations and treatment plans for children, teens,
                and adults.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MARIA TESTIMONIAL QUOTE (with Frame-16-1.svg tree watermark) */}
      <section className="py-20 bg-[#f4eee7] text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none flex items-center justify-center">
          <Image
            src="/images/Frame-16-1.svg"
            alt=""
            width={800}
            height={800}
            className="object-contain"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="flex justify-center gap-1.5 text-amber-500 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
            ))}
          </div>

          <blockquote className="font-sans text-2xl sm:text-3xl text-[#1b1f29] font-medium leading-relaxed mb-6">
            &ldquo;The online sessions are a game changer. I get the care I need without missing work.
            Nurse Chinwe truly listens and makes me feel understood. My anxiety is finally under
            control, and I can enjoy my life again.&rdquo;
          </blockquote>

          <div className="text-xs uppercase font-bold tracking-wider text-[#1b1f29]">
            - MARIA
          </div>
          <div className="text-xs text-[#434856] mt-0.5">Young Adult</div>
        </div>
      </section>

      {/* 6. DARK GREEN SECTION: CONDITIONS WE TREAT & GAIN CONTROL */}
      <section className="bg-[#3e5e49] text-white pt-24 pb-20 rounded-t-[80px] rounded-b-[80px] my-6 overflow-hidden relative">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12 lg:px-16">
          {/* Header */}
          <p className="text-center text-sm sm:text-base text-white/90 max-w-2xl mx-auto mb-10">
            We offer compassionate, evidence-based support for a wide range of mental health
            conditions, including:
          </p>

          {/* 2-Column Pill Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-24">
            {[
              "Major Depressive Disorder and Persistent Depressive Disorder",
              "Generalized Anxiety Disorder and Panic Disorder with Agoraphobia",
              "Bipolar I Disorder and Bipolar II Disorder with Mood Stabilization",
              "Post-Traumatic Stress Disorder and Other Trauma-Related Disorders",
              "Obsessive-Compulsive Disorder & Related Behavior Disorders",
              "Anorexia, Bulimia, and Other Clinically Diagnosed Eating Disorders",
              "Attention-Deficit/Hyperactivity Disorder in Children, Teens, Adults",
              "Schizophrenia Spectrum and Other Primary Psychotic Disorders",
            ].map((condition, idx) => (
              <div
                key={idx}
                className="bg-[#f4eee7] text-[#1b1f29] rounded-xl px-5 py-3.5 flex items-center gap-3 shadow-sm"
              >
                <Check className="w-5 h-5 text-[#3e5e49] shrink-0 font-bold" />
                <span className="font-medium text-sm sm:text-[15px]">{condition}</span>
              </div>
            ))}
          </div>

          {/* Gain Control Header: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12 max-w-5xl mx-auto">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
                Gain Control of Your Life and Find the Balance You Need to Succeed!
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                We&apos;re not just another consultant. We&apos;re licensed consultant with experience
                across a wide range of psychiatric conditions. offering care that actually fits your
                life.
              </p>
            </div>
          </div>

          {/* Photo + Attached 4-Column Card */}
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-xl">
            <div className="relative h-[340px] sm:h-[420px] w-full">
              <Image
                src="/images/young-people-with-books-posing-scaled.jpg"
                alt="Young people smiling together"
                fill
                className="object-cover"
              />
            </div>

            {/* Bottom 4-Column Bar on #f4eee7 */}
            <div className="bg-[#f4eee7] text-[#1b1f29] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              <div>
                <span className="text-xs font-bold text-[#434856] block mb-1">01.</span>
                <h4 className="font-bold text-base text-[#1b1f29] mb-1 font-heading">
                  Reduce Anxiety &amp; Stress
                </h4>
                <p className="text-xs text-[#434856] leading-relaxed">
                  Break free from the constant worry and overwhelm that&apos;s holding you back.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-[#434856] block mb-1">02.</span>
                <h4 className="font-bold text-base text-[#1b1f29] mb-1 font-heading">
                  Support Career Change
                </h4>
                <p className="text-xs text-[#434856] leading-relaxed">
                  Whether you&apos;re facing workplace stress, career uncertainty, or need
                  accommodation letters for ADHD/anxiety.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-[#434856] block mb-1">03.</span>
                <h4 className="font-bold text-base text-[#1b1f29] mb-1 font-heading">
                  Gain Confidence
                </h4>
                <p className="text-xs text-[#434856] leading-relaxed">
                  Rediscover your inner strength and self-worth. Our comprehensive mental health care
                  addresses them all.
                </p>
              </div>

              <div className="flex flex-col justify-between h-full pt-2 md:pt-0 border-t md:border-t-0 border-[#3e5e49]/15">
                <p className="text-sm font-semibold text-[#1b1f29] leading-snug">
                  &mdash; &ldquo;Your mental health matters &mdash; start today, not
                  &ldquo;someday.&rdquo;
                </p>
                <a
                  href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-[#3e5e49] hover:text-white border border-[#3e5e49] text-[#3e5e49] text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-full transition-all text-center block mt-4"
                >
                  SCHEDULE CONSULTATION
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MEET THE EXPERT BEHIND SHILOH OAK */}
      <section className="py-24 bg-[#f4eee7]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1f29] font-normal text-center mb-16">
            Meet The Expert Behind Shiloh Oak
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
            {/* Chinwe Portrait */}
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

            {/* Bio text */}
            <div className="lg:col-span-7 space-y-5">
              <p className="font-semibold text-base sm:text-lg text-[#1b1f29] leading-relaxed">
                Chinwe A. Ojiyi, DNP, PMHNP-BC, is a board-certified psychiatric mental health nurse
                practitioner licensed in Texas and New Mexico.
              </p>
              <p className="text-sm sm:text-base text-[#434856] leading-relaxed">
                She provides compassionate, evidence-based care for children (ages 6+) and adults,
                taking a personalized, thoughtful approach to each patient&apos;s unique needs.
              </p>
              <p className="text-sm sm:text-base text-[#434856] leading-relaxed">
                Chinwe is passionate about reducing stigma, improving access to care, and creating a
                supportive space where healing can begin.
              </p>

              <div>
                <Link
                  href="/about-us"
                  className="inline-block bg-white hover:bg-[#3e5e49] hover:text-white text-[#3e5e49] border border-[#3e5e49]/30 rounded-full px-7 py-2.5 text-xs font-bold tracking-wider uppercase transition shadow-sm"
                >
                  READ MORE
                </Link>
              </div>

              <div className="pt-6 border-t border-[#3e5e49]/15">
                <blockquote className="text-sm sm:text-base italic text-[#1b1f29] font-medium leading-relaxed mb-3">
                  &ldquo;I can support you in achieving the results you&apos;re looking for. Together
                  we will create a personalized treatment plan that addresses your unique needs and
                  helps you build lasting mental wellness.&rdquo;
                </blockquote>
                <div className="text-xs uppercase font-bold tracking-wider text-[#1b1f29]">
                  CHINWE A. OJIYI
                </div>
                <div className="text-xs text-[#434856] uppercase tracking-wide">
                  CEO &amp; FOUNDER SHILOH OAK
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. OUR APPROACH TO HEALING (Our Solution vs Your Results) */}
      <section className="py-20 bg-[#f4eee7]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
            {/* Title */}
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1b1f29] font-normal leading-tight">
                Our Approach to Healing
              </h2>
            </div>

            {/* Our Solution Card */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-bold text-xl text-[#1b1f29] mb-1 font-heading">
                Our Solution
              </h3>
              <p className="text-xs font-medium text-[#434856] mb-5">We provide:</p>
              <ul className="space-y-3.5 text-xs sm:text-sm text-[#434856]">
                {[
                  "Same-week appointments (often within 48 hours)",
                  "Personalized treatment plans crafted just for you",
                  "Flexible online and in-person options",
                  "Evening and weekend availability",
                  "Thorough evaluations (not rushed 15-min visits)",
                  "Clear communication about your treatment",
                  "Family-focused care that treats the whole person",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#3e5e49] text-xs mt-1">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Your Results Card (mint green) */}
            <div className="lg:col-span-4 bg-[#EAFDF0] border border-[#3E5E49]/30 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-bold text-xl text-[#1b1f29] mb-1 font-heading">
                Your Results
              </h3>
              <p className="text-xs font-medium text-[#434856] mb-5">What you can expect:</p>
              <ul className="space-y-3.5 text-xs sm:text-sm text-[#434856]">
                {[
                  "Noticeable improvement within 4 weeks",
                  "Better relationships with family and friends",
                  "Improved work or school performance",
                  "Tools to manage stress and anxiety",
                  "Increased confidence and self-worth",
                  "A clear path forward for long-term wellness",
                  "A healthcare partner who truly understands you",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#3e5e49] text-xs mt-1">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SCHEDULE A CONSULTATION BANNER */}
      <section className="py-12 bg-[#f4eee7]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#3e5e49] text-white rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden shadow-md">
            <div className="absolute inset-0 z-0 opacity-15 pointer-events-none flex items-center justify-start">
              <Image
                src="/images/Frame-14.svg"
                alt=""
                width={500}
                height={500}
                className="object-contain -ml-20"
              />
            </div>
            <div className="relative z-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-3">
                Schedule a Consultation
              </h2>
              <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                Whether you prefer meeting in person at our San Antonio office or virtually from the
                comfort of your home, we cater for Individual or family Psychiatric needs.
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

      {/* 10. APPOINTMENT REQUEST FORM (matching WPForms on live site) */}
      <section className="py-12 bg-[#f4eee7]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-[#3e5e49]/15">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1b1f29] font-normal text-center mb-2">
              Request an Appointment
            </h3>
            <p className="text-xs sm:text-sm text-[#434856] text-center mb-8">
              Fill out this quick form and our team will get in touch within 24 hours.
            </p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1b1f29] mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#f4eee7]/50 border border-[#3e5e49]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#3e5e49]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1b1f29] mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#f4eee7]/50 border border-[#3e5e49]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#3e5e49]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1b1f29] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-[#f4eee7]/50 border border-[#3e5e49]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#3e5e49]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1b1f29] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-[#f4eee7]/50 border border-[#3e5e49]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#3e5e49]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1b1f29] mb-1">
                  How can we help you?
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-[#f4eee7]/50 border border-[#3e5e49]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#3e5e49]"
                  placeholder="Tell us briefly what you are seeking support for..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#3e5e49] hover:bg-[#324c3b] text-white py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all"
              >
                SUBMIT REQUEST
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS: WHAT OUR CLIENTS ARE SAYING */}
      <section className="py-24 bg-[#f4eee7]">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
            {/* Left title */}
            <div className="lg:col-span-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#3e5e49] block mb-2 font-heading">
                TESTIMONIALS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1b1f29] font-normal leading-tight">
                What Our Clients are Saying
              </h2>
            </div>

            {/* Right 2x2 grid of quotes */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <span className="text-[#3e5e49] text-2xl font-serif leading-none block mb-1">“</span>
                <p className="text-sm text-[#1b1f29] font-medium leading-relaxed mb-3">
                  &ldquo;Nurse Chinwe helped me understand my anxiety in a way no one ever had before.
                  The online sessions were so convenient, and I felt heard and supported throughout
                  my entire journey.&rdquo;
                </p>
                <div className="text-xs uppercase font-bold text-[#1b1f29]">- JAMES</div>
                <div className="text-xs text-[#434856]">Adult Patient</div>
              </div>

              <div>
                <span className="text-[#3e5e49] text-2xl font-serif leading-none block mb-1">“</span>
                <p className="text-sm text-[#1b1f29] font-medium leading-relaxed mb-3">
                  &ldquo;Getting my ESA letter was professional and compassionate. They didn&apos;t
                  just write a letter - they helped me understand how my emotional support animal fits
                  into my overall mental health plan.&rdquo;
                </p>
                <div className="text-xs uppercase font-bold text-[#1b1f29]">- ASHLEY</div>
                <div className="text-xs text-[#434856]">Young Adult</div>
              </div>

              <div>
                <span className="text-[#3e5e49] text-2xl font-serif leading-none block mb-1">“</span>
                <p className="text-sm text-[#1b1f29] font-medium leading-relaxed mb-3">
                  &ldquo;Finding help for my 8-year-old&apos;s ADHD felt overwhelming until we found
                  Shiloh Oak. The compassionate approach and flexible scheduling made all the
                  difference for our family.&rdquo;
                </p>
                <div className="text-xs uppercase font-bold text-[#1b1f29]">- MARIA</div>
                <div className="text-xs text-[#434856]">Mother of Teen Patient</div>
              </div>

              <div>
                <span className="text-[#3e5e49] text-2xl font-serif leading-none block mb-1">“</span>
                <p className="text-sm text-[#1b1f29] font-medium leading-relaxed mb-3">
                  &ldquo;The online sessions are a game changer. I get the care I need without missing
                  work. Nurse Chinwe truly listens and makes me feel understood. My anxiety is
                  finally under control, and I can enjoy my life again.&rdquo;
                </p>
                <div className="text-xs uppercase font-bold text-[#1b1f29]">- MARIA</div>
                <div className="text-xs text-[#434856]">Young Adult</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. BOTTOM BANNER: YOUR PATH TO BETTER MENTAL HEALTH STARTS HERE */}
      <section className="py-12 bg-[#f4eee7] mb-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#3e5e49] text-white rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden shadow-md">
            <div className="absolute inset-0 z-0 opacity-15 pointer-events-none flex items-center justify-start">
              <Image
                src="/images/Frame-14.svg"
                alt=""
                width={500}
                height={500}
                className="object-contain -ml-20"
              />
            </div>
            <div className="relative z-10">
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-3">
                Your Path to Better Mental Health Starts Here
              </h2>
              <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                Connect with a compassionate provider who listens, understands, and helps you move
                forward.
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
