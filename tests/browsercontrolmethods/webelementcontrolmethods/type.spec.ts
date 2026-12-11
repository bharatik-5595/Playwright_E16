import {test} from "@playwright/test"
test("type method", async ({page})=>{
await page.goto("https://crm.csaconnect.net/")
// await page.locator('//input[@name="username" and @value="admin"]').type("Sample")
await page.type('//input[@name="username" and @value="admin"]',"Sample")
})