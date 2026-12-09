import { Page, Locator } from '@playwright/test';
import { validateCredentials } from '../test-data/loginData';

export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly logoutButton: Locator;
    readonly errorMessage: Locator;
    readonly successMessage: Locator

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#submit');
        this.logoutButton = page.getByRole('link', {name: 'Log out'});
        this.errorMessage = page.locator('#error');
        this.successMessage = page.locator('.post-header');
    }
    async navigateToLoginPage() {
    await this.page.goto('/practice-test-login/');
}
    async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  
}
async loginWithValidCredentials() {
    await this.login(
        validateCredentials.username,
        validateCredentials.password
    );
}
}