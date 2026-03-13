"use client";

import { FadeIn } from "@/components/animations";
import CTAButton from "./CTAButton";

interface CTABlockProps {
  ctaText: string;
  microText?: string;
  size?: "md" | "lg" | "xl";
}

export default function CTABlock({
  ctaText,
  microText,
  size = "lg",
}: CTABlockProps) {
  return (
    <FadeIn>
      <div className="text-center py-10 px-6">
        <CTAButton size={size}>{ctaText}</CTAButton>
        {microText && <p className="cta-micro mt-3">{microText}</p>}
      </div>
    </FadeIn>
  );
}
