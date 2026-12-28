import { existsSync } from "node:fs";
import puppeteer, { type Browser } from "puppeteer-core";

/**
 * Origin of this very site, for headless Chrome to open. Taken only from server-side environment variables, never
 * from the request (its Host header can be forged, which would let a visitor point Chrome anywhere).
 */
function siteTarget(): { origin: string; headers: Record<string, string> } {
  const headers: Record<string, string> = {};
  if (process.env.SITE_URL) return { origin: new URL(process.env.SITE_URL).origin, headers };

  if (process.env.VERCEL) {
    /* The production domain is public. Preview URLs sit behind Deployment Protection, which the automation bypass
       secret (Project Settings → Deployment Protection) gets through. */
    const production = process.env.VERCEL_ENV === "production";
    const host = production ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL;
    if (!host) throw new Error("No Vercel URL: enable system environment variables or set SITE_URL");
    const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
    if (!production && bypass) headers["x-vercel-protection-bypass"] = bypass;
    return { origin: `https://${host}`, headers };
  }

  return { origin: `http://127.0.0.1:${process.env.PORT || 3000}`, headers };
}

/** Serverless Chromium on Vercel; an installed Chrome (or CHROME_PATH) everywhere else. */
async function launch(): Promise<Browser> {
  if (process.env.VERCEL) {
    const { default: chromium } = await import("@sparticuz/chromium");
    return puppeteer.launch({
      args: await puppeteer.defaultArgs({ args: chromium.args, headless: "shell" }),
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });
  }

  const executablePath = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find((p) => p && existsSync(p));
  if (!executablePath) throw new Error("Chrome not found: set CHROME_PATH");
  return puppeteer.launch({ executablePath, headless: true });
}

/** Prints the résumé sheet of /resume/print to an A4 PDF. Throws rather than returning an incomplete document. */
export async function renderResumePdf(): Promise<Uint8Array<ArrayBuffer>> {
  const { origin, headers } = siteTarget();
  const browser = await launch();
  try {
    const page = await browser.newPage();
    /* Block script files, so no loader, cursor, animations or map run. Inline scripts must still run: React streams a
       long page in pieces and its inline scripts move each piece into place. */
    await page.setRequestInterception(true);
    page.on("request", (request) => void (request.resourceType() === "script" ? request.abort() : request.continue()));
    await page.setExtraHTTPHeaders(headers);
    const response = await page.goto(`${origin}/resume/print`, { waitUntil: "load", timeout: 30000 });
    if (!response?.ok()) throw new Error(`Print page answered ${response?.status()}`);

    /* Never print a partly assembled page: wait until React has no placeholder or unplaced piece left. */
    await page.waitForFunction(() => !document.querySelector('template[id^="B:"], template[id^="P:"], div[hidden][id^="S:"]'), {
      timeout: 10000,
    });

    /* Keep only the sheet: drops the header, footer and everything else in the layout. */
    const found = await page.evaluate(() => {
      const sheet = document.querySelector(".cvprint");
      if (!sheet?.querySelector(".rcv")) return false;
      document.head.append(...document.body.querySelectorAll('link[rel="stylesheet"], style'));
      document.body.replaceChildren(sheet);
      return true;
    });
    if (!found) throw new Error("Résumé sheet missing from the print page");

    await page.emulateMediaType("print");
    const fontsLoaded = await page.evaluate(async () => {
      void document.body.offsetHeight; // lay out, so the fonts the sheet uses start loading
      await document.fonts.ready;
      return ![...document.fonts].some((f) => f.status === "error");
    });
    if (!fontsLoaded) throw new Error("A résumé font failed to load");

    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, timeout: 20000 });
    return new Uint8Array(pdf);
  } finally {
    await browser.close();
  }
}
