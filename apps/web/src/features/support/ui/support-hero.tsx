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
    <section className="bg-surface-dark text-background">
      <div className="mx-auto max-w-4xl space-y-6 px-4 pt-24 pb-8 sm:px-6">
        <div className="space-y-2">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight">
            {title}
          </h1>
          <p className="text-[15px] leading-relaxed text-border">
            {description}
          </p>
        </div>
        <nav
          aria-label={title}
          className="flex flex-wrap gap-x-6 border-b border-background/20"
        >
          {tabs.map(({ key, label }) => (
            <Link
              key={key}
              href={{ pathname: basePath, query: { [param]: key } }}
              prefetch={false}
              scroll={false}
              aria-current={key === activeKey ? "page" : undefined}
              className="inline-flex min-h-11 items-center text-[15px] text-border decoration-2 underline-offset-8 transition-colors duration-150 hover:text-background hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[current=page]:font-semibold aria-[current=page]:text-accent aria-[current=page]:underline motion-reduce:transition-none"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
