import {test} from "@playwright/test"
test("practics",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.waitForTimeout(3000)
await page.locator("https://demowebshop.tricentis.com/")  
await page.locator('//input[@type="submit"]/preceding-sibling::input[@type="text"]').fill("Computers")
await page.locator('//a[text()="Build your own expensive computer"]/ancestor::div[@class="details"]/descendant::input[@type="button"]').click()
await page.waitForTimeout(3000)
let url=await page.url()
if(url==="https://demowebshop.tricentis.com/build-your-own-expensive-computer-2"){
console.log("Product page is visible successfully");
}
else{
console.log("Product page is not visible successfully");
}
await page.waitForTimeout(3000)
// await page.locator('//input[@class="qty-input valid" and @id="addtocart_74_EnteredQuantity"]').fill("10")
await page.locator('//input[@type="button" and @id="add-to-cart-button-74"]').click()
await page.locator('//span[text()="Shopping cart"]').click()
let price= await page.locator('//span[normalize-space(text())="Shipping:"]/../../..//strong[.="1815.00"]').textContent()
console.log(price);
await page.locator('//input[@type="checkbox" and @name="termsofservice"]').click()
await page.locator('//button[@type="submit"]').click()
})