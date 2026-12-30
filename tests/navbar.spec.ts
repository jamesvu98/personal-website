import { expect, test } from "@playwright/test";

test("navbar stays visible after clicking a section link, then autohides on scroll", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const header = page.locator("header");

  // 1. Click a section link further down the page
  await page.getByRole("link", { name: /About/i }).click();

  // Wait for smooth scroll to settle and verify header is still visible
  await page.waitForFunction(
    () =>
      Math.abs(
        window.scrollY - (document.getElementById("about")?.offsetTop ?? 0),
      ) < 100,
  );
  await page.waitForTimeout(250);
  await expect(header).toBeInViewport();
  expect((await header.boundingBox())?.y).toBe(0);

  // 2. Scroll down without clicking anywhere else -> header should hide
  const yBeforeDown = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 400);
  await page.waitForFunction((y) => window.scrollY > y, yBeforeDown);
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? 0)
    .toBeLessThan(0);

  // 3. Scroll up -> header should reappear
  await page.waitForTimeout(250);
  const yBeforeUp = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, -400);
  await page.waitForFunction((y) => window.scrollY < y, yBeforeUp);
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? -1)
    .toBe(0);
});

test("navbar reveals when focused via keyboard while hidden", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const header = page.locator("header");

  // Hide the navbar by scrolling down
  await page.mouse.wheel(0, 500);
  await page.waitForFunction(() => window.scrollY > 100);
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? 0)
    .toBeLessThan(0);

  // Focus a link inside the header via keyboard
  await page.keyboard.press("Tab"); // Skip to content link
  await page.keyboard.press("Tab"); // First nav link (Home)
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? -1)
    .toBe(0);
});

test("re-clicking the active section link scrolls back to it", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const aboutLink = page.getByRole("link", { name: /About/i });
  const header = page.locator("header");

  // Jump to About
  await aboutLink.click();
  await page.waitForFunction(() => {
    const el = document.getElementById("about");
    return el ? Math.abs(el.getBoundingClientRect().top - 96) < 20 : false;
  });
  const waitForScrollIdle = () =>
    page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          let timer = window.setTimeout(resolve, 150);
          const onScroll = () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(resolve, 150);
          };
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener(
            "scrollend",
            () => {
              window.clearTimeout(timer);
              window.removeEventListener("scroll", onScroll);
              resolve();
            },
            { once: true, passive: true },
          );
        }),
    );
  await waitForScrollIdle();

  // Scroll away (down, then wait for smooth scroll to finish before scrolling up)
  await page.mouse.wheel(0, 600);
  await waitForScrollIdle();
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? 0)
    .toBeLessThan(0);

  await page.mouse.wheel(0, -200);
  await waitForScrollIdle();
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? -1)
    .toBe(0);

  // Re-click About while hash is already #about -> should scroll back to About
  await aboutLink.click();
  await waitForScrollIdle();
  await page.waitForFunction(() => {
    const el = document.getElementById("about");
    return el ? Math.abs(el.getBoundingClientRect().top - 96) < 20 : false;
  });
  await expect(header).toBeInViewport();
});

test("clicking Home on / without a hash scrolls back to the top", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const header = page.locator("header");

  // Scroll down, wait for scroll to settle, then slightly up to reveal the navbar
  await page.mouse.wheel(0, 600);
  await page.waitForFunction(() => window.scrollY > 300);
  await page.waitForTimeout(250);
  await page.mouse.wheel(0, -100);
  await expect
    .poll(async () => (await header.boundingBox())?.y ?? -1)
    .toBe(0);

  await page.getByRole("link", { name: /Home/i }).click();
  await page.waitForFunction(() => window.scrollY === 0);
  await expect(header).toBeInViewport();
});
