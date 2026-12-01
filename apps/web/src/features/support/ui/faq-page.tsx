import { LEGAL_TABS, parseLegalTab } from "../data/faq-content";
import { FaqExplorer } from "./faq-explorer";
import { PrivacySection, RefundSection, TermsSection } from "./legal-sections";
import { SupportHero } from "./support-hero";

export function FaqAndLegalPage({ tab }: { tab?: string | undefined }) {
  const active = parseLegalTab(tab);
  return (
    <div className="min-h-screen bg-checkout-page">
      <SupportHero
        title="Câu hỏi thường gặp và chính sách"
        description="Giải đáp nhanh về đặt vé, thanh toán, vào cổng, hủy vé và cách chúng tôi bảo vệ thông tin của bạn."
        tabs={LEGAL_TABS}
        activeKey={active}
        basePath="/faq"
        param="tab"
      />
      <div
        key={active}
        className="mx-auto max-w-4xl px-4 pt-8 pb-16 sm:px-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-150"
      >
        {active === "faq" && <FaqExplorer />}
        {active === "terms" && <TermsSection />}
        {active === "privacy" && <PrivacySection />}
        {active === "refund" && <RefundSection />}
      </div>
    </div>
  );
}
