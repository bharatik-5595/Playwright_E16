import {test} from "@playwright/test"
test("xpathbymultipleattribute",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.locator('//input[@type="text" and @id="Wikipedia1_wikipedia-search-input"]').fill ("computer");
await page.locator('//input[@class="wikipedia-search-button" and @type="submit"]').click()
})