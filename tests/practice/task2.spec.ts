// import {test} from "@playwright/test"
// test("practice exercises", async({browser})=>{
// let context=await browser.newContext()
// let page=await context.newPage()
// await page.goto("https://www.saucedemo.com/")
// await page.locator('input[placeholder="Username"]').fill("standard_user")
// await page.locator('input[placeholder="Password"]').fill("secret_sauce")
// await page.locator('input[id="login-button"]').click()
// let url=await page.url()
// if (url==="https://www.saucedemo.com/inventory.html"){
// await page.locator('//div[.="Test.allTheThings() T-Shirt (Red)"]').click()
// await page.locator('//button[.="Add to cart"]').click()
// await page.locator('//a[@role="button" and @aria-label="Cart, empty"]').click()
// url=await page.url()
// if(url==="https://www.saucedemo.com/cart.html")
// console.log("Successfully navigated to cart page!");
// }
// })
import { test } from "@playwright/test";
test("practice exercises", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box");
  await page.locator('input[type="text"]').fill("Mark");
  await page.locator('input[type="email"]').fill("thomas@gmail.com");
  await page.locator('[placeholder="Current Address"]').fill("New Oceans 1234")
});
