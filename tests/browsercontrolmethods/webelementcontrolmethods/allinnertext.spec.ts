import {test} from "@playwright/test"
test("all inner text", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")   
let ref=await page.locator('//h2[@class="product-title"]').allInnerTexts()
// console.log(ref);
for (let ele of ref){
    console.log(ele);
}
})