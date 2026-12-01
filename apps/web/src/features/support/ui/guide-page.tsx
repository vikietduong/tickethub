import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  GUIDE_BY_ROLE,
  GUIDE_ROLES,
  GUIDE_TIP,
  parseGuideRole,
} from "../data/guide-content";
import { SupportHero } from "./support-hero";

export function SystemGuidePage({ role }: { role?: string | undefined }) {
  const active = parseGuideRole(role);
  const guide = GUIDE_BY_ROLE[active];

  return (
    <div className="min-h-screen bg-checkout-page">
      <SupportHero
        title="Hướng dẫn sử dụng TicketHub"
        description="Các bước đơn giản dành cho người mua vé, ban tổ chức và nhân viên soát vé."
        tabs={GUIDE_ROLES}
        activeKey={active}
        basePath="/guide"
        param="role"
      />
      <div
        key={active}
        className="mx-auto max-w-4xl space-y-6 px-4 pt-8 pb-16 sm:px-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-150"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-card p-4 shadow-sheet sm:p-6">
          <p className="text-[15px]">{guide.summary}</p>
          <Button asChild>
            <Link href={guide.ctaHref}>
              {guide.ctaLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ol className="divide-y divide-checkout-border overflow-hidden rounded-2xl bg-card shadow-sheet">
          {guide.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 p-4 sm:p-6">
              <span
                aria-hidden="true"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-fill text-[13px] font-semibold"
              >
                {index + 1}
              </span>
              <div className="min-w-0 space-y-2">
                <h2 className="text-[17px] font-semibold">{step.title}</h2>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
                <details className="support-disclosure group/tips">
                  <summary
                    aria-label={`Lưu ý: ${step.title}`}
                    className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-full px-3 text-[13px] font-semibold transition-colors duration-150 hover:bg-fill focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  >
                    Lưu ý
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground group-open/tips:rotate-180 motion-safe:transition-transform motion-safe:duration-150"
                    />
                  </summary>
                  <ul className="list-disc space-y-2 pt-2 pl-4 text-[15px] leading-relaxed">
                    {step.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </li>
          ))}
        </ol>

        <section className="space-y-2">
          <h2 className="text-[17px] font-semibold">{GUIDE_TIP.title}</h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            {GUIDE_TIP.body}
          </p>
          <Button asChild variant="link" className="px-0 underline">
            <Link href="/faq">Xem câu hỏi thường gặp</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
