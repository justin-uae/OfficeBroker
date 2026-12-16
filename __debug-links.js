const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "load" });
  await page.waitForTimeout(1000);
  const links = await page.$$eval("a", (as) => as.map((a) => a.getAttribute("href")).filter(Boolean));
  console.log(JSON.stringify(links.filter((h) => h.includes("office-locations")), null, 2));
  await browser.close();
})();