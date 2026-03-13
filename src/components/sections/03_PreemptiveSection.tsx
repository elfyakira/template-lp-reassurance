"use client";

import { FadeIn } from "@/components/animations";
import { sampleData } from "@/data/sample";

export default function PreemptiveSection() {
  const { preemptive } = sampleData;

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-lg mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] leading-relaxed whitespace-pre-line">
            {preemptive.heading}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-8 text-[var(--color-text-secondary)] leading-loose">
            {preemptive.body}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
