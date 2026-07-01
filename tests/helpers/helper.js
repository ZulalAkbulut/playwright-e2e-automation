import { expect } from "@playwright/test";

export async function login(page, user) {
  await page.goto("https://www.saucedemo.com/");
  await page.locator('[data-test="username"]').fill(user.username);
  await page.locator('[data-test="password"]').fill(user.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
}

export async function addProductToCart(page, product) {
  await page.locator(`[data-test="add-to-cart-${product.testId}"]`).click();
}

export async function goToCheckout(page) {
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
}

export async function completeCheckout(page, user) {
  await page.locator('[data-test="firstName"]').fill(user.firstName);
  await page.locator('[data-test="lastName"]').fill(user.lastName);
  await page.locator('[data-test="postalCode"]').fill(user.postalCode);

  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
}
