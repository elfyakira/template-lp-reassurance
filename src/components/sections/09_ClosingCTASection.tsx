"use client";

import { FadeIn } from "@/components/animations";
import CTAButton from "@/components/common/CTAButton";
import { sampleData } from "@/data/sample";

export default function ClosingCTASection() {
  const { closingCta } = sampleData;

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-[var(--color-primary)] text-white"
    >
      <div className="max-w-lg mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold leading-relaxed whitespace-pre-line">
            {closingCta.heading}
          </h2>

          <div className="mt-10">
            <CTAButton size="xl" variant="outline">
              {closingCta.ctaText}
            </CTAButton>
            <p className="mt-3 text-sm text-white/70">{closingCta.ctaMicro}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
