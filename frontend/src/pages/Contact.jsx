import React from "react";
import { ArrowRight } from "lucide-react";
import PublicSiteLayout from "@/components/PublicSiteLayout";

const BEFORE = [
  "The email address associated with the account, if the question is account-specific.",
  "A short description of what you expected and what happened.",
  "The browser and device you were using, without passwords or full card numbers.",
  "For a privacy request, the type of request and the account email, but no receipts or financial documents.",
];

export default function Contact() {
  return (
    <PublicSiteLayout>
      <article className="mx-auto max-w-3xl py-12 sm:py-16">
        <header className="border-b border-hairline pb-8">
          <p className="kicker mb-3">Contact and support</p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            How to reach the iExpenses team.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-2">
            iExpenses is a small project operated by Barusology INITIATIVE. Support, corrections,
            privacy requests, and feedback are handled by email at contact@emailpro.website.
          </p>
        </header>

        <div className="mt-9 space-y-9 text-base leading-8 text-ink-2">
          <section>
            <h2 className="font-display text-2xl font-bold text-ink-1">Email support</h2>
            <p className="mt-3">
              Email us about bugs, account questions, content corrections, and privacy requests.
            </p>
            <a
              href="mailto:contact@emailpro.website"
              className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold"
              style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
            >
              contact@emailpro.website
            </a>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-ink-1">What to include</h2>
            <p className="mt-3">
              A clear report is easier to act on. Include only the information needed to
              understand the problem, and never post a password, authentication token, full card
              number, or an unredacted receipt image in an email.
            </p>
            <ul className="mt-4 space-y-2.5">
              {BEFORE.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: "var(--brand)" }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-ink-1">Privacy and data requests</h2>
            <p className="mt-3">
              For questions about account information, expense records, analytics, or advertising
              technologies, read the{" "}
              <a className="underline underline-offset-4" href="/privacy">privacy policy</a> and{" "}
              <a className="underline underline-offset-4" href="/cookies">cookie policy</a> first.
              If the answer is not there, email us with the subject Privacy request and describe the action you need. Do not attach sensitive records.
            </p>
            <p className="mt-3">
              The service does not currently provide a self-service account deletion control.
              An email request is the documented path for access, correction, or
              deletion questions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-ink-1">Content corrections</h2>
            <p className="mt-3">
              Guides are reviewed for accuracy and updated when a method or provider changes. If
              you find an error, a broken link, or an example that is unclear, include the page
              address and the sentence you are questioning. Corrections are welcome, especially
              when they come with a source or a concrete example.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-ink-1">What this channel is not</h2>
            <p className="mt-3">
              This inbox is not a bank, tax adviser, or emergency service. Do not use it
              to report a lost card, a fraudulent charge, or a financial emergency. Contact your
              bank or the relevant provider directly for those issues. iExpenses cannot reverse a
              payment or access your financial accounts.
            </p>
            <a href="/about" className="mt-5 inline-flex items-center gap-2 font-semibold" style={{ color: "var(--brand)" }}>
              More about the project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </section>
        </div>
      </article>
    </PublicSiteLayout>
  );
}
