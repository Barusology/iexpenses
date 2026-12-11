// Usage (once): npm install playwright && npx playwright install chromium
// Then:        node scripts/scan-runtime.cjs https://iexpenses.xyz
//
// Opens each route in a real headless browser (so JavaScript-injected tags show up), clicks around like a visitor,
// and reports: third-party hosts requested, ad-network names, popups/new tabs, redirects off your domain,
// and registered service workers (ad networks often leave one behind).
const path = require("path");
const { chromium } = require(require.resolve("playwright", { paths: [path.resolve(__dirname, "../frontend")] }));

const BASE = (process.argv[2] || "https://iexpenses.xyz").replace(/\/$/, "");
const ROUTES = [
  "/", "/about", "/contact", "/terms", "/cookies", "/demo", "/expense-tracking-guide",
  "/guides", "/guides/monthly-spending-check-in", "/guides/receipt-organization-tips",
  "/guides/track-expenses-without-bank-linking", "/guides/weekly-expense-review",
  "/guides/expense-categories-that-work", "/guides/how-to-read-spending-trends",
  "/guides/keep-receipts-for-taxes", "/login", "/signup", "/privacy", "/receipt-scanner",
];
const NAMES = /monetag|adsterra|popunder|pop-under|onclickads|propeller|clickadu|popads|ezoic/i;
const ownHost = new URL(BASE).host;

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const route of ROUTES) {
    const context = await browser.newContext({ viewport: { width: 390, height: 800 }, isMobile: true });
    const page = await context.newPage();
    const hosts = new Set(), flagged = new Set(), popups = [], redirects = [];
    page.on("request", (req) => {
      let u; try { u = new URL(req.url()); } catch { return; }
      if (u.host && u.host !== ownHost) hosts.add(u.host);
      if (NAMES.test(req.url())) flagged.add(u.host);
    });
    context.on("page", (p) => { if (p !== page) popups.push(p.url() || "(new tab)"); });
    page.on("framenavigated", (f) => {
      if (f === page.mainFrame()) {
        const h = new URL(f.url()).host;
        if (h && h !== ownHost && f.url() !== "about:blank") redirects.push(f.url());
      }
    });
    try {
      await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(3000);
      // popunders usually fire on the first clicks/taps
      for (let i = 0; i < 3; i++) {
        await page.mouse.click(195, 300).catch(() => {});
        await page.waitForTimeout(1200);
      }
      const sw = await page.evaluate(async () => {
        if (!navigator.serviceWorker) return [];
        const regs = await navigator.serviceWorker.getRegistrations();
        return regs.map((r) => (r.active || r.waiting || r.installing || {}).scriptURL).filter(Boolean);
      }).catch(() => []);
      const bad = flagged.size || popups.length || redirects.length;
      if (bad) problems++;
      console.log(`${bad ? "PROBLEM" : "ok     "} ${route}`);
      if (hosts.size) console.log(`         third-party hosts: ${[...hosts].join(", ")}`);
      if (flagged.size) console.log(`         ad-network requests: ${[...flagged].join(", ")}`);
      if (popups.length) console.log(`         popups/new tabs: ${popups.join(", ")}`);
      if (redirects.length) console.log(`         redirected off-site to: ${redirects.join(", ")}`);
      if (sw.length) console.log(`         service workers: ${sw.join(", ")}  (remove any you did not write)`);
    } catch (e) {
      console.log(`ERROR   ${route}: ${e.message.split("\n")[0]}`);
    }
    await context.close();
  }
  await browser.close();
  console.log(problems ? `\n${problems} route(s) still show ad-network behavior.` : "\nNo ad-network requests, popups or redirects detected.");
  process.exit(problems ? 1 : 0);
})();
