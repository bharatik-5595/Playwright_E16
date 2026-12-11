import {expect, test} from "@playwright/test"
test("Practice Exercises", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
const links= page.locator("a")
const linkCount = await links.count()
for (let i=0; i < linkCount; i++){
const linkText = await links.nth(i).innerText()
console.log(linkText.trim());
}
})
test("Add To Cart Exercises", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByPlaceholder("Username").fill("standard_user")
await page.getByPlaceholder("Password").fill("secret_sauce")
await page.locator("[id='login-button']").click()
const addToCartButtons = page.locator('button:has-text("Add to cart")');
const count = await addToCartButtons.count()
for (let i=0; i < count; i++){
await addToCartButtons.nth(i).click()
console.log(`Clicked button ${i+1}`);
break;
}
});
test.only("Product Names Exercise", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
const products = page.locator('.product-title a');
const productNames = await products.allTextContents();
console.log('Last 2 Products:');
for (let i = productNames.length - 2; i < productNames.length; i++) {
console.log(productNames[i]);
}
})