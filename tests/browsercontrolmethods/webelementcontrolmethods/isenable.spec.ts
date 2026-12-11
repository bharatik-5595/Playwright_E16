import {test} from "@playwright/test"
test("isenambled", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('//input[@value="Add to cart"]').nth(2).waitFor()
let val= await page.locator('//input[@value="Add to cart"]').nth(2).isEnabled()
console.log(val);
})

// import {test} from "@playwright/test"
// test("isenabled", async({page})=>{
// await page.goto("https://shoppersstack.com/")
// await page.locator('//button[text()="add to cart"]').nth(2).waitFor()
// let val= await page.locator('//button[text()="add to cart"]').nth(2).isDisabled()
// console.log(val);
// })