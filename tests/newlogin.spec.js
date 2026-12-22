import {test, expect} from '@playwright/test';
import {LoginPage} from '../pageObjects/login.po';
import testData from '../fixtures/testFixture.json';

test.beforeEach(async ({page})=>{
    await page.goto('/');
});

test.describe('valid login test', () => {
    test("login using valid username and password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.username, testData.validUser.password);
        await login.verifyValidLogin();
    });
});

test.describe('invalid login test', () => {
    test("login using invalid username and password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login(testData.invalidUser.username, testData.invalidUser.password);
        await login.verifyInvalidLogin();
    });
    test("login using invalid username and valid password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login(testData.invalidUser.username, testData.validUser.password);
        await login.verifyInvalidLogin();
    });
    test("login using valid username and invalid password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.username, testData.invalidUser.password);
        await login.verifyInvalidLogin();
    }); 
    test("login using empty username and password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('', '');
        await login.verifyInvalidLogin();
    });
    test("login using empty username and valid password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('', testData.validUser.password);
        await login.verifyInvalidLogin();
    });
    test("login using valid username and empty password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.username, '');
        await login.verifyInvalidLogin();
    });
});
