import { expect, test } from "@playwright/test";

test("work experience tabs switch via click and update ARIA state", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const tablist = page.getByRole("tablist", { name: "Employers" });
  const macquarie = tablist.getByRole("tab", { name: "MACQUARIE GROUP" });
  const zip = tablist.getByRole("tab", { name: "ZIP CO" });
  const panel = page.getByRole("tabpanel");

  await expect(macquarie).toHaveAttribute("aria-selected", "true");
  await expect(macquarie).toHaveAttribute("tabindex", "0");
  await expect(zip).toHaveAttribute("aria-selected", "false");
  await expect(zip).toHaveAttribute("tabindex", "-1");
  await expect(panel).toContainText("Macquarie Group");

  await zip.click();
  await expect(zip).toHaveAttribute("aria-selected", "true");
  await expect(zip).toHaveAttribute("tabindex", "0");
  await expect(macquarie).toHaveAttribute("aria-selected", "false");
  await expect(macquarie).toHaveAttribute("tabindex", "-1");
  await expect(panel).toContainText("Zip Co");
});

test("work experience tabs support keyboard navigation and wrap around", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const tablist = page.getByRole("tablist", { name: "Employers" });
  const macquarie = tablist.getByRole("tab", { name: "MACQUARIE GROUP" });
  const zip = tablist.getByRole("tab", { name: "ZIP CO" });
  const ato = tablist.getByRole("tab", { name: "ATO" });
  const panel = page.getByRole("tabpanel");

  await macquarie.focus();

  await page.keyboard.press("ArrowDown");
  await expect(zip).toBeFocused();
  await expect(panel).toContainText("Zip Co");

  await page.keyboard.press("End");
  await expect(ato).toBeFocused();
  await expect(panel).toContainText("ATO");

  // Wrap from last tab back to first
  await page.keyboard.press("ArrowDown");
  await expect(macquarie).toBeFocused();
  await expect(panel).toContainText("Macquarie Group");

  // Wrap from first tab to last
  await page.keyboard.press("ArrowUp");
  await expect(ato).toBeFocused();
  await expect(panel).toContainText("ATO");

  await page.keyboard.press("Home");
  await expect(macquarie).toBeFocused();
  await expect(panel).toContainText("Macquarie Group");
});
