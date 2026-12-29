import { expect, test } from "@playwright/test";

const viewports = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "large-1920", width: 1920, height: 1080 },
];

const routes = [
  "/",
  "/about",
  "/experience",
  "/contact",
  "/projects/shreyanstripathi",
  "/projects/ageis-x",
  "/projects/nbos",
];

test("homepage renders all seven sections in order with exactly three featured projects", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Shreyansh Tripathi/i);
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Shreyansh");
  await expect(page.locator("#work article")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "ShreyanshTripathi.me" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "AgeIS-X" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "NBOS" })).toBeVisible();

  const sectionOrder = await page.evaluate(() =>
    Array.from(document.querySelectorAll("main > section[id]")).map((el) => el.id),
  );
  expect(sectionOrder).toEqual([
    "hero",
    "about",
    "work",
    "experience",
    "arsenal",
    "beyond",
    "contact",
  ]);
});

test("contact page renders direct email, LinkedIn, and GitHub links without a message form", async ({
  page,
}) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("directly");
  await expect(page.getByRole("link", { name: /Email directly/i })).toHaveAttribute(
    "href",
    "mailto:dev.shreyansh369@gmail.com",
  );
  await expect(page.getByRole("link", { name: /Connect on LinkedIn/i })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/shreyansh369",
  );
  await expect(page.getByRole("link", { name: /Connect on GitHub/i })).toHaveAttribute(
    "href",
    "https://github.com/Shreyansh-Dev369",
  );

  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator("textarea")).toHaveCount(0);

  const resumeLink = page.getByRole("link", { name: /Download Resume \(PDF\)/i });
  await expect(resumeLink).toBeVisible();
  await expect(resumeLink).toHaveAttribute(
    "href",
    "/resume/Shreyansh-Tripathi-Resume.pdf",
  );
});

test("navigation anchors resolve to live homepage sections", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: /Primary navigation/i });
  for (const href of ["#about", "#work", "#experience", "#arsenal", "#beyond"]) {
    const link = nav.locator(`a[href="${href}"]`);
    await expect(link).toBeVisible();
  }
});

test("technical arsenal filter switches categories cleanly", async ({ page }) => {
  await page.goto("/#arsenal");

  const filterGroup = page.getByRole("group", {
    name: /Filter technical skills by category/i,
  });
  await filterGroup.getByRole("button", { name: /Languages/i }).click();
  await expect(
    page.getByRole("heading", { name: "Programming Languages" }),
  ).toBeVisible();
  await expect(page.getByText("Intermediate")).toBeVisible();
  await expect(page.getByText("Beginner / Basic")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Frontend Development" })).toBeHidden();

  await filterGroup.getByRole("button", { name: /All Categories/i }).click();
  await expect(page.getByRole("heading", { name: "Frontend Development" })).toBeVisible();
});

test("experience page renders detailed Metrics Mart Infoline case study", async ({
  page,
}) => {
  await page.goto("/experience");

  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Metrics Mart Infoline",
  );
  await expect(page.getByRole("heading", { name: "Internship Timeline" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Responsibilities" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Engineering Work & Systems Developed/i }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Technologies & Tools" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Challenges & Technical Problem-Solving/i }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Key Takeaways" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to Experience/i })).toBeVisible();
});

test("about route and custom 404 page render cleanly", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Shreyansh");
  await expect(page.getByRole("link", { name: /internship case study/i })).toBeVisible();

  const res = await page.goto("/non-existent-route-check");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Page not found");
});

for (const route of routes.slice(4)) {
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
  await expect(drawer.locator('a[href="#experience"]')).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
});

for (const vp of viewports) {
  for (const target of ["/", "/about", "/experience", "/contact"]) {
    test(`no horizontal overflow at ${vp.name} on ${target}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(target);

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasOverflow).toBe(false);
    });
  }
}
