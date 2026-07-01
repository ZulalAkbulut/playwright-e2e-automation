import { test, expect } from "@playwright/test";
import { login, addProductToCart } from "../helpers/helper";
import { USERS } from "../datas/userData";
import { PRODUCTS } from "../datas/produitData";

test.describe("Parcours des utilisateurs authentifiés", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, USERS.STANDARD);
  });

  test("en tant qu'utilisateur connecté, je peux ajouter un produit au panier", async ({
    page,
  }) => {
    await addProductToCart(page, PRODUCTS.BACKPACK);
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });
});
