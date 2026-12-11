import {test} from "@playwright/test"
test("practice exercises1", async({page})=>{
await page.goto("https://www.myntra.com/")
await page.getByPlaceholder("Search for products, brands and more").fill("Shoes")
await page.waitForTimeout(2000)
await page.keyboard.press("Enter")
await page.locator('//label[text()="90% and above"]').click()
let text=await page.locator('//h4[@class="product-product"]').allTextContents()
for (let ele of text){
console.log(ele);
}
let count=await page.locator('//span[@class="title-count"]').textContent()
console.log("The total product count is -->"+count);
await page.locator('//span[text()="CLEAR ALL"]').click()
await page.waitForTimeout(3000)
await page.screenshot({path:"Screenshot/myntra.png"})
})