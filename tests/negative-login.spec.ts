import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { expectedMessage, invalidPasswordCredentials, invalidUserPassCredentials, validateCredentials } from '../test-data/loginData';
import { invalidUserNameCredentials } from '../test-data/loginData';

test('verify login wirh incorrect username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        invalidUserNameCredentials.userName,
        invalidUserNameCredentials.password
    );
    const message = await loginPage.errorMessage.textContent();
    console.log('Error Message:', message);
    expect(message).toBe(expectedMessage.invalidUsername);
});
test('verify login with incorrect password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        invalidPasswordCredentials.userName,
        invalidPasswordCredentials.password
    );
    const message = await loginPage.errorMessage.textContent();
    console.log('Error message :', message);
    expect(message).toBe(expectedMessage.invalidPassword);
});
test('verify login with incorrect username and incorrect password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        invalidUserPassCredentials.userName,
        invalidUserPassCredentials.password
    )
    const message = await loginPage.errorMessage.textContent();
    console.log('Error message :', message);
    expect(message).toBe(expectedMessage.invalidUsername);
});
test('verify login with blank username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.password.fill(validateCredentials.password);
    await loginPage.loginButton.click();
    const message = await loginPage.errorMessage.textContent();
    console.log(message);
    expect(message).toBe(expectedMessage.invalidUsername);
});
test('Verify login with blank password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.username.fill(validateCredentials.username);
    await loginPage.loginButton.click();
    const message = await loginPage.errorMessage.textContent();
    console.log('Error Message:', message);
    expect(message).toBe(expectedMessage.invalidPassword);

});