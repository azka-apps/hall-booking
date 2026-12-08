import { test, expect } from "@playwright/test";

test("clicking a hall opens its details page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Royal Palace Hall" }).click();
  await expect(page).toHaveURL("/halls/1");
  await expect(
    page.getByRole("heading", { name: "Royal Palace Hall" }),
  ).toBeVisible();
});

test("unknown hall shows not found message", async ({ page }) => {
  await page.goto("/halls/999");
  await expect(
    page.getByRole("heading", { name: "Hall not found" }),
  ).toBeVisible();
});