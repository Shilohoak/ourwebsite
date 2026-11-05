"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, X, Phone, Mail, Calendar, ArrowRight, ShieldCheck } from "lucide-react";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Popover Card */}
      {open && (
        <div className="mb-3 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="bg-[#3e5e49] text-white p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                SO
              </div>
              <div>
                <p className="font-heading font-bold text-sm">Shiloh Oak Support</p>
                <p className="text-[11px] text-emerald-200">Usually replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 focus:outline-none"
              aria-label="Close assistance menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-2.5">
            <a
              href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl bg-[#eafdf0] hover:bg-[#d8f9e2] text-[#3e5e49] flex items-center justify-between text-xs font-semibold transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4" /> Book Free 15-Min Consultation
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="tel:2103389701"
              className="p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-800 flex items-center justify-between text-xs font-semibold transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#3e5e49]" /> Call Us: (210) 338-9701
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
            </a>

            <Link
              href="/personal-assessment"
              onClick={() => setOpen(false)}
              className="p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-800 flex items-center justify-between text-xs font-semibold transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#3e5e49]" /> Take Personal Assessment
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
            </Link>

            <a
              href="mailto:support@shilohoak.health"
              className="p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-800 flex items-center justify-between text-xs font-semibold transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#3e5e49]" /> Email support@shilohoak.health
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
            </a>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-[#3e5e49] text-white shadow-xl flex items-center justify-center hover:bg-[#314b3a] transition-all hover:scale-105 active:scale-95 focus:outline-none"
        aria-label="Need Help?"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
      </button>
    </div>
  );
}
