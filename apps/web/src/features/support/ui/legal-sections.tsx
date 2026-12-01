import {
  PRIVACY_BLOCKS,
  REFUND_NOTES,
  REFUND_POLICIES,
  TERMS_SECTIONS,
} from "../data/faq-content";

const ARTICLE =
  "space-y-6 rounded-2xl border border-border bg-card p-4 text-[15px] leading-relaxed sm:p-6";

export function TermsSection() {
  return (
    <article className={ARTICLE}>
      <h2 className="text-[17px] font-semibold">Điều khoản sử dụng</h2>
      <div className="divide-y divide-border">
        {TERMS_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="space-y-2 py-4 first:pt-0 last:pb-0"
          >
            <h3 className="font-semibold">{section.title}</h3>
            <p className="text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

export function PrivacySection() {
  return (
    <article className={ARTICLE}>
      <h2 className="text-[17px] font-semibold">Chính sách bảo mật</h2>
      <div className="divide-y divide-border">
        {PRIVACY_BLOCKS.map((block) => (
          <section
            key={block.title}
            className="space-y-2 py-4 first:pt-0 last:pb-0"
          >
            <h3 className="font-semibold">{block.title}</h3>
            <p className="text-muted-foreground">{block.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

export function RefundSection() {
  return (
    <article className={ARTICLE}>
      <h2 className="text-[17px] font-semibold">Chính sách hoàn vé</h2>
      <ul className="list-disc space-y-2 pl-4 text-muted-foreground">
        {REFUND_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <div className="space-y-4">
        {REFUND_POLICIES.map((policy) => (
          <section
            key={policy.name}
            className="rounded-2xl border border-border"
          >
            <h3 className="rounded-t-2xl bg-muted px-4 py-4 font-semibold">
              {policy.name}
            </h3>
            <ul className="divide-y divide-border">
              {policy.rows.map((row) => (
                <li key={row.when} className="space-y-2 px-4 py-4">
                  <p className="text-muted-foreground">{row.when}</p>
                  <p className="font-semibold">{row.result}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
