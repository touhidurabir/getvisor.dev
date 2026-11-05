import { expect, test } from "@playwright/test";

test("the theme toggle switches and the choice persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveAttribute("data-theme", /./);

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("visor-theme"))).toBe("light");

  // Kept after a reload and on another page, even though the system is dark.
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.goto("/docs/");
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();

  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});
