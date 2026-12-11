import{test} from "@playwright/test"
test("positions", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let radios=await page.locator('(//input[@type="radio"])[position()>1]').all()
await page.waitForTimeout(1500)
for(let rad of radios){
await rad.click()
await page.waitForTimeout(1500)
}
})