"use client";

import { FadeIn } from "@/components/animations";
import CTAButton from "@/components/common/CTAButton";
import { sampleData } from "@/data/sample";

export default function EasyRegistrationSection() {
  const { easyRegistration, hero } = sampleData;

  return (
    <section className="section-spacing bg-[var(--color-bg-section)]">
      <div className="max-w-lg mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] whitespace-pre-line mb-10">
            {easyRegistration.heading}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          {/* 入力項目の表示 */}
          <div className="inline-flex flex-col gap-3 mb-8">
            {easyRegistration.fields.map((field, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-lg px-5 py-3 shadow-sm border border-[var(--color-border-light)]"
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "var(--color-primary)" }}
                >
                  {index + 1}
                </span>
                <span className="text-[var(--color-text-primary)]">{field}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          {/* 安心要素 */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {easyRegistration.reassurances.map((item, index) => (
              <span
                key={index}
                className="text-sm bg-white border border-[var(--color-primary)]/20 text-[var(--color-primary)] px-4 py-1.5 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <CTAButton size="lg">{hero.ctaText}</CTAButton>
          <p className="cta-micro mt-3">{hero.ctaMicro}</p>
        </FadeIn>
      </div>
    </section>
  );
}
