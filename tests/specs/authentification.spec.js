import { test, expect } from "@playwright/test";
import { login } from "../helpers/helper";
import { USERS } from "../datas/userData";

test("en tant qu'utilisateur standard, je peux me connecter", async ({ page }) => {
  await login(page, USERS.STANDARD);
});
