import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Shiloh Oak Behavioral Health",
  description:
    "Privacy Policy and Notice of Privacy Practices for Shiloh Oak Behavioral Health PLLC. HIPAA compliance and health information security.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f4eee7] py-16">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 text-center space-y-4 mb-12">
        <h1 className="text-4xl sm:text-5xl font-serif text-[#1b1f29] font-normal">
          Privacy Policy
        </h1>
        <p className="text-sm sm:text-base text-[#434856] font-light">
          Effective Date: August 2025 | Last Updated: October 2026
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-6 space-y-8 text-sm sm:text-base text-[#434856] leading-relaxed">
        <p>
          At <strong>Shiloh Oak Behavioral Health PLLC</strong> (“we,” “our,” or “us”), your privacy is of paramount importance to us. This Privacy Policy and Notice of Privacy Practices describes how medical information about you may be used and disclosed and how you can get access to this information under the Health Insurance Portability and Accountability Act (HIPAA) and applicable state laws of Texas and New Mexico.
        </p>

        <div className="space-y-6 pt-4">
          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              1. Information We Collect
            </h3>
            <p>
              We may collect the following categories of information:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Personal Identifying Information:</strong> Name, date of birth, address, phone number, email address, emergency contact details.</li>
              <li><strong>Protected Health Information (PHI):</strong> Medical history, psychiatric symptoms, diagnostic assessments, clinical notes, laboratory results, medications prescribed.</li>
              <li><strong>Payment &amp; Billing Data:</strong> Health insurance member ID, policy numbers, copayment authorizations, credit card details processed via secure, PCI-compliant gateways.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              2. How We Use and Disclose Your Information
            </h3>
            <p>
              We use and disclose your information primarily for:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Treatment:</strong> To provide, coordinate, or manage your psychiatric care, medication prescriptions, and therapy with other treating clinicians.</li>
              <li><strong>Payment:</strong> To bill and collect payment from you, your health insurance company, or third-party payers.</li>
              <li><strong>Healthcare Operations:</strong> To review clinical quality, ensure regulatory compliance, and operate our practice efficiently.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              3. When We May Share Information Without Authorization
            </h3>
            <p>
              Under federal and state law, limited exceptions exist where disclosure is mandatory or permitted without prior written consent:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>To prevent a serious, imminent threat to your health and safety or the safety of another individual.</li>
              <li>Reports of child abuse, elder abuse, or dependent adult neglect as mandated by Texas and New Mexico laws.</li>
              <li>Compliance with lawful court orders, subpoenas, or statutory oversight inquiries.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              4. How We Protect Your Information
            </h3>
            <p>
              We maintain rigorous administrative, physical, and technical safeguards. All electronic medical records (EMR) are stored within certified HIPAA-compliant systems featuring end-to-end encryption, multi-factor authentication, and strict access controls.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              5. Your Rights Regarding Your Health Information
            </h3>
            <p>
              Under HIPAA, you have the right to inspect and receive an electronic copy of your records, request amendments to clinical notes, request confidential communications by specific phone numbers or addresses, and receive an accounting of disclosures.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              6. Telehealth &amp; Electronic Communications
            </h3>
            <p>
              Telehealth appointments are hosted on encrypted, HIPAA-compliant video platforms with signed Business Associate Agreements (BAAs). Please note standard email or text message communications may have inherent vulnerabilities; we recommend using our encrypted patient portal for clinical queries.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xl font-heading font-bold text-[#1b1f29]">
              7. Contact Us / Privacy Officer
            </h3>
            <p>
              If you have any questions or wish to exercise your privacy rights, please reach out directly:
            </p>
            <div className="p-4 bg-[#faf8f5] rounded-xl border border-gray-100 text-sm">
              <p><strong>Privacy Officer:</strong> Chinwe A. Ojiyi, APRN, PMHNP-BC</p>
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
