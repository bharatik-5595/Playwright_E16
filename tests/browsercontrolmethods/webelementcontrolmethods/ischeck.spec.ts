import {test} from "@playwright/test"
test ("is check method", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let ref1=await page.locator('#pollanswers-2').isChecked()
console.log((ref1));
await page.locator('#pollanswers-2').check()
let ref2=await page.locator('#pollanswers-2').isChecked()
console.log((ref2));
})