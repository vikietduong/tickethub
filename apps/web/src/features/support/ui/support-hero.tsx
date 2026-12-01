import Link from "next/link";

export function SupportHero({
  title,
  description,
  tabs,
  activeKey,
  basePath,
  param,
}: {
  title: string;
  description: string;
  tabs: { key: string; label: string }[];
  activeKey: string;
  basePath: string;
  param: string;
}) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-[28px] leading-tight font-semibold">{title}</h1>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <nav
        aria-label={title}
        className="flex flex-wrap gap-x-6 border-b border-border"
      >
        {tabs.map(({ key, label }) => (
          <Link
            key={key}
            href={{ pathname: basePath, query: { [param]: key } }}
            prefetch={false}
            scroll={false}
            aria-current={key === activeKey ? "page" : undefined}
            className="inline-flex min-h-11 items-center text-[15px] text-muted-foreground decoration-2 underline-offset-8 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=page]:font-semibold aria-[current=page]:text-primary aria-[current=page]:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
