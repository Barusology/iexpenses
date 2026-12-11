import React from "react";
import PublicSiteLayout from "@/components/PublicSiteLayout";

export default function Terms() {
  return (
    <PublicSiteLayout>
      <article className="mx-auto max-w-3xl py-12 sm:py-16">
        <header className="mb-8 border-b border-hairline pb-7">
          <p className="kicker mb-3">Rules for using the service</p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Terms of use</h1>
          <p className="mt-4 text-sm text-ink-3">Effective date: December 10, 2026</p>
        </header>

        <div className="space-y-8 text-sm leading-7 text-ink-2">
          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">1. What iExpenses is</h2>
            <p className="mt-2">
              iExpenses is a personal expense-recording application operated under the Barusology
              project. It lets you create an account, enter expense details, scan receipts, and
              review summaries. It is not a bank, payment processor, lender, investment platform,
              tax service, or financial adviser. It does not connect to your bank account or move
              money.
            </p>
            <p className="mt-2">
              The service is provided for personal recordkeeping. Charts, totals, and category
              summaries describe the information you entered. They do not verify your bank
              balance, your tax position, or the completeness of your financial records.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">2. Accounts and access</h2>
            <p className="mt-2">
              You are responsible for the accuracy of the information you provide and for keeping
              your sign-in credentials secure. Do not share your account or use another person's
              account without permission. If you believe your account has been compromised,
              change your password and contact support through the documented channel.
            </p>
            <p className="mt-2">
              You must be able to form a binding contract in your jurisdiction to create an
              account. The service is not directed at children.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">3. Acceptable use</h2>
            <p className="mt-2">
              Use the service lawfully and only for records you are entitled to keep. Do not
              attempt to access another person's data, interfere with the service, probe its
              security without permission, upload malicious files, or use it to store content that
              infringes another person's rights.
            </p>
            <p className="mt-2">
              Do not enter bank passwords, payment-card numbers, authentication tokens, or other
              credentials into expense notes or receipt images. The service does not need them,
              and they increase the harm if a record is exposed.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">4. Your content</h2>
            <p className="mt-2">
              You retain ownership of the expense records and receipt images you submit. You grant
              the service permission to process that content to provide the features you use,
              including storing records and sending a receipt image to the configured recognition
              provider when you choose to scan it. You are responsible for having the right to
              upload the content.
            </p>
            <p className="mt-2">
              Do not upload other people's identity documents, payment details, or sensitive
              records that are not needed to track an expense.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">5. Third-party services</h2>
            <p className="mt-2">
              The service uses third-party providers for authentication, database hosting, receipt
              recognition, and optional analytics or advertising. Those providers process
              information under their own terms and privacy practices. The current categories of
              providers are described in the{" "}
              <a className="underline" href="/privacy">privacy policy</a> and{" "}
              <a className="underline" href="/cookies">cookie policy</a>.
            </p>
            <p className="mt-2">
              External links, including the public support tracker, are provided for convenience.
              The service does not control those sites and is not responsible for their content or
              availability.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">6. Availability and changes</h2>
            <p className="mt-2">
              The service is provided on an as-available basis. Features may change, be suspended,
              or be removed. The project does not guarantee uninterrupted access or permanent
              storage. Keep your own copy of any record you cannot afford to lose, especially for
              tax, warranty, or dispute purposes.
            </p>
            <p className="mt-2">
              These terms may be updated when the service or its providers change. The effective
              date above identifies the latest published version. Continued use after an update is
              subject to the revised terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">7. Disclaimers and limits</h2>
            <p className="mt-2">
              To the extent permitted by applicable law, the service is provided without warranties
              of any kind, and the project is not liable for indirect, incidental, special, or
              consequential losses arising from use of the service. Nothing in these terms excludes
              rights that cannot be excluded under applicable law.
            </p>
            <p className="mt-2">
              The service does not provide financial, tax, legal, or investment advice. Decisions
              about spending, saving, borrowing, or tax treatment remain yours and may require a
              qualified professional.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink-1">8. Contact</h2>
            <p className="mt-2">
              Questions about these terms can be raised through the{" "}
              <a className="underline" href="/contact">contact page</a>. Do not include passwords,
              authentication tokens, or sensitive financial records in a public request.
            </p>
          </section>
        </div>
      </article>
    </PublicSiteLayout>
  );
}
