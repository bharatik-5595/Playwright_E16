import {test} from "@playwright/test"
test("Test Case 4", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('//input[@type="button"]/ancestor::div[@class="master-wrapper-page"]').click()
})