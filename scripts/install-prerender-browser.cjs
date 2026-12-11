const { spawnSync } = require("child_process");

if (process.platform === "linux") {
  console.log("Linux build: using @sparticuz/chromium, skipping the Playwright browser download.");
  process.exit(0);
}

console.log("Installing the Playwright Chromium used by the local prerender...");
const result = spawnSync("npx", ["playwright", "install", "chromium"], {
  stdio: "inherit",
  shell: true,
});
process.exit(result.status === null ? 1 : result.status);
