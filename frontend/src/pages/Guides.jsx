import React from "react";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import PublicSiteLayout from "@/components/PublicSiteLayout";
import { ALL_GUIDES } from "@/content/guides";

const groups = ALL_GUIDES.reduce((result, guide) => {
  if (!result[guide.category]) result[guide.category] = [];
  result[guide.category].push(guide);
  return result;
}, {});

const categories = Object.keys(groups).sort();

export default function Guides() {
  return (
    <PublicSiteLayout>
      <section className="py-14 sm:py-20">
        <p className="kicker mb-3">Field notes for your finances</p>
        <h1 className="font-display max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Practical guides for clearer spending records.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-2">
          {ALL_GUIDES.length} original, plain-English guides on expense categories, budgeting
          methods, receipts, cash, subscriptions, and monthly reviews. Every article explains the
          tradeoffs so you can choose a routine that fits your life.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="/demo"
            className="inline-flex h-11 items-center gap-2 rounded-full px-5 font-semibold"
            style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
          >
            Tour the product <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/expense-tracking-guide"
            className="inline-flex h-11 items-center rounded-full border border-hairline-strong px-5 font-semibold hover:bg-tint-hover"
          >
            Start with the basics
          </a>
        </div>
      </section>

      <div className="space-y-14 pb-8">
        {categories.map((category) => (
          <section key={category} aria-labelledby={`category-${category}`}>
            <div className="flex items-end justify-between gap-4 border-b border-hairline pb-3">
              <h2
                id={`category-${category}`}
                className="font-display text-2xl font-bold tracking-tight"
              >
                {category}
              </h2>
              <span className="font-mono-tab text-xs text-ink-3">
                {String(groups[category].length).padStart(2, "0")} guides
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {groups[category].map((guide) => (
                <article
                  key={guide.href}
                  className="flex min-h-56 flex-col rounded-2xl border border-hairline bg-surface-1 p-6 transition hover:border-hairline-strong"
                >
                  <div className="flex items-center justify-between text-xs text-ink-3">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.readMinutes} min
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug">
                    <a href={guide.href} className="hover:underline">
                      {guide.title}
                    </a>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-ink-2">{guide.description}</p>
                  <a
                    href={guide.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                    style={{ color: "var(--brand)" }}
                  >
                    Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mb-16 rounded-3xl border border-hairline bg-surface-1 p-7 sm:p-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="kicker mb-3">See it before you sign up</p>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              A public walkthrough of the tracker.
            </h2>
            <p className="mt-3 leading-7 text-ink-2">
              The demo shows the dashboard, receipt scanning flow, and category analytics using
              sample records. No account or bank connection required.
            </p>
          </div>
          <a href="/demo" className="inline-flex shrink-0 items-center gap-2 font-semibold" style={{ color: "var(--brand)" }}>
            Open the product tour <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </PublicSiteLayout>
  );
}
