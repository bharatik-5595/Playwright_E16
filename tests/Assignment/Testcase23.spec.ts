import {test, expect} from "@playwright/test"
import fs from 'fs'
import loginData from  "../../TestData/loginData.json"
for (const data of loginData) {

    test(`${data.testCase}`, async ({ page }) => {

        await page.goto(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await page.waitForLoadState('networkidle');

        const usernameField = page.locator(
            'input[name="username"]'
        );
        const passwordField = page.locator(
            'input[name="password"]'
        );

        if (data.username !== '') {
            await usernameField.fill(data.username);
        }

        if (data.password !== '') {
            await passwordField.fill(data.password);
        }

        await page.locator('button[type="submit"]').click();

        if (data.expected === 'success') {

            await expect(page).toHaveURL(
                /dashboard/
            );

            console.log(
                `${data.testCase} : Passed`
            );

        } else {

            const errorMsg = page.locator(
                '.oxd-alert-content-text'
            );

            await expect(errorMsg).toBeVisible();

            console.log(
                `${data.testCase} : Error Message Displayed`
            );
        }
    });
}