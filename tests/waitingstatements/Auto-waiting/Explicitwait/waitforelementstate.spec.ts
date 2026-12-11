import {test, expect} from "@playwright/test"
test("Subscribe validation message disappears", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('#newsletter-email').fill("abcdefgh")
await page.locator('#newsletter-subscribe-button').click()
const validationMsg = page.locator('#newsletter-result-block')
await expect(validationMsg).toContainText("Enter valid email")
await validationMsg.waitFor({ state: "hidden", timeout: 10000 });
await page.locator('#newsletter-subscribe-button').click()
})