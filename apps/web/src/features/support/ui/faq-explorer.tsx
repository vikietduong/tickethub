"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "../data/faq-content";

export function FaqExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const normalizedQuery = query.trim().toLowerCase();
  const items = FAQ_ITEMS.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      (!normalizedQuery ||
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery)),
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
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
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ví dụ: hoàn tiền, mã QR"
              className="border-control-border bg-background pl-10 shadow-sm"
            />
          </div>
        </div>
        <div className="w-full space-y-2 sm:w-auto">
          <label
            htmlFor="faq-topic"
            className="block text-[13px] font-semibold"
          >
            Chủ đề
          </label>
          <div className="relative">
            <select
              id="faq-topic"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-12 w-full appearance-none rounded-full border border-control-border bg-background pr-10 pl-4 text-[15px] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {FAQ_CATEGORIES.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-4 my-auto size-4 text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
        {items.length === 0 ? (
          <div className="space-y-2 p-6 text-center">
            <p role="status" className="text-[15px] text-muted-foreground">
              Không tìm thấy câu hỏi phù hợp.
            </p>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Xóa bộ lọc
            </Button>
          </div>
        ) : (
          items.map((item, index) => (
            <details
              key={item.id}
              open={index === 0 && !normalizedQuery && category === "all"}
              className="group"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-[15px] font-semibold hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-6">
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground group-open:rotate-180 motion-safe:transition-transform"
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
