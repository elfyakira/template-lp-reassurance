"use client";

import { FadeIn } from "@/components/animations";
import { Building2 } from "lucide-react";
import { sampleData } from "@/data/sample";

export default function TrustSection() {
  const { trust } = sampleData;

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-lg mx-auto px-6">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--color-text-primary)] mb-10">
            {trust.heading}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="trust-card">
            <div className="w-14 h-14 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-7 h-7 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">
              {trust.companyName}
            </h3>
            <ul className="space-y-2 text-left inline-block">
              {trust.points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-[var(--color-text-secondary)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
