import React from "react";
import Link from "next/link";
import { ShieldCheck, AlertCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions - Shiloh Oak Behavioral Health",
  description:
    "Terms and Conditions governing psychiatric care, telehealth services, appointments, and website use for Shiloh Oak Behavioral Health PLLC.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f4eee7] py-16">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 text-center space-y-4 mb-12">
        <h1 className="text-4xl sm:text-5xl font-serif text-[#1b1f29] font-normal">
          Terms and Conditions
        </h1>
        <p className="text-sm sm:text-base text-[#434856] font-light">
          Effective Date: August 2025 | Last Updated: October 2026
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-6 space-y-8 text-sm sm:text-base text-[#434856] leading-relaxed">
        <p>
          These Terms and Conditions (“Terms”) govern your access to and use of the clinical services, website, and telehealth platform operated by <strong>Shiloh Oak Behavioral Health PLLC</strong>. By accessing our services or scheduling an appointment, you agree to comply with and be bound by these Terms.
        </p>

        {/* Emergency Notice */}
        <div className="p-5 bg-rose-50 border-l-4 border-rose-500 rounded-r-xl space-y-2 text-rose-900">
          <div className="flex items-center gap-2 font-bold text-base font-heading">
            <AlertCircle className="w-5 h-5 text-rose-600" /> Medical &amp; Emergency Disclaimer
          </div>
          <p className="text-sm">
            Shiloh Oak Behavioral Health PLLC is an outpatient practice and <strong>does not provide 24/7 crisis or emergency medical services</strong>. If you are experiencing thoughts of self-harm, severe psychiatric decompensation, or a medical emergency, please call <strong>911</strong> or call/text the Suicide &amp; Crisis Lifeline at <strong>988</strong> immediately.
          </p>
        </div>

        <div className="space-y-6 pt-4">
          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              1. Scope of Clinical Services
            </h3>
            <p>
              We provide outpatient psychiatric diagnostic evaluations, medication management, and supportive behavioral health consultations:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>In-person at our San Antonio, Texas clinic location.</li>
              <li>Via secure telehealth to patients physically located within the states of <strong>Texas</strong> or <strong>New Mexico</strong> at the exact time of the appointment.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              2. Patient Eligibility &amp; Location
            </h3>
            <p>
              Due to state licensing regulations, practitioners must be licensed in the jurisdiction where the patient is physically situated during the telehealth encounter. You agree to truthfully report your physical location at each appointment.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              3. Appointments, Rescheduling, &amp; Cancellation Policy
            </h3>
            <p>
              We strive to respect your time and reserve exclusive appointment slots for each patient. We ask that cancellations or rescheduling requests be made at least <strong>24 business hours in advance</strong> to allow other patients in need to use the opening. Late cancellations or unattended appointments may incur standard missed visit fees.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              4. Telehealth Requirements &amp; Security
            </h3>
            <p>
              Patients are responsible for securing a private, quiet space free from driving or public distractions with stable broadband internet. If technology disruptions prevent clinical evaluation, the session will be rescheduled.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              5. Controlled Substances Policy
            </h3>
            <p>
              All medications, including controlled substances for conditions such as ADHD or anxiety, are prescribed solely at the professional clinical discretion of the provider in strict accordance with DEA, Texas Medical Board, Texas Board of Nursing, and New Mexico statutory regulations. Prescriptions are never guaranteed upon request.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              6. Fees &amp; Financial Responsibility
            </h3>
            <p>
              Patients are ultimately responsible for payment of all services rendered. For insured patients, applicable copays, coinsurance, or unmet deductible balances will be processed using the credit card placed on file during registration.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              7. Contact Information
            </h3>
            <p>
              For any questions regarding these Terms and Conditions:
            </p>
            <div className="p-4 bg-[#faf8f5] rounded-xl border border-gray-100 text-sm">
              <p><strong>Practice:</strong> Shiloh Oak Behavioral Health PLLC</p>
              <p><strong>Address:</strong> 3903 Wiseman Blvd #109, San Antonio, TX 78251</p>
              <p><strong>Email:</strong> support@shilohoak.health</p>
              <p><strong>Phone:</strong> (210) 338-9701</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
