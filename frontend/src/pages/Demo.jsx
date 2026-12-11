import React from "react";
import { ArrowRight, BarChart3, Check, ReceiptText, ScanLine } from "lucide-react";
import PublicSiteLayout from "@/components/PublicSiteLayout";
import ProductPreview from "@/components/ProductPreview";

const TOUR = [
  {
    id: "dashboard",
    variant: "dashboard",
    kicker: "01 / Dashboard",
    title: "A monthly overview that opens with the record, not a sales pitch.",
    paragraphs: [
      "The dashboard brings the month into one view: total spent, number of entries, the largest category, a category donut, a weekly bar chart, and the most recent transactions. It is a summary of what you entered, so the first job is always to check coverage and correct anything missing.",
      "There is no bank connection and no automatic import. You add purchases yourself or use a receipt scan to prefill a draft. That keeps the setup small and makes the source of every number clear.",
    ],
    points: [
      "Monthly total with a comparison note",
      "Category donut with the top spending groups",
      "Weekly bars for a quick rhythm check",
      "Recent transactions with category and note",
    ],
  },
  {
    id: "scan",
    variant: "scan",
    kicker: "02 / Receipt scanner",
    title: "Scan the receipt, then verify the draft before it becomes a record.",
    paragraphs: [
      "Snap a receipt and the scanner suggests the merchant, amount, date, currency, and category. The suggestions are a first pass, not a verified fact. The workflow is designed around checking the total, date, and currency before saving, because receipt recognition can confuse a subtotal with the final amount.",
      "If the image is blurry or the layout is unusual, enter the values manually from the source receipt. The point is to reduce typing, not to remove your judgment.",
    ],
    points: [
      "Merchant, amount, date, currency, and category suggestions",
      "A visible verification step before saving",
      "Manual entry available when the scan is unclear",
      "Receipt images processed only when you choose to scan",
    ],
  },
  {
    id: "analytics",
    variant: "analytics",
    kicker: "03 / Analytics",
    title: "Read the trend, then open the transactions behind it.",
    paragraphs: [
      "The analytics view shows a spending trend and a category breakdown for the period you select. A chart tells you where to look; it does not tell you why something changed. Open the underlying entries to find the specific purchases behind a spike.",
      "The goal is a clearer question, not a verdict. A higher month can be explained by an annual bill, a trip, or a one-time repair. The record gives you the evidence to tell the difference.",
    ],
    points: [
      "Period toggles for daily, weekly, monthly, and yearly views",
      "Category bars for the largest groups",
      "Trend line with a period total",
      "Transactions available underneath every summary",
    ],
  },
];

const ICONS = { dashboard: BarChart3, scan: ScanLine, analytics: ReceiptText };

export default function Demo() {
  return (
    <PublicSiteLayout>
      <section className="py-14 sm:py-20">
        <p className="kicker mb-3">Public product tour</p>
        <h1 className="font-display max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          See the whole workflow before you create an account.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-2">
          This walkthrough uses sample records to show the dashboard, receipt scanning, and
          analytics screens. Nothing here requires a login, and no real expense data is shown.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="/signup"
            className="inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold"
            style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
          >
            Create your ledger <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/guides"
            className="inline-flex h-12 items-center rounded-full border border-hairline-strong px-6 font-semibold hover:bg-tint-hover"
          >
            Browse the guides
          </a>
        </div>

        <div className="mt-10">
          <ProductPreview variant="dashboard" />
          <p className="mt-3 text-center font-mono-tab text-[10px] uppercase tracking-[0.18em] text-ink-3">
            Product preview with sample records
          </p>
        </div>
      </section>

      <div className="space-y-16 border-t border-hairline py-14">
        {TOUR.map((item) => {
          const Icon = ICONS[item.variant];
          return (
            <section key={item.id} id={item.id} className="grid gap-8 md:grid-cols-2 md:items-center">
              <div className={item.variant === "scan" ? "md:order-2" : ""}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="kicker mb-2">{item.kicker}</p>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight">
                  {item.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-7 text-ink-2">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-ink-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand)" }} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={item.variant === "scan" ? "md:order-1" : ""}>
                <ProductPreview variant={item.variant} />
              </div>
            </section>
          );
        })}
      </div>

      <section className="mb-16 rounded-3xl border border-hairline bg-surface-1 p-7 sm:p-10">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="kicker mb-3">What this tour does not do</p>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              No account, no bank link, no real data.
            </h2>
            <p className="mt-3 leading-7 text-ink-2">
              The screens above are a product preview built with sample records. They show the
              layout and workflow, not a live account. Creating an account is required to save your
              own purchases, and receipt scanning happens only when you choose to upload an image.
            </p>
            <p className="mt-3 leading-7 text-ink-2">
              iEXPENSES records what you enter. It does not connect to a bank, move money, or
              provide financial, tax, or investment advice.
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-0 p-6">
            <h3 className="font-display text-xl font-bold">Ready to try the real thing?</h3>
            <p className="mt-2 text-sm leading-6 text-ink-2">
              Create a free account, add your first purchase, or scan a receipt and verify the
              details before saving.
            </p>
            <a
              href="/signup"
              className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold"
              style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
            >
              Create an account <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs leading-5 text-ink-3">
              Already have one? <a className="underline underline-offset-2" href="/login">Sign in</a>.
            </p>
          </div>
        </div>
      </section>
    </PublicSiteLayout>
  );
}
