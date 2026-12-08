import { test, expect } from "@playwright/test";
test("home page show the app name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "HallBook" })).toBeVisible();
  await expect(
    page.getByText("Find and book the perfect hall for your event."),
  ).toBeVisible();
});
