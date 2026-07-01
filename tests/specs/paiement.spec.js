import { test, expect } from "@playwright/test";
import { login, addProductToCart, goToCheckout, completeCheckout } from "../helpers/helper";
import { USERS } from "../datas/userData";
import { PRODUCTS } from "../datas/produitData";
import { CHECKOUT_USERS } from "../datas/checkoutData";

test.describe("Parcours des utilisateurs authentifiés", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, USERS.STANDARD);
  });

  test("finaliser la commande avec un utilisateur standard", async ({
    page,
  }) => {
    await addProductToCart(page, PRODUCTS.BACKPACK);

    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

    await goToCheckout(page);

    await completeCheckout(page, CHECKOUT_USERS.STANDARD);

    await expect(page.locator('[data-test="complete-header"]')).toHaveText(
      "Thank you for your order!",
    );
  });
});
