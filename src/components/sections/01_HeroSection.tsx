"use client";

import { motion } from "framer-motion";
import CTAButton from "@/components/common/CTAButton";
import { sampleData } from "@/data/sample";

export default function HeroSection() {
  const { hero } = sampleData;

  return (
    <section className="min-h-[85vh] flex items-center bg-white">
      <div className="max-w-lg mx-auto px-6 py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-[var(--color-text-primary)] whitespace-pre-line"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-6 text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed"
        >
          {hero.subline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
          className="mt-10"
        >
          <CTAButton size="xl">{hero.ctaText}</CTAButton>
          <p className="cta-micro mt-3">{hero.ctaMicro}</p>
        </motion.div>
      </div>
    </section>
  );
}
