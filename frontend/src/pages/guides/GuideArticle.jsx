import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, CalendarDays, Check, Clock3 } from "lucide-react";
import PublicSiteLayout from "@/components/PublicSiteLayout";
import { getGuide, guidePath, relatedGuides } from "@/content/guides";
import { SITE_ORIGIN } from "@/lib/sitePolicy";

function slugifyHeading(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDate(value) {
  return new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function GuideJsonLd({ guide }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = `guide-jsonld-${guide.slug}`;
    script.textContent = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.published,
        dateModified: guide.updated,
        author: { "@type": "Organization", name: "iExpenses" },
        publisher: { "@type": "Organization", name: "iExpenses", url: SITE_ORIGIN },
        mainEntityOfPage: `${SITE_ORIGIN}${guidePath(guide.slug)}`,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ]);
    document.head.appendChild(script);
    return () => script.remove();
  }, [guide]);

  return null;
}

export default function GuideArticle() {
  const { slug } = useParams();
  const guide = getGuide(slug);

  if (!guide) {
    return (
      <PublicSiteLayout>
        <section className="py-20">
          <p className="kicker mb-3">Guide not found</p>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            That guide does not exist.
          </h1>
          <p className="mt-4 max-w-xl leading-8 text-ink-2">
            The article may have moved. Browse the full library of expense tracking guides instead.
          </p>
          <a
            href="/guides"
            className="mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold"
            style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
          >
            All guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </PublicSiteLayout>
    );
  }

  const related = relatedGuides(guide);
  const sections = guide.sections.map((section) => ({
    ...section,
    id: slugifyHeading(section.heading),
  }));

  return (
    <PublicSiteLayout>
      <GuideJsonLd guide={guide} />
      <article className="py-12 sm:py-16">
        <header className="mx-auto max-w-3xl border-b border-hairline pb-9">
          <a href="/guides" className="kicker mb-4 inline-block hover:text-ink-1">
            {guide.category} / All guides
          </a>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-2">{guide.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-3">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Updated {formatDate(guide.updated)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" aria-hidden="true" />
              {guide.readMinutes} minute read
            </span>
            <span><a className="underline underline-offset-4" href="/about#author">By the developer of iExpenses</a></span>
          </div>
        </header>

        <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden lg:block" aria-label="On this page">
            <div className="sticky top-6">
              <p className="kicker mb-3">On this page</p>
              <nav className="space-y-2 border-l border-hairline pl-4 text-sm">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block leading-5 text-ink-3 hover:text-ink-1"
                  >
                    {section.heading}
                  </a>
                ))}
                {guide.faq.length > 0 && (
                  <a href="#faq" className="block leading-5 text-ink-3 hover:text-ink-1">
                    Questions
                  </a>
                )}
              </nav>
            </div>
          </aside>

          <div>
            <p className="border-l-2 pl-5 text-lg leading-8 text-ink-1" style={{ borderColor: "var(--brand)" }}>
              {guide.intro}
            </p>

            <div className="mt-10 space-y-10 text-base leading-8 text-ink-2">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-8">
                  <h2 className="font-display text-2xl font-bold leading-snug text-ink-1">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 space-y-2.5">
                      {section.list.map((item) => (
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
                  )}
                </section>
              ))}
            </div>

            {guide.takeaways?.length > 0 && (
              <section className="mt-12 rounded-2xl border border-hairline bg-surface-1 p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-ink-1">What to remember</h2>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-ink-2">
                  {guide.takeaways.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand)" }} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {guide.faq.length > 0 && (
              <section id="faq" className="mt-12 scroll-mt-8 border-t border-hairline pt-9">
                <h2 className="font-display text-2xl font-bold text-ink-1">Questions</h2>
                <div className="mt-5 space-y-6">
                  {guide.faq.map((item) => (
                    <div key={item.q}>
                      <h3 className="font-semibold text-ink-1">{item.q}</h3>
                      <p className="mt-2 text-sm leading-7 text-ink-2">{item.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <aside className="mt-12 rounded-2xl border border-hairline bg-surface-1 p-7 sm:p-8">
              <h2 className="font-display text-2xl font-bold">Put the routine to work</h2>
              <p className="mt-3 max-w-2xl leading-7 text-ink-2">
                Record purchases, group them into categories, and review the information you entered.
                Keep the details and cadence that fit your own needs.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold"
                  style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
                >
                  Start tracking <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/demo"
                  className="inline-flex items-center rounded-full border border-hairline-strong px-5 py-3 font-semibold hover:bg-tint-hover"
                >
                  See the product tour
                </a>
              </div>
            </aside>

            {related.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-bold text-ink-1">Keep reading</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {related.map((item) => (
                    <a
                      key={item.slug}
                      href={guidePath(item.slug)}
                      className="group rounded-xl border border-hairline bg-surface-1 p-5 transition hover:border-hairline-strong"
                    >
                      <span className="text-[10px] uppercase tracking-widest text-ink-3">
                        {item.category}
                      </span>
                      <span className="mt-2 block font-display text-lg font-bold leading-snug group-hover:underline">
                        {item.title}
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    </PublicSiteLayout>
  );
}
