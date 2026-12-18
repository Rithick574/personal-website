// Prints resume/resume.html to public/resume.pdf with headless Chrome.
// Usage: npm run resume   (set CHROME_PATH if Chrome isn't in the default place)
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const src = join(root, "resume", "resume.html");
const out = join(root, "public", "resume.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH to your Chrome or Chromium binary.");

const profile = mkdtempSync(join(tmpdir(), "resume-chrome-"));
try {
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--allow-file-access-from-files",
    `--user-data-dir=${profile}`,
    "--no-pdf-header-footer",
    `--print-to-pdf=${out}`,
    pathToFileURL(src).href,
  ], { stdio: "ignore" });
} finally {
  rmSync(profile, { recursive: true, force: true });
}
console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
