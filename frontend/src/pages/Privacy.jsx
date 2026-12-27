import React from "react";
import PublicSiteLayout from "@/components/PublicSiteLayout";

export default function Privacy() {
  return (
    <PublicSiteLayout>
      <article className="mx-auto max-w-3xl py-12 sm:py-16">
        <header className="mb-8 border-b border-hairline pb-7">
          <p className="kicker mb-3">Privacy and data use</p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Privacy policy</h1>
          <p className="mt-4 text-sm text-ink-3">Effective date: October 30, 2026</p>
        </header>

        <div className="space-y-8 text-sm leading-7 text-ink-2">
          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">What this service does</h2>
            <p className="mt-2">
              iEXPENSES is a personal expense-recording application operated under the
              Barusology project. You can create an account, enter expense details, and
              review summaries. It is not a bank connection, payment service, or financial
              adviser. Do not enter bank passwords, payment-card numbers, or other
              credentials into expense notes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">Information processed</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink-1">Account information:</strong> email address,
                authentication identifiers, and profile details you provide when signing
                in with email or Google.
              </li>
              <li>
                <strong className="text-ink-1">Expense information:</strong> amounts,
                dates, currencies, merchants, categories, notes, and receipt images you
                choose to attach.
              </li>
              <li>
                <strong className="text-ink-1">Technical and usage information:</strong>{" "}
                browser and device details, page visits, and product interactions processed
                by the analytics tools configured for the site, plus error and performance
                diagnostics used to keep the service reliable.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">Service providers</h2>
            <p className="mt-2">
              The application uses Supabase for authentication and database services. If
              you choose receipt scanning, the receipt image is sent to the configured
              receipt-recognition service for extraction; extracted values should be
              reviewed before saving. Google Analytics is loaded only if you accept
              optional cookies. PostHog analytics and session recording are limited to
              the public content pages and also require consent.
            </p>
            <p className="mt-2">
              Sentry is used for error and performance monitoring on the website and API.
              It may receive error messages, stack traces, browser and device metadata,
              performance timings, and release or environment identifiers. Request bodies
              and receipt images are not sent to Sentry, user identity collection is
              disabled, and OAuth callback query strings are removed before events are
              transmitted. Sentry is not used for advertising.
            </p>
            <p className="mt-2">
              These providers process information under their own terms and privacy
              practices. The service may also disclose information when required by law,
              to protect the service and its users, or to respond to a valid legal request.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">Advertising and cookies</h2>
            <p className="mt-2">
              Google AdSense is used only on public content pages: the guide library,
              individual guide articles, the receipt-scanner explainer, and the
              expense-tracking guide. The AdSense library is included in those pages so ads
              can be requested there. It is not included on the homepage, sign-in, sign-up,
              dashboard, transaction, analytics, profile, about, contact, terms, privacy, or
              cookie-policy pages. Google and its partners may use cookies or similar
              technologies to deliver, measure, and personalize ads as permitted by your
              settings and applicable requirements. In the EEA and the UK, Google's consent
              message handles ad consent; elsewhere, ads are personalized unless you select
              Reject, which requests non-personalized ads. Your cookie choice also controls
              optional analytics. PostHog session recording is also limited to those public
              content pages and is not enabled on authenticated expense screens.
            </p>
            <p className="mt-2">
              You can review or change Google ad personalization settings at{" "}
              <a className="underline" href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">
                Google My Ad Center
              </a>
              . You can change your site choice with the Cookie settings control. See our{" "}
              <a className="underline" href="/cookies">cookie policy</a> for details.
            </p>
            <p className="mt-2">
              Supabase authentication and the site’s theme preference use browser storage
              to provide core features. Optional analytics do not load until you accept them
              through the consent controls. Google AdSense loads on public guide pages so ads
              can be served there, with ad personalization handled as described above.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">Retention and your choices</h2>
            <p className="mt-2">
              Account and expense records are processed to provide the features you use.
              The application does not currently provide a self-service account deletion
              control. To ask about access, correction, or deletion of account information,
              email{" "}
              <a className="underline" href="mailto:contact@emailpro.website">contact@emailpro.website</a>
              ; do not include passwords, receipts, or other sensitive personal information.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">Changes to this policy</h2>
            <p className="mt-2">
              This policy may be updated when the service or its providers change. The
              effective date above identifies the latest published version. Continued use
              after an update is subject to the revised policy.
            </p>
          </section>
        </div>
      </article>
    </PublicSiteLayout>
  );
}
