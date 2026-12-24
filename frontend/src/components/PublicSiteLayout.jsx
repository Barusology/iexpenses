import React from "react";
import { Wallet } from "lucide-react";

export default function PublicSiteLayout({ children, showProductHuntBadge = false }) {
  return (
    <div className="min-h-screen bg-surface-0 text-ink-1">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface-1 focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header className="border-b border-hairline bg-surface-0/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-4">
          <a href="/" className="flex items-center gap-2.5" aria-label="iEXPENSES home">
            <span
              className="grid h-9 w-9 place-items-center rounded-xl"
              style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
            >
              <Wallet className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">iEXPENSES</span>
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-3 text-sm sm:gap-4">
            <a className="hidden text-ink-2 hover:text-ink-1 sm:inline" href="/guides">
              Guides
            </a>
            <a className="hidden text-ink-2 hover:text-ink-1 md:inline" href="/demo">
              Product tour
            </a>
            <a className="hidden text-ink-2 hover:text-ink-1 lg:inline" href="/receipt-scanner">
              Receipt scanner
            </a>
            <a className="hidden text-ink-2 hover:text-ink-1 lg:inline" href="/about">
              About
            </a>
            <details className="relative sm:hidden">
              <summary className="cursor-pointer list-none rounded-full border border-hairline-strong px-3 py-2 font-semibold hover:bg-tint-hover">
                Explore
              </summary>
              <div className="absolute right-0 top-full z-30 mt-2 grid min-w-48 gap-1 rounded-xl border border-hairline bg-surface-1 p-2 shadow-lg">
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/guides">Guides</a>
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/demo">Product tour</a>
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/receipt-scanner">Receipt scanner</a>
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/about">About</a>
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/contact">Contact</a>
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/privacy">Privacy</a>
                <a className="rounded-lg px-3 py-2 text-ink-2 hover:bg-tint-hover hover:text-ink-1" href="/terms">Terms</a>
              </div>
            </details>
            <a
              href="/login"
              className="rounded-full border border-hairline-strong px-4 py-2 font-semibold hover:bg-tint-hover"
            >
              Sign in
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5">
        {children}
      </main>

      <footer className="mt-20 border-t border-hairline">
        <div className="mx-auto max-w-6xl px-5 py-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1 text-sm text-ink-3">
              <p>Powered by Barusology INITIATIVE</p>
              <p>© 2026 iEXPENSES. All rights reserved.</p>
              <p className="max-w-xs pt-2 text-xs leading-5">
                A personal recordkeeping tool, not a bank, tax service, or financial adviser.
              </p>
            </div>
            <nav aria-label="Footer navigation" className="grid gap-x-8 gap-y-2 text-sm text-ink-3 sm:grid-cols-2">
              <a className="hover:text-ink-1" href="/guides">All guides</a>
              <a className="hover:text-ink-1" href="/demo">Product tour</a>
              <a className="hover:text-ink-1" href="/receipt-scanner">Receipt scanner</a>
              <a className="hover:text-ink-1" href="/expense-tracking-guide">Expense tracking guide</a>
              <a className="hover:text-ink-1" href="/about">About</a>
              <a className="hover:text-ink-1" href="/contact">Contact</a>
              <a className="hover:text-ink-1" href="/privacy">Privacy policy</a>
              <a className="hover:text-ink-1" href="/terms">Terms of use</a>
              <a className="hover:text-ink-1" href="/cookies">Cookie policy</a>
            </nav>
          </div>
          {showProductHuntBadge && (
            <div className="mt-8">
              <div
                style={{
                  fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  border: "1px solid rgb(224, 224, 224)",
                  borderRadius: 12,
                  padding: 20,
                  maxWidth: 500,
                  background: "rgb(255, 255, 255)",
                  boxShadow: "rgba(0, 0, 0, 0.05) 0px 2px 8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <img
                    alt="iExpenses"
                    src="https://ph-files.imgix.net/8e2dca64-5aec-4e61-8e3c-8e0f416b0a1e.svg?auto=compress,format&codec=mozjpeg&cs=strip&fit=crop&h=80&w=80"
                    style={{ width: 64, height: 64, borderRadius: 8, objectFit: "cover", flexShrink: 0 }}
                  />
                  <div style={{ flex: "1 1 0%", minWidth: 0 }}>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 18,
                        fontWeight: 600,
                        color: "rgb(26, 26, 26)",
                        lineHeight: 1.3,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      iExpenses
                    </h3>
                    <p
                      style={{
                        margin: "4px 0px 0px",
                        fontSize: 14,
                        color: "rgb(102, 102, 102)",
                        lineHeight: 1.4,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      Scan receipts with AI and track personal expenses
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.producthunt.com/products/iexpenses?embed=true&utm_source=embed&utm_medium=post_embed"
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    marginTop: 12,
                    padding: "8px 16px",
                    background: "rgb(255, 97, 84)",
                    color: "rgb(255, 255, 255)",
                    textDecoration: "none",
                    borderRadius: 9999,
                    fontSize: 16,
                    fontWeight: 600,
                    lineHeight: 1.5,
                  }}
                >
                  Check it out on Product Hunt →
                </a>
              </div>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
