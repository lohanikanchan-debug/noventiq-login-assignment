import { test, expect } from '../fixtures/fixtures';
import { LoginPage } from '../pages/LoginPage';
import {
    expectedMessage,
    invalidUserNameCredentials,
    invalidPasswordCredentials,
    invalidUserPassCredentials,
    validateCredentials
} from '../test-data/loginData';

async function loginWithValidCredentials(loginPage: LoginPage) {
    await loginPage.login(
        validateCredentials.username,
        validateCredentials.password
    );
}

test('verify login with valid credentials', async ({ loginPage }) => {
 
    await loginWithValidCredentials(loginPage);
    await expect(loginPage.loginButton).not.toBeVisible();
});
test('verify login url after successful login', async ({ loginPage }) => {
 
    await loginWithValidCredentials(loginPage);
    await expect(loginPage.page)
    .toHaveURL(new RegExp(expectedMessage.successURL));
});
test('verify successful message after login', async ({ loginPage }) => {
 
    await loginWithValidCredentials(loginPage);
    await expect(loginPage.successMessage)
    .toContainText(expectedMessage.successMessage);
});
test('verify logout button after login', async ({ loginPage }) => {
  
    await loginWithValidCredentials(loginPage);
    await expect(loginPage.logoutButton).toBeVisible();
});
test('verify logout functionality', async ({ loginPage }) => {
 
    await loginWithValidCredentials(loginPage);
    await loginPage.logoutButton.click();
    await expect(loginPage.page).toHaveURL(expectedMessage.loginPageURL);
  
});
test('verify login with incorrect username', async ({ loginPage }) => {
    
    await loginPage.login(
        invalidUserNameCredentials.userName,
        invalidUserNameCredentials.password
    );
    await expect(loginPage.errorMessage)
    .toHaveText(expectedMessage.invalidUsername);
});
test('verify login with incorrect password', async ({ loginPage }) => {
    
    await loginPage.login(
        invalidPasswordCredentials.userName,
        invalidPasswordCredentials.password
    );
    await expect(loginPage.errorMessage)
    .toHaveText(expectedMessage.invalidPassword);
});
test('verify login with incorrect username and incorrect password', async ({ loginPage }) => {
    
    await loginPage.login(
        invalidUserPassCredentials.userName,
        invalidUserPassCredentials.password
    )
    await expect(loginPage.errorMessage)
    .toHaveText(expectedMessage.invalidUsername);
});
test('verify login with blank username', async ({ loginPage }) => {
    
    await loginPage.password.fill(validateCredentials.password);
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage)
    .toHaveText(expectedMessage.invalidUsername);
});
test('Verify login with blank password', async ({ loginPage }) => {
    
    await loginPage.username.fill(validateCredentials.username);
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage)
    .toHaveText(expectedMessage.invalidPassword);

});