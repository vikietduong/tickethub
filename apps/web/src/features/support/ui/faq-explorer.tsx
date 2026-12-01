"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { CustomSelect } from "@/shared/ui/custom-select";
import { Input } from "@/shared/ui/input";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "../data/faq-content";

const TOPIC_OPTIONS = FAQ_CATEGORIES.map(({ id, label }) => ({
  value: id,
  label,
}));

export function FaqExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const searchRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const hasFilters = Boolean(normalizedQuery) || category !== "all";
  const items = FAQ_ITEMS.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      (!normalizedQuery ||
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery)),
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl bg-card p-4 shadow-sheet sm:p-6">
        <div className="flex flex-wrap gap-4">
          <div className="w-full min-w-0 space-y-2 sm:w-auto sm:flex-1">
            <label
              htmlFor="faq-search"
              className="block text-[13px] font-semibold"
            >
              Tìm câu hỏi
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-4 my-auto size-4 text-muted-foreground"
              />
              <Input
                id="faq-search"
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ví dụ: hoàn tiền, mã QR"
                className="pl-10"
              />
            </div>
          </div>
          <div className="w-full space-y-2 sm:w-56">
            <label
              htmlFor="faq-topic"
              className="block text-[13px] font-semibold"
            >
              Chủ đề
            </label>
            <CustomSelect
              id="faq-topic"
              ariaLabel="Chủ đề"
              value={category}
              options={TOPIC_OPTIONS}
              onChange={setCategory}
              className="w-full"
            />
          </div>
        </div>
        <div
          className={
            hasFilters
              ? "flex flex-wrap items-center justify-between gap-x-4 border-t border-checkout-border"
              : "sr-only"
          }
        >
          <p role="status" className="text-[13px] text-muted-foreground">
            {hasFilters && `${items.length} câu hỏi`}
          </p>
          {hasFilters && (
            <Button
              type="button"
              variant="link"
              className="px-0"
              onClick={() => {
                setQuery("");
                setCategory("all");
                searchRef.current?.focus();
              }}
            >
              Xóa bộ lọc
            </Button>
          )}
        </div>
      </div>

      <div className="divide-y divide-checkout-border overflow-hidden rounded-2xl bg-card shadow-sheet">
        {items.length === 0 ? (
          <p className="p-6 text-center text-[15px] text-muted-foreground">
            Không tìm thấy câu hỏi phù hợp.
          </p>
        ) : (
          items.map((item, index) => (
            <details
              key={item.id}
              open={index === 0 && !hasFilters}
              className="support-disclosure group/question"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-[15px] font-semibold transition-colors duration-150 group-open/question:text-primary hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:px-6">
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground group-open/question:rotate-180 group-open/question:text-primary motion-safe:transition-transform motion-safe:duration-150"
                />
              </summary>
              <p className="px-4 pb-4 text-[15px] leading-relaxed text-muted-foreground sm:px-6">
                {item.answer}
              </p>
            </details>
          ))
        )}
      </div>

      <section className="space-y-2">
        <h2 className="text-[17px] font-semibold">Cần hướng dẫn từng bước?</h2>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          Xem hướng dẫn dành cho người mua vé, ban tổ chức và nhân viên soát vé.
        </p>
        <Button asChild variant="link" className="px-0 underline">
          <Link href="/guide">Mở trang Hướng dẫn sử dụng</Link>
        </Button>
      </section>
    </div>
  );
}
