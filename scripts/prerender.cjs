// Usage:  node scripts/prerender.cjs [buildDir=dist] [outDir=prerendered]
// Needs:  npm install --save-dev playwright && npx playwright install chromium   (build machine only, not your server)
//
// What it does: serves your built app locally, opens each route from seo/routes-meta.json in a real browser,
// waits for your app to draw its real content, gives the page its own title / description / canonical / og tags,
// and saves the finished HTML to outDir/<route>/index.html.
// Because it snapshots what your app really shows, the text crawlers get matches what people see.
//
// It never touches ads.txt, robots.txt, sitemap.xml or your Google verification/AdSense tags: those stay in
// your build output, and this script only checks that the AdSense and Search Console <meta> tags survive.
//
// IMPORTANT: remove Monetag/Adsterra first. This script also strips any ad-network script it finds, and blocks
// AdSense/ad requests while snapshotting so no ad markup is baked into the saved pages.
const fs = require("fs");
const path = require("path");
const http = require("http");
const { pathToFileURL } = require("url");
const frontendDir = path.resolve(__dirname, "../frontend");
const { chromium } = require(require.resolve("playwright", { paths: [frontendDir] }));

// Vercel's build image has no apt and lacks the shared libraries Playwright's
// Chromium needs. On Linux, use the serverless Chromium build that bundles them.
// Locally (Windows/macOS), use the normal Playwright browser.
async function launchBrowser() {
  if (process.platform === "linux") {
    try {
      const entry = require.resolve("@sparticuz/chromium", { paths: [frontendDir] });
      const loaded = await import(pathToFileURL(entry).href);
      const serverlessChromium = loaded.default || loaded;
      const executablePath = await serverlessChromium.executablePath();
      const args = serverlessChromium.args.filter((arg) => !arg.startsWith("--headless"));
      console.log(`Using serverless Chromium: ${executablePath}`);
      return await chromium.launch({
        executablePath,
        args,
        headless: true,
      });
    } catch (error) {
      console.warn(`WARN  serverless Chromium unavailable (${error.message}); trying the Playwright browser.`);
    }
  }
  return chromium.launch();
}

const buildDir = path.resolve(process.argv[2] || "dist");
const outDir = path.resolve(process.argv[3] || "prerendered");
const ROUTES = require("../seo/routes-meta.json").routes;
const ROOT = process.env.ROOT_SELECTOR || "#root"; // change if your app mounts somewhere else, e.g. "#app"
const NAMES = "monetag|adsterra|popunder|pop-under|onclickads|propeller|clickadu|popads|ezoic";
const BLOCK = new RegExp(`${NAMES}|googlesyndication|doubleclick|adservice\\.google`, "i");
const MIN_WORDS = 120;
const ADSENSE_CLIENT = "ca-pub-5817549134036094";
// Google's preferred placement: one async snippet in <head>. It is added only to
// routes marked ads:true in seo/routes-meta.json (public guide/content pages).
// Login, signup, and all authenticated app screens never receive it.
// Ads load immediately on public content pages. Google's Privacy & messaging
// message handles ad consent in the EEA and the UK; elsewhere, request
// non-personalized ads only when this visitor chose Reject (and allow
// personalization when they chose Accept). Must run before adsbygoogle.js.
const AD_CONSENT_SNIPPET =
  `    <script>(function(){var c=null;try{c=localStorage.getItem("iexpenses-cookie-consent")}catch(e){}if(c==="rejected"){(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1}else if(c==="accepted"){(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=0}})();</script>\n`;
const ADSENSE_SNIPPET =
  AD_CONSENT_SNIPPET +
  `    <script async id="google-adsense-script" src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>\n`;
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff": "font/woff",
  ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml", ".map": "application/json",
};

const indexFile = path.join(buildDir, "index.html");
if (!fs.existsSync(indexFile)) {
  console.error(`No index.html in ${buildDir}. Build your app first, or pass the build folder: node scripts/prerender.cjs <buildDir>`);
  process.exit(1);
}
const sourceHtml = fs.readFileSync(indexFile, "utf8");

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  let file = path.resolve(buildDir, "." + urlPath);
  if (file !== buildDir && !file.startsWith(buildDir + path.sep)) { res.writeHead(403); return res.end(); }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    if (path.extname(urlPath)) { res.writeHead(404); return res.end(); }
    file = indexFile; // single-page-app fallback
  }
  res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

const LINKS = ROUTES.map((r) => ({ path: r.path, label: r.title.split("|")[0].trim() }));

