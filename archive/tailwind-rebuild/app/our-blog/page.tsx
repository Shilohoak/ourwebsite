import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Blog - Shiloh Oak Behavioral Health",
  description:
    "Explore our guides and clinical perspectives on psychiatric care, ADHD treatment, and mental health providers in Texas and New Mexico.",
};

export default function BlogIndexPage() {
  const posts = [
    {
      slug: "10-best-mental-health-care-providers-in-texas-new-mexico",
      title: "10 Best Mental Health Care Providers in Texas & New Mexico",
    },
    {
      slug: "10-best-adhd-treatment-consultants-in-texas-new-mexico",
      title: "10 Best ADHD Treatment Consultants in Texas & New Mexico",
    },
    {
      slug: "10-best-psychiatric-consultants-in-texas-new-mexico-and-why-shiloh-oak-behavioral-health-is-1",
      title:
        "10 Best Psychiatric Consultants in Texas & New Mexico – And Why Shiloh Oak Behavioral Health is #1",
    },
  ];

  return (
    <div className="bg-[#f4eee7] text-[#434856] min-h-[calc(100vh-140px)] py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="bg-[#5c6470] rounded-xl p-8 sm:p-10 flex flex-col justify-between min-h-[380px] text-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-snug mb-6">
                  {post.title}
                </h2>
              </div>
              <div>
                <Link
                  href={`/our-blog/${post.slug}`}
                  className="inline-block text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 transition-colors"
                >
                  Read More &raquo;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
