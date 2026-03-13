"use client";

import { FadeIn } from "@/components/animations";
import { ScrollRevealContainer, ScrollRevealItem } from "@/components/animations";
import { sampleData } from "@/data/sample";

export default function DifferentiatorSection() {
  const { differentiators } = sampleData;

  // ロゴカラー5色をアイコン・ナンバリングに使用
  const numberColors = [
    "var(--color-primary)",
    "var(--color-sub)",
    "var(--color-accent)",
  ];

  return (
    <section className="section-spacing bg-[var(--color-bg-section)]">
      <div className="max-w-lg mx-auto px-6">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--color-text-primary)] mb-12">
            {differentiators.heading}
          </h2>
        </FadeIn>

        <ScrollRevealContainer className="space-y-6">
          {differentiators.items.map((item, index) => (
            <ScrollRevealItem key={index}>
              <div className="feature-card">
                <div className="flex items-start gap-4">
                  <span
                    className="text-3xl font-bold leading-none mt-1"
                    style={{ color: numberColors[index % numberColors.length] }}
                  >
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealContainer>
      </div>
    </section>
  );
}
