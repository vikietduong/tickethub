import Link from "next/link";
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
    <div className="min-h-screen bg-muted">
      <SupportHero
        title="Hướng dẫn sử dụng TicketHub"
        description="Các bước đơn giản dành cho người mua vé, ban tổ chức và nhân viên soát vé."
        tabs={GUIDE_ROLES}
        activeKey={active}
        basePath="/guide"
        param="role"
      />
      <div className="mx-auto max-w-4xl space-y-8 px-4 pt-8 pb-16 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
          <p className="text-[15px]">{guide.summary}</p>
          <Button asChild>
            <Link href={guide.ctaHref}>{guide.ctaLabel}</Link>
          </Button>
        </div>

        <ol className="divide-y divide-border rounded-2xl border border-border bg-card">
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
                <ul className="list-disc space-y-2 pl-4 text-[15px] leading-relaxed">
                  {step.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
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
