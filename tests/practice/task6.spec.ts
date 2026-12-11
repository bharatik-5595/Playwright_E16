import {test} from "@playwright/test"
test("practice test", async({browser})=>{
let context=await browser.newContext()
let page=await context.newPage()
await page.goto("https://demoqa.com/")
await page.locator('//h5[text()="Elements"]').click()   
await page.locator('//span[text()="Text Box"]').click()
await page.locator('//input[@type="text"]').fill("Bharati Katyal")
await page.locator('//input[@type="email"]').fill("bharati.katyal@gmail.com")
await page.locator('//textarea[@id="currentAddress"]').fill("1111, Down Town")
await page.locator('//textarea[@id="permanentAddress"]').fill("1111, Down Town")
await page.locator('//button[text()="Submit"]').click()
let newAddress=await page.locator('//div[@class="border col-md-12 col-sm-12"]').textContent()
console.log(newAddress);
})