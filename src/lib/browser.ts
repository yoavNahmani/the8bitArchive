import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer, { Browser } from "puppeteer-core";

// Firefox is driven through Puppeteer's WebDriver BiDi backend. puppeteer-core
// doesn't ship a browser binary, so we point it at a Firefox installed via
// `npx puppeteer browsers install firefox`, which lands in the Puppeteer cache.
// (The system Firefox on Ubuntu is usually a snap, which can't be automated.)
function resolveFirefoxPath(): string {
 if (process.env.FIREFOX_EXECUTABLE_PATH) return process.env.FIREFOX_EXECUTABLE_PATH;

 const cacheDir = process.env.PUPPETEER_CACHE_DIR ?? path.join(os.homedir(), ".cache", "puppeteer");
 const firefoxDir = path.join(cacheDir, "firefox");

 let builds: string[] = [];
 try {
  builds = fs.readdirSync(firefoxDir);
 } catch {
  // firefoxDir doesn't exist — handled by the error below
 }

 // Newest build wins so this keeps working after a browser update.
 const binary = builds
  .sort()
  .reverse()
  .map((build) => path.join(firefoxDir, build, "firefox", "firefox"))
  .find((p) => fs.existsSync(p));

 if (!binary) {
  throw new Error(
   "No Firefox binary found. Run `npx puppeteer browsers install firefox`, " +
    "or set FIREFOX_EXECUTABLE_PATH to a Firefox executable."
  );
 }

 return binary;
}

export function launchBrowser(): Promise<Browser> {
 return puppeteer.launch({
  browser: "firefox",
  executablePath: resolveFirefoxPath(),
  headless: true,
 });
}
