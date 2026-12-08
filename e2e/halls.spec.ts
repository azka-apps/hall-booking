import { test, expect } from "@playwright/test";

test("shows 3 hall cards", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("hall-card")).toHaveCount(3);
});

test("first card shows hall details", async ({ page }) => {
  await page.goto("/");
  const firstCard = page.getByTestId("hall-card").first();

  await expect(firstCard).toContainText("Royal Palace Hall");
  await expect(firstCard).toContainText("Lahore");
  await expect(firstCard).toContainText("500 guests");
});
