"use client";

import { FadeIn } from "@/components/animations";
import { ScrollRevealContainer, ScrollRevealItem } from "@/components/animations";
import { Check } from "lucide-react";
import { sampleData } from "@/data/sample";

export default function FutureSection() {
  const { future } = sampleData;

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-lg mx-auto px-6">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--color-text-primary)] mb-10">
            {future.heading}
          </h2>
        </FadeIn>

        <ScrollRevealContainer className="space-y-4">
          {future.items.map((item, index) => (
            <ScrollRevealItem key={index}>
              <div className="future-item">
                <div
                  className="future-icon"
                  style={{ background: "var(--color-bg-section)" }}
                >
                  <Check className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <p className="text-[var(--color-text-primary)] pt-1">{item}</p>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealContainer>
      </div>
    </section>
  );
}
