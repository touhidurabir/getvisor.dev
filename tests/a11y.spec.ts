import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "./site";

// WCAG 2.2 AA on every route, in both themes. Any violation fails.
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

for (const theme of ["dark", "light"] as const) {
  for (const route of routes()) {
    test(`${route} passes axe in ${theme}`, async ({ page }) => {
      // axe on a long page is slow in WebKit, more so on a busy machine.
      test.slow();
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(route, { waitUntil: "networkidle" });
      // Check the answers inside closed <details> too.
      await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
      const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      const summary = violations.map(
        (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      );
      expect(summary).toEqual([]);
    });
  }
}
