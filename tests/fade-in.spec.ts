import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("sections render visible immediately when prefers-reduced-motion is enabled", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  for (const id of ["about", "experience", "projects"]) {
    const wrapper = page.locator(`#${id}`).locator("xpath=..");
    await expect(wrapper).toHaveCSS("opacity", "1");
  }
});
