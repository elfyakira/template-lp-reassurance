"use client";

import {
  HeroSection,
  AnxietySection,
  PreemptiveSection,
  DifferentiatorSection,
  FutureSection,
  EasyRegistrationSection,
  TrustSection,
  FAQSection,
  ClosingCTASection,
} from "@/components/sections";
import CTABlock from "@/components/common/CTABlock";
import FloatingCTA from "@/components/common/FloatingCTA";
import Footer from "@/components/common/Footer";
import { sampleData } from "@/data/sample";

export default function LandingPage() {
  return (
    <main>
      {/* 01: ファーストビュー（共感特化） — CTA①はHero内 */}
      <HeroSection />

      {/* 02: 不安の言語化 */}
      <AnxietySection />

      {/* CTA② 不安共感後 */}
      <CTABlock
        ctaText={sampleData.intermediateCta.ctaText}
        microText={sampleData.intermediateCta.ctaMicro}
      />

      {/* 03: 先回り反論 */}
      <PreemptiveSection />

      {/* 04: 違い・差別化 */}
      <DifferentiatorSection />

      {/* 05: 登録後の未来イメージ */}
      <FutureSection />

      {/* CTA③ 未来提示後 */}
      <CTABlock
        ctaText={sampleData.hero.ctaText}
        microText={sampleData.hero.ctaMicro}
      />

      {/* 06: 登録ハードル排除 — CTA④はセクション内 */}
      <EasyRegistrationSection />

      {/* 07: 信頼性（運営会社） */}
      <TrustSection />

      {/* 08: FAQ */}
      <FAQSection />

      {/* 09: 最終CTA */}
      <ClosingCTASection />

      {/* フッター */}
      <Footer />

      {/* モバイル固定CTAバー */}
      <FloatingCTA />
    </main>
  );
}
