import { test, expect } from "@playwright/test";
import fs from 'fs'

// JSON file path
let jsonpath = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/TestData/testData/LoginData.json";

// Read JSON data
let loginData = JSON.parse(fs.readFileSync(jsonpath, 'utf-8'));

test.describe('OrangeHRM Login Tests', () => {

    // Loop through all JSON test data
    for (let data of loginData) {

        test(`Login test - ${data.username}`, async ({ page }) => {

            // Navigate to login page
            await page.goto(data.url);

            // Locate username and password fields
            const username = page.locator('input[name="username"]');
            const password = page.locator('input[name="password"]');
            const loginButton = page.locator('button[type="submit"]');

            // Enter username
            await username.fill(data.username);

            // Enter password
            await password.fill(data.password);

            // Click login button
            await loginButton.click();

            // Validate login result
            if (data.username === 'Admin') {

                await expect(page).toHaveURL(/dashboard/);
                console.log('Login successful:', data.username);

            } else {

                await expect(page.locator('.oxd-alert-content-text'))
                    .toHaveText('Invalid credentials');

                console.log('Invalid login as expected:', data.username);
            }

        });

    }

});