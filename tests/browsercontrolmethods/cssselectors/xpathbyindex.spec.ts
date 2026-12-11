import{test} from "@playwright/test"
test("xpath by index",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('(//input[@type="radio"])[3]').click() 
})