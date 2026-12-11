import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await expect(page).toHaveURL(
        "https://www.saucedemo.com/inventory.html"
    );
});

test.afterEach(async ({ page }) => {
    await page.click("#react-burger-menu-btn");

    await expect(
        page.locator("#logout_sidebar_link")
    ).toBeVisible();

    await page.click("#logout_sidebar_link");

    await expect(page).toHaveURL(
        "https://www.saucedemo.com/"
    );
});

// ----------------------------------
// TC01 Complete Checkout
// ----------------------------------
test("TC01: Complete checkout and verify thank you message", async ({ page }) => {

    // Add Product
    await page.click("#add-to-cart-sauce-labs-backpack");

    // Verify Cart Count
    await expect(
        page.locator(".shopping_cart_badge")
    ).toHaveText("1");

    // Open Cart
    await page.click(".shopping_cart_link");

    // Checkout
    await page.click("#checkout");

    // Customer Information
    await page.fill("#first-name", "Bharati");
    await page.fill("#last-name", "Katyal");
    await page.fill("#postal-code", "110058");

    // Continue
    await page.click("#continue");

    // Finish Order
    await page.click("#finish");

    // Verify Checkout Complete URL
    await expect(page).toHaveURL(
        "https://www.saucedemo.com/checkout-complete.html"
    );

    // Verify Thank You Message
    await expect(
        page.locator(".complete-header")
    ).toHaveText("Thank you for your order!");
});

// ----------------------------------
// TC02 Remove Product From Cart
// ----------------------------------
test("TC02: Remove product from cart", async ({ page }) => {

    // Add Product
    await page.click("#add-to-cart-sauce-labs-backpack");

    // Verify Cart Count
    await expect(
        page.locator(".shopping_cart_badge")
    ).toHaveText("1");

    // Open Cart
    await page.click(".shopping_cart_link");

    // Remove Product
    await page.click("#remove-sauce-labs-backpack");

    // Verify Item Removed
    await expect(
        page.locator(".cart_item")
    ).toHaveCount(0);

    // Verify Cart Badge Disappeared
    await expect(
        page.locator(".shopping_cart_badge")
    ).toHaveCount(0);
});