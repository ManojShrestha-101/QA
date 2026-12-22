import { test, expect } from '@playwright/test';
import {loginPage} from '../..//pageObjects/longin.po'
const testData = requrie('../../fixture/loginFixture.json');

test.beforeEach(async ({page})=>{
    await page.goto('/');
});

test.describe('valid login test', () => {
    test("login using valid username and password", async ({page}) => {
        const login = new loginPage(page);
        
    })

});

