// import {test} from "@playwright/test"
// test("getby place holder method", async({page})=>{
// await page.goto("https://www.myntra.com/")  
// await page.getByPlaceholder("Search for products",{exact:false}).fill("Shoes")
// })
// test.only("getby place holder method example2", async({browser})=>{
// let context=await browser.newContext()
// let page=await context.newPage()
// await page.goto("https://demoqa.com/text-box")
// await page.getByPlaceholder("Full Name").fill("Bharati Katyal")
// await page.getByPlaceholder("name@example.com").fill("Bharati.Katyal@gmail.com")
// await page.getByPlaceholder("Current Address").fill("XYZ,1234")
// await page.locator("textarea#permanentAddress").fill("XYZ,1234")
// await page.locator("button#submit").click()
// await page.waitForTimeout(4000)
// })
import {test} from "@playwright/test"
test("getby place holder method", async({page})=>{
await page.goto("https://www.google.com/")  
await page.getByPlaceholder("Ask Google",{exact:true}).fill("Shoes")
})