import {test} from "@playwright/test"
test("practice exercise", async({browser})=>{
let context=await browser.newContext()
let page= await context.newPage()
await page.goto("https://www.myntra.com/")
await page.locator('//a[text()=" ONLINE SHOPPING "]/../..//a[text()="Men"]').click()
await page.locator('//img[@src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2020/7/28/9654b0f9-42a9-4111-a4b7-27b26c5a22d41595935221284-Content-Footwear-Unisex-Sneakers-for-Dancers_.jpg"]').click()
await page.locator('//input[@type="radio" and @value="women,men women"]').click({force:true})
await page.waitForTimeout(2000)
let count=await page.locator('//span[@class="title-count"]').textContent()
console.log("The total count of the product is --> "+count);
})