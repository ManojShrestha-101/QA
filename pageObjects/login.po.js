const {expect} = require('@playwright/test');

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = '#email';
        this.passwordInput = '#password';
        this.loginButton = 'button:has-text("Submit")';
        this.logout = 'button:has-text("Logout")';
        this.loginValidation = '#error';
        this.alertMessage = '//div[@class="alert alert-success"]';
    }

    async login(username, password) {
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    }

    async verifyValidLogin() {
        await expect(this.page.locator(this.logout)).toBeVisible();
    }

    async verifyInvalidLogin() {
      await expect(this.page.locator(this.loginValidation)).toHaveText('Incorrect username or password');
    }
}
