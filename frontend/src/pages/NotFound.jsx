import React from "react";
import PublicSiteLayout from "@/components/PublicSiteLayout";

export default function NotFound() {
  return (
    <PublicSiteLayout>
      <section className="py-20">
        <p className="kicker mb-3">Error 404</p>
        <h1 className="font-display text-4xl font-bold tracking-tight">That page does not exist.</h1>
        <p className="mt-4 max-w-xl leading-8 text-ink-2">
          Check the address, or continue to the <a className="underline underline-offset-4" href="/guides">guide library</a> or the <a className="underline underline-offset-4" href="/">homepage</a>.
        </p>
      </section>
    </PublicSiteLayout>
  );
}
