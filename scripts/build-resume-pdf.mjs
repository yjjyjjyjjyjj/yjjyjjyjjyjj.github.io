// Renders resume.html to an A4 PDF.
// usage: node scripts/build-resume-pdf.mjs <resume page url> <output pdf>
import { chromium } from "playwright";

const [url = "http://localhost:8000/resume.html", out = "resume.pdf"] = process.argv.slice(2);

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.on("console", (msg) => console.log(`[page] ${msg.text()}`));
  await page.goto(url, { waitUntil: "networkidle" });
  // resume.html sets data-ready once it has read index.html, loaded the photo and the fonts
  await page.waitForFunction(() => document.body.dataset.ready, null, { timeout: 30_000 });
  const state = await page.evaluate(() => document.body.dataset.ready);
  if (state !== "1") throw new Error("resume.html could not build the résumé (see [page] logs above)");
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log(`wrote ${out}`);
} finally {
  await browser.close();
}
