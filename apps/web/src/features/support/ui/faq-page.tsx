import { LEGAL_TABS, parseLegalTab } from "../data/faq-content";
import { FaqExplorer } from "./faq-explorer";
import { PrivacySection, RefundSection, TermsSection } from "./legal-sections";
import { SupportHero } from "./support-hero";

export function FaqAndLegalPage({ tab }: { tab?: string | undefined }) {
  const active = parseLegalTab(tab);
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl space-y-8 px-4 pt-24 pb-16 sm:px-6">
        <SupportHero
          title="Câu hỏi thường gặp và chính sách"
          description="Giải đáp nhanh về đặt vé, thanh toán, vào cổng, hủy vé và cách chúng tôi bảo vệ thông tin của bạn."
          tabs={LEGAL_TABS}
          activeKey={active}
          basePath="/faq"
          param="tab"
        />
        {active === "faq" && <FaqExplorer />}
        {active === "terms" && <TermsSection />}
        {active === "privacy" && <PrivacySection />}
        {active === "refund" && <RefundSection />}
      </div>
    </div>
  );
}
