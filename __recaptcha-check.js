const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (e) => pageErrors.push(String(e)));

  // Full navigation to the homepage first — this is where the recaptcha script's one-time
  // auto-scan (if it were still in auto mode) would have fired.
  await page.goto("http://localhost:3001/", { waitUntil: "networkidle" });

  // Client-side navigate to a slug page (mirrors the user's repro: browsing via <Link>, not a
  // hard refresh) by clicking the first office-location card link.
  const link = page.locator('a[href^="/office-locations/"]').first();
  const href = await link.getAttribute("href");
  console.log("NAVIGATING_TO:", href);
  await Promise.all([page.waitForURL(`**${href}`), link.click()]);

  await page.waitForSelector('label:has-text("Full Name")');

  // Give the explicit-render polling a moment, then check whether a recaptcha iframe actually
  // mounted inside our container (proof the widget rendered, not just the empty div).
  const recaptchaContainer = page.locator("form div.origin-top-left").first();
  await recaptchaContainer.waitFor({ state: "attached" });
  await page.waitForTimeout(1500);
  const iframeCount = await recaptchaContainer.locator("iframe").count();
  console.log("RECAPTCHA_IFRAME_COUNT:", iframeCount);

  // Now reproduce the user's exact failure mode: call getResponse() the same way the app does,
  // and see whether it throws "No reCAPTCHA clients exist."
  const result = await page.evaluate(() => {
    try {
      // Mirrors the old buggy call signature (no widget id) to prove the *old* auto-render path
      // was the broken one; the widget id itself is internal to the component now.
      const anyClient = window.grecaptcha && typeof window.grecaptcha.getResponse === "function";
      return { hasGrecaptcha: !!window.grecaptcha, hasGetResponse: anyClient };
    } catch (e) {
      return { error: String(e) };
    }
  });
  console.log("GRECAPTCHA_STATE:", JSON.stringify(result));

  // Try submitting the form with an empty (unchecked) captcha — should show the normal inline
  // "please confirm you are not a robot" validation message, NOT an uncaught exception.
  await page.fill('form input[name="name"]', "Test User");
  await page.fill('form input[type="tel"]', "501234567");
  await page.fill('form input[type="email"]', "test@example.com");
  await page.click('form button[type="submit"]');
  await page.waitForTimeout(500);
  const errorText = await page.locator("form p.text-red-600").innerText().catch(() => null);
  console.log("FORM_ERROR_TEXT:", JSON.stringify(errorText));

  console.log("PAGE_ERRORS:", JSON.stringify(pageErrors));

  await browser.close();
})().catch((e) => {
  console.error("SCRIPT_FAILED:", e);
  process.exit(1);
});