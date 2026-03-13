"use client";

import { FadeIn } from "@/components/animations";
import { ScrollRevealContainer, ScrollRevealItem } from "@/components/animations";
import { sampleData } from "@/data/sample";

export default function AnxietySection() {
  const { anxieties } = sampleData;

  return (
    <section className="section-spacing bg-[var(--color-bg-section)]">
      <div className="max-w-lg mx-auto px-6">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--color-text-primary)] mb-10">
            {anxieties.heading}
          </h2>
        </FadeIn>

        <ScrollRevealContainer className="space-y-0">
          {anxieties.items.map((item, index) => (
            <ScrollRevealItem key={index}>
              <div className="empathy-item">
                <p className="text-[var(--color-text-primary)]">{item}</p>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealContainer>

        <FadeIn delay={0.4}>
          <p className="text-center mt-10 text-lg font-bold text-[var(--color-primary)]">
            {anxieties.closingMessage}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
