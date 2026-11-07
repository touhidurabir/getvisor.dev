import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the docs search finds Doctor and opens it", async ({ page }) => {
  test.slow(); // runs axe on the open dialog
  await page.goto("/docs/install-macos/", { waitUntil: "networkidle" });
  await page.keyboard.press("ControlOrMeta+k");

  const dialog = page.getByRole("dialog", { name: "Search the docs" });
  await expect(dialog).toBeVisible();
  const box = page.getByRole("combobox", { name: "Search the docs" });
  await expect(box).toBeFocused();

  await box.fill("Doctor");
  const options = page.getByRole("option");
  await expect(options.first()).toContainText("First run and Doctor");
  await expect(box).toHaveAttribute("aria-expanded", "true");

  // The open dialog with its results is accessible too.
  const { violations } = await new AxeBuilder({ page })
    .include("dialog")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.map((v) => v.id)).toEqual([]);

  // Arrow keys move the highlighted option.
  const first = await box.getAttribute("aria-activedescendant");
  await page.keyboard.press("ArrowDown");
  const second = await box.getAttribute("aria-activedescendant");
  expect(second).not.toBe(first);
  await expect(page.locator(`#${second}`)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowUp");
  await expect(box).toHaveAttribute("aria-activedescendant", first!);

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/docs\/doctor\//);
  await expect(dialog).toBeHidden();
});

test("Escape closes the search and gives focus back", async ({ page }) => {
  await page.goto("/docs/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Search the docs" });
  await trigger.click();
  const box = page.getByRole("combobox", { name: "Search the docs" });
  await expect(box).toBeFocused();
  await box.fill("no-such-word-anywhere");
  await expect(page.getByRole("dialog").getByRole("status")).toContainText("No results");

  // Tab stays inside the dialog.
  await page.keyboard.press("Alt+Tab");
  await page.keyboard.press("Alt+Tab");
  await expect(box).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});
