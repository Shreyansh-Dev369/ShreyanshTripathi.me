import { expect, test } from "@playwright/test";

const viewports = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "large-1920", width: 1920, height: 1080 },
];

const routes = ["/", "/projects/shreyanstripathi", "/projects/ageis-x", "/projects/nbos"];

test("homepage renders navigation, hero, about, and exactly three projects", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Shreyansh Tripathi/i);
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Shreyansh");
  await expect(page.locator("#about")).toBeVisible();
  await expect(page.locator("#work article")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "ShreyanshTripathi.me" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "AgeIS-X" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "NBOS" })).toBeVisible();
});

for (const route of routes.slice(1)) {
  test(`case study route ${route} renders heading, diagram, and return link`, async ({
    page,
  }) => {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("figure svg")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Back to Selected Work/i }),
    ).toBeVisible();
  });
}

test("mobile navigation drawer opens and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.getByRole("button", { name: /Open navigation menu/i });
  await expect(toggle).toBeVisible();
  await toggle.click();

  const drawer = page.getByRole("navigation", { name: /Mobile navigation/i });
  await expect(drawer).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
});

for (const vp of viewports) {
  test(`no horizontal overflow at ${vp.name} on homepage`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });
}
