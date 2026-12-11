import {test} from  "@playwright/test"
test ("getby testid method", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByTestId("username").fill("standard_user")
await page.getByTestId("password").fill("secret_sauce")
await page.getByTestId("login-button").click()
let url=await page.url()
if (url==="https://www.saucedemo.com/inventory.html"){
console.log("Product page is visible");
}
else {
console.log("Product page is not visible");
}
})