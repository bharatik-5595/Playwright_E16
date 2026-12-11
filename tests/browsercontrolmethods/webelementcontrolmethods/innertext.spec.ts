import {test} from "@playwright/test"
test("innertext method", async({page})=>{
await page.goto('https://demowebshop.tricentis.com/')  
let text=await page.locator('//h2[@class="topic-html-content-header"]').innerText()
console.log(text);
})