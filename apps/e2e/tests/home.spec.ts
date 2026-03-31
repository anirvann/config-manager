import { expect, test } from "@playwright/test";

test("homepage loads and shows app title", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "React + Fastify BFF setup" })).toBeVisible();
});
