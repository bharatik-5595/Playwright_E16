import {test} from "@playwright/test"
test("test plan example", async({browser})=>{
let context=await browser.newContext()
let page=await context.newPage()
await page.goto("https://demoqa.com/")
await page.locator('//h5[text()="Elements"]').click()
await page.locator('//span[text()="Text Box"]').click()
await page.getByPlaceholder("Full Name").fill("admin")
await page.getByPlaceholder("name@example.com").fill("admin@gmail.com")
await page.getByPlaceholder("Current Address").fill("1111,Bangalore")
await page.locator('//label[text()="Permanent Address"]/ancestor::div[@class="mt-2 row"]/descendant::textarea[@id="permanentAddress"]').fill("1111,Banglore")
await page.locator('//button[text()="Submit"]').click()
// let visibleName=await page.locator('//p[@id="name"]').textContent()
// console.log(visibleName);
// let visibleEmail=await page.locator('//p[@id="email"]').textContent()
// console.log(visibleEmail);
// let visibleCurrentAddress=await page.locator('//p[@id="currentAddress"]').textContent()
// console.log(visibleCurrentAddress);
// let visiblePermanentAddress=await page.locator('//p[@id="permanentAddress"]').textContent()
// console.log(visiblePermanentAddress);
})