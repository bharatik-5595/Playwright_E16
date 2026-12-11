import {test} from "@playwright/test"
test("amazon auto suggestion", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("input#twotabsearchtextbox").fill("mobile")
await page.locator('//div[@role="row"]').first().waitFor()
let ref=await page.locator('//div[@role="row"]').all()
// console.log(ref);
for (let ele of ref){
    let text=await ele.textContent()
    console.log(text);
}
})