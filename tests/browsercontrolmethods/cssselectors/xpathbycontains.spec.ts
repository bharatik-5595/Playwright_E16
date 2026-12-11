import{test} from "@playwright/test"
test("contains method",async({page})=>{
await page.goto("https://www.amazon.in/")
// await page.locator("//a[text()='Mobiles']").click()
await page.locator('//input[@type="text"]').fill("Mobiles")
await page.locator('//input[@type="submit"]').click()
await page.locator('//span[contains(text(),"OnePlus Nord CE6 | 8GB+128GB | Lunar Pearl | Snapdragon 7s Gen 4 | Segment")]').click()
})