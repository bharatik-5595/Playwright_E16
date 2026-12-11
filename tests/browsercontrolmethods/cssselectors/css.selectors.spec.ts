import {test} from "@playwright/test"
test("cssselector",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator('button[class="btn"]').click()
})