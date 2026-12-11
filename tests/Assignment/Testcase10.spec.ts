import { test, expect } from "@playwright/test";

test("Element Based Waits Demo", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    // Wait For Selector
    await page.waitForSelector("#user-name", {
        state: "visible"
    });

    // Wait For Element State
    await page.locator("#user-name").waitFor({
        state: "visible"
    });

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    // Wait For Text
    await expect(page.locator(".title"))
        .toContainText("Products");

    // Wait For Element State after login
    await page.locator(".inventory_list").waitFor({
        state: "visible"
    });

    // Wait For Timeout (not recommended in real projects)
    await page.waitForTimeout(3000);

    console.log("All waits executed successfully");
});