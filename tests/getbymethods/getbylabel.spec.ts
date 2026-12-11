// import {test} from "@playwright/test"
// test ("getbylabel method example2", async({page})=>{
// await page.goto("https://demowebshop.tricentis.com/")
// await page.locator('//a[text()="Log in"]').click()
// await page.getByLabel("Email:",{exact:true}).fill("admin@gmail.com")
// await page.getByLabel("Password:").fill("admin@123")
// await page.locator('//input[@value="Log in"]').click()
// let text=await page.locator('//div[@class="validation-summary-errors"]').textContent()
// console.log(text);
// })
import {test} from "@playwright/test"
test("getbylabel method example1", async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator('//input[@type="text"]').fill('testuser')
await page.locator('//input[@type="password"]').fill("testuser@123")

})
