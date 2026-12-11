import {
  SITE_ORIGIN,
  getPageMetadata,
  shouldLoadAdsense,
  shouldLoadPostHog,
} from "./sitePolicy";
import { GUIDES, guidePath } from "../content/guides";

const CONTENT_ROUTES = [
  "/guides",
  "/guides/track-expenses-without-bank-linking",
  "/guides/receipt-organization-tips",
  "/guides/monthly-spending-check-in",
  "/receipt-scanner",
  "/expense-tracking-guide",
  ...GUIDES.map((guide) => guidePath(guide.slug)),
];

const NON_CONTENT_ROUTES = [
  "/",
  "/demo",
  "/about",
  "/contact",
  "/terms",
  "/privacy",
  "/cookies",
  "/login",
  "/signup",
  "/dashboard",
  "/transactions",
  "/analytics",
  "/profile",
  "/unknown",
];

describe("public page policy", () => {
  test("canonical origin is the live custom domain, not a deployment host", () => {
    expect(SITE_ORIGIN).toBe("https://iexpenses.xyz");
    expect(SITE_ORIGIN).not.toContain("vercel.app");
    expect(`${SITE_ORIGIN}${getPageMetadata("/expense-tracking-guide").path}`).toBe(
      "https://iexpenses.xyz/expense-tracking-guide",
    );
  });

  test("every article has its own canonical path and metadata", () => {
    for (const guide of GUIDES) {
      const metadata = getPageMetadata(guidePath(guide.slug));
      expect(metadata.path).toBe(guidePath(guide.slug));
      expect(metadata.title).toBe(guide.seoTitle);
      expect(metadata.description).toBe(guide.description);
      expect(metadata.index).toBe(true);
    }
  });

  test.each(CONTENT_ROUTES)("allows AdSense and analytics on content page %s", (path) => {
    expect(shouldLoadAdsense(path)).toBe(true);
    expect(shouldLoadPostHog(path)).toBe(true);
  });

  test.each(NON_CONTENT_ROUTES)("does not load AdSense on %s", (path) => {
    expect(shouldLoadAdsense(path)).toBe(false);
    expect(shouldLoadPostHog(path)).toBe(false);
  });

  test.each(["/login", "/signup", "/about", "/contact", "/terms"])(
    "allows indexing on crawlable page %s",
    (path) => {
      expect(getPageMetadata(path).index).toBe(true);
    },
  );

  test.each(["/dashboard", "/transactions", "/analytics", "/profile", "/unknown"])(
    "marks private or unknown page %s as noindex",
    (path) => {
      expect(getPageMetadata(path).index).toBe(false);
    },
  );

  test("normalizes trailing slashes for public pages", () => {
    expect(getPageMetadata("/expense-tracking-guide/").path).toBe(
      "/expense-tracking-guide",
    );
    expect(shouldLoadAdsense("/expense-tracking-guide/")).toBe(true);
    expect(shouldLoadAdsense("/guides/weekly-expense-review/")).toBe(true);
  });
});
