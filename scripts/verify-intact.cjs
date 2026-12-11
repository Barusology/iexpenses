// Proves your AdSense, Search Console, ads.txt, robots.txt and sitemap.xml survived the change.
//
//   1) BEFORE deploying:   node scripts/verify-intact.cjs snapshot https://iexpenses.xyz [/google123abc.html]
//      (saves snapshot.json; add the path of your Search Console verification file if you use one)
//   2) AFTER deploying:    node scripts/verify-intact.cjs compare  https://iexpenses.xyz
//
// compare checks: the three root files are byte-identical and not HTML; the AdSense and verification tags are still
// on every page; every route returns 200 with its own title, description, canonical and real text in the raw HTML.
// Needs Node 18+. Exit code 1 means something is wrong.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const [mode, baseArg, ...extra] = process.argv.slice(2);
const BASE = (baseArg || "https://iexpenses.xyz").replace(/\/$/, "");
const SNAP = path.join(__dirname, "..", "snapshot.json");
const FILES = ["/ads.txt", "/robots.txt", "/sitemap.xml", ...extra.filter((a) => a.startsWith("/"))];
const ROUTES = require("../seo/routes-meta.json").routes;
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");

async function get(p) {
  const r = await fetch(BASE + p, { redirect: "manual", headers: { "user-agent": "Mozilla/5.0 verify-intact" } });
  return { status: r.status, type: r.headers.get("content-type") || "", text: await r.text() };
}
function metas(html, name) {
  const out = [];
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const n = m[0].match(/\bname=["']([^"']+)["']/i), c = m[0].match(/\bcontent=["']([^"']*)["']/i);
    if (n && c && n[1].toLowerCase() === name) out.push(c[1]);
  }
  return out;
}
const adsenseScript = (html) => /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=[^"']+/i.exec(html)?.[0] || null;
const words = (html) => {
  const body = html.split(/<body/i)[1] || html;
  return body.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
};

(async () => {
  if (mode === "snapshot") {
    const snap = { taken: new Date().toISOString(), base: BASE, files: {}, home: {} };
    for (const f of FILES) {
      const r = await get(f);
      snap.files[f] = { status: r.status, sha: sha(r.text), bytes: r.text.length };
      console.log(`${f}: HTTP ${r.status}, ${r.text.length} bytes`);
    }
    const home = await get("/");
    snap.home = { adsense: metas(home.text, "google-adsense-account"), verification: metas(home.text, "google-site-verification"), adsenseScript: adsenseScript(home.text) };
    console.log("homepage AdSense meta:", snap.home.adsense.join(", ") || "none");
    console.log("homepage Search Console meta:", snap.home.verification.join(", ") || "none (fine if you verified by file or DNS)");
    fs.writeFileSync(SNAP, JSON.stringify(snap, null, 2));
    console.log(`\nSaved ${path.relative(process.cwd(), SNAP)}. Keep this file until you have compared after deploying.`);
    return;
  }
  if (mode !== "compare") { console.error("Use: snapshot <url> | compare <url>"); process.exit(2); }
  if (!fs.existsSync(SNAP)) { console.error("No snapshot.json. Run the snapshot step BEFORE deploying."); process.exit(2); }
  const snap = JSON.parse(fs.readFileSync(SNAP, "utf8"));
  let bad = 0;
  const fail = (m) => { bad++; console.log("FAIL  " + m); };
  const ok = (m) => console.log("ok    " + m);

  for (const [f, before] of Object.entries(snap.files)) {
    const r = await get(f);
    const isHtml = /text\/html/i.test(r.type);
    if (r.status !== before.status) fail(`${f}: HTTP ${before.status} before, ${r.status} now`);
    else if (r.status === 200 && isHtml && !f.endsWith(".html")) fail(`${f}: now returns HTML instead of the file`);
    else if (sha(r.text) !== before.sha) fail(`${f}: content CHANGED (unless you edited it on purpose, restore it)`);
    else ok(`${f}: identical to before`);
  }
  for (const r of ROUTES) {
    const res = await get(r.path);
    const problems = [];
    if (res.status !== 200) problems.push(`HTTP ${res.status}`);
    const title = (res.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.replace(/&amp;/g, "&").trim();
    if (title !== r.title) problems.push(`title is "${title}"`);
    const can = res.text.match(/<link[^>]*rel=["']canonical["'][^>]*>/i)?.[0]?.match(/href=["']([^"']+)["']/i)?.[1];
    if (can !== r.canonical) problems.push(`canonical is ${can}`);
    const desc = metas(res.text, "description")[0]?.replace(/&amp;/g, "&");
    if (desc !== r.description) problems.push("description differs");
    const w = words(res.text);
    if (w < 120) problems.push(`only ${w} words in the raw HTML`);
    if (snap.home.adsense.length && metas(res.text, "google-adsense-account")[0] !== snap.home.adsense[0]) problems.push("AdSense meta missing/changed");
    if (snap.home.verification.length && !snap.home.verification.every((v) => metas(res.text, "google-site-verification").includes(v))) problems.push("Search Console meta missing/changed");
    if (snap.home.adsenseScript && adsenseScript(res.text) !== snap.home.adsenseScript) problems.push("AdSense script missing/changed");
    if (/monetag|adsterra|popunder|onclickads|clickadu/i.test(res.text)) problems.push("ad-network text found");
    problems.length ? fail(`${r.path}: ${problems.join("; ")}`) : ok(`${r.path}: own title, canonical and ${w} words in raw HTML`);
  }
  console.log(bad ? `\n${bad} problem(s). Do not consider this finished.` : "\nEverything intact: root files unchanged, Google tags present, every page has its own HTML.");
  process.exit(bad ? 1 : 0);
})();
