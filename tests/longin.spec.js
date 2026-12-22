import { test } from '@playwright/test';
import { LoginPage } from '../pageObjects/login.po';
import testData from '../fixtures/testFixture.json';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test.describe('valid login test', () => {
    test('login using valid username and password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.username, testData.validUser.password);
        await login.verifyValidLogin();
    });
});

