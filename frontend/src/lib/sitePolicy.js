import { GUIDES, guidePath } from "../content/guides";
import site from "../content/site-pages.json";

export const SITE_ORIGIN = site.origin;

const PAGE_METADATA = site.pages.reduce((pages, page) => {
  pages[page.path] = page;
  return pages;
}, {});

for (const guide of GUIDES) {
  PAGE_METADATA[guidePath(guide.slug)] = {
    path: guidePath(guide.slug),
    title: guide.seoTitle,
    description: guide.description,
    index: true,
    ads: true,
    sitemap: true,
    priority: 0.7,
    changefreq: "monthly",
  };
}

function normalizePath(pathname) {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
}

export function getPageMetadata(pathname) {
  const path = normalizePath(pathname);
  const metadata = PAGE_METADATA[path];
  if (metadata) return { ...metadata, path };

  return {
    title: "Page Not Found | iExpenses",
    description: "The requested iExpenses page could not be found.",
    index: false,
    ads: false,
    path: "/",
  };
}

export function shouldLoadAdsense(pathname) {
  const metadata = PAGE_METADATA[normalizePath(pathname)];
  return Boolean(metadata && metadata.ads);
}

export function shouldLoadPostHog(pathname) {
  return shouldLoadAdsense(pathname);
}
