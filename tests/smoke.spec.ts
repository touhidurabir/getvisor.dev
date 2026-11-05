import { expect, test } from "@playwright/test";
import { routes } from "./site";

// Every route in the sitemap loads and has exactly one h1.
for (const route of routes()) {
  test(`${route} returns 200 and has an h1`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test.describe("at phone width", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const route of routes()) {
    test(`${route} has no horizontal scroll at 390px`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const { scroll, client } = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(scroll, "page is wider than the screen").toBeLessThanOrEqual(client);
    });
  }
});
