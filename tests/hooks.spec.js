import {test, expect} from '@playwright/test';
import '../hooks/hooks.js';


test.only('has title',async({page})=>{
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/)
});

test('get started link', async ({page}) => {
    await page.goto('https://playwright.dev/');
    await page.getByRole('link', {name : 'Get started'}).click();
    await expect (page.getByRole('heading',{name : 'Installation'}))
})
