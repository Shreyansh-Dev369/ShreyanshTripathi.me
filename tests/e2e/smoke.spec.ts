import { expect, test } from "@playwright/test";

test("foundation homepage renders identity and section roadmap", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Shreyansh Tripathi/i);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Shreyansh");
  await expect(page.getByText("Selected Work (3 Projects)")).toBeVisible();
  await expect(page.getByText("/projects/ageis-x")).toBeVisible();
  await expect(page.getByText("/projects/nbos")).toBeVisible();
});