(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await launchBrowser();
  let failures = 0;

  for (const r of ROUTES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.route("**/*", (route) => (BLOCK.test(route.request().url()) ? route.abort() : route.continue()));
    await page.goto(base + r.path, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
    try {
      await page.waitForFunction((sel) => {
        const el = document.querySelector(sel);
        return el && el.innerText.trim().length > 40;
      }, ROOT, { timeout: 20000 });
    } catch {
      console.log(`WARN  ${r.path}: ${ROOT} stayed almost empty. Check ROOT_SELECTOR or whether the page needs login.`);
    }
    await page.waitForTimeout(500);

    const words = await page.evaluate(({ r, ROOT, NAMES, LINKS }) => {
      const root = document.querySelector(ROOT);
      const count = root ? root.innerText.split(/\s+/).filter(Boolean).length : 0;
      document.title = r.title;
      const setMeta = (attr, key, val) => {
        let el = document.head.querySelector(`meta[${attr}="${key}"]`);
        if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
        el.setAttribute("content", val);
      };
      setMeta("name", "description", r.description);
      setMeta("name", "robots", r.index ? "index, follow" : "noindex, nofollow");
      setMeta("property", "og:title", r.title);
      setMeta("property", "og:description", r.description);
      setMeta("property", "og:url", r.canonical);
      let can = document.head.querySelector('link[rel="canonical"]');
      if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
      can.setAttribute("href", r.canonical);
      const re = new RegExp(NAMES, "i");
      document.querySelectorAll("script").forEach((s) => { if (re.test(s.src || "") || re.test(s.textContent || "")) s.remove(); });
      // crawlable links for bots that do not run JavaScript (your app replaces this once it loads)
      if (root && root.querySelectorAll('a[href^="/"]').length < 3) {
        const nav = document.createElement("nav");
        nav.setAttribute("aria-label", "Site pages");
        nav.innerHTML = LINKS.filter((l) => l.path !== r.path).map((l) => `<a href="${l.path}">${l.label}</a>`).join(" · ");
        root.appendChild(nav);
      }
      return count;
    }, { r, ROOT, NAMES, LINKS });

    const html = await page.content();
    await page.close();

    let finalHtml = html;
    if (r.ads) {
      // Drop any AdSense tag the app injected at runtime so the single static head
      // snippet (which sets the Reject/Accept flag before adsbygoogle.js) is used.
      finalHtml = finalHtml.replace(
        /<script\b[^>]*\bsrc=["'][^"']*adsbygoogle\.js[^"']*["'][^>]*>\s*<\/script>/gi,
        "",
      );
      finalHtml = finalHtml.replace("</head>", `${ADSENSE_SNIPPET}</head>`);
    } else if (/adsbygoogle\.js/i.test(finalHtml)) {
      console.log(`FAIL  ${r.path}: AdSense snippet found on a non-content page`);
      failures++;
    }
    if (r.ads && !/adsbygoogle\.js/i.test(finalHtml)) {
      console.log(`FAIL  ${r.path}: missing AdSense snippet in <head>`);
      failures++;
    }
    if (r.ads && !/requestNonPersonalizedAds/.test(finalHtml)) {
      console.log(`FAIL  ${r.path}: missing AdSense consent snippet before adsbygoogle.js`);
      failures++;
    }

    // the Google tags that already live in your index.html must survive untouched
    const mustKeep = [
      [/google-adsense-account/i, "AdSense account meta"],
      [/google-site-verification/i, "Search Console verification meta"],
      [/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/i, "AdSense script"],
    ];
    for (const [re, label] of mustKeep) {
      if (re.test(sourceHtml) && !re.test(finalHtml)) { console.log(`FAIL  ${r.path}: lost ${label}`); failures++; }
    }

    const target = r.path === "/" ? path.join(outDir, "index.html") : path.join(outDir, r.path, "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, finalHtml);
    const flag = words < MIN_WORDS ? "WARN " : "ok   ";
    console.log(`${flag} ${r.path}  ->  ${path.relative(process.cwd(), target)}  (${words} visible words${words < MIN_WORDS ? ", thin: add real content to this page" : ""})`);
  }

  // Signed-in screens get an empty app shell; unknown addresses get a real 404 page.
  const shell = sourceHtml
    .replace(/<link rel="canonical"[^>]*>/i, "")
    .replace(/<meta name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />');
  fs.writeFileSync(path.join(outDir, "app.html"), shell);
  fs.writeFileSync(path.join(outDir, "404.html"), shell.replace(/<title>[^<]*<\/title>/i, "<title>Page Not Found | iExpenses</title>"));

  await browser.close();
  server.close();
  console.log(failures ? `\n${failures} problem(s). Fix before deploying.` : `\nDone. Deploy the "${path.basename(outDir)}" folder with your server (see README).`);
  process.exit(failures ? 1 : 0);
})();
