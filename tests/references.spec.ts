import { expect, test } from "@playwright/test";

test("references tag filters toggle aria-pressed and display matching cards", async ({
  page,
}) => {
  await page.goto("/references");
  await page.waitForLoadState("networkidle");
  const filterGroup = page.getByRole("group", {
    name: "Filter references by tag",
  });
  const allButton = filterGroup.getByRole("button", { name: "All" });
  const softwareDesignButton = filterGroup.getByRole("button", {
    name: "Software Design",
  });

  await expect(allButton).toHaveAttribute("aria-pressed", "true");
  await expect(softwareDesignButton).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("article")).toHaveCount(1);
  await expect(
    page.getByRole("heading", { name: "Design Patterns Atlas" }),
  ).toBeVisible();

  await softwareDesignButton.click();
  await expect(softwareDesignButton).toHaveAttribute("aria-pressed", "true");
  await expect(allButton).toHaveAttribute("aria-pressed", "false");
  await expect(
    page.getByRole("heading", { name: "Design Patterns Atlas" }),
  ).toBeVisible();

  await allButton.click();
  await expect(allButton).toHaveAttribute("aria-pressed", "true");
});
