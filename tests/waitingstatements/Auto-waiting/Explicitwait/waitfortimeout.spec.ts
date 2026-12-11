import {test} from "@playwright/test"
test("wait for time out", async ({page})=>{
await page.goto("https://demoqa.com/dynamic-properties")
await page.locator('#visibleAfter').waitFor({timeout:10000})
let value=await page.locator('#visibleAfter').isVisible()
console.log(value);
})