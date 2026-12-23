//Trong TypeScript mới cần gắn Promise<> vào
//JavaScript thì không có

async function clickElement(locator: string): Promise<void> {
    await page.locator(locator).click();
}

async function getText(locator: string): Promise<string | null> {
    return await page.locator(locator).textContent();
}

async function isVisible(locator: string): Promise<boolean> {
    return await page.locator(locator).isVisible();
}



import { test, expect } from '@playwright/test';

test('Login CRM', async ({ page }) => {

    await page.goto('https://example.com/login');

    await page.locator('#username').fill('admin');

    await page.locator('#password').fill('123456');

    await page.locator('#login-button').click();

    await expect(page.locator('#dashboard')).toBeVisible();

});