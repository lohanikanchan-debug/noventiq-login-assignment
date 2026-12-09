import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { expectedMessage, validateCredentials } from "../test-data/loginData";

test("verify login with valid credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(
    validateCredentials.username,
    validateCredentials.password,
  );
});
test("verify login url after successful login", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(
    validateCredentials.username,
    validateCredentials.password,
  );
  const currentURL = page.url();
  console.log("Current URL :", currentURL);
  expect(currentURL).toContain(expectedMessage.successURL);
});
test("verify successful message after login", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(
    validateCredentials.username,
    validateCredentials.password,
  );
  const message = await loginPage.successMessage.textContent();
  console.log("Current message :", message);
  expect(message).toContain(expectedMessage.successMessage);
});
test("verify logout button after login", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(
    validateCredentials.username,
    validateCredentials.password,
  );
  const logOutVisible = await loginPage.logoutButton.textContent();
  console.log(logOutVisible);
  await expect(loginPage.logoutButton).toBeVisible();
});
test("verify logout functionality", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(
    validateCredentials.username,
    validateCredentials.password,
  );
  await loginPage.logoutButton.click();
  await expect(page).toHaveURL(expectedMessage.loginPageURL);
  await page.close();
});
