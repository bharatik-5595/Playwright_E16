// import {test} from "@playwright/test"
// test("getby text method", async({browser})=>{
// let context =await browser.newContext()
// let page= await context.newPage()
// await page.goto("https://demowebshop.tricentis.com/")
// await page.getByText("Build your own cheap computer").click()
// let url=await page.url()
// if(url==="https://demowebshop.tricentis.com/build-your-cheap-own-computer"){
// console.log("Product page is visible");
// }
// else{
// console.log("Product page is not visible");
// }
// }) 
import {test} from "@playwright/test"
test("getbytext method example 1", async({browser})=>{
let context= await browser.newContext()
let page= await context.newPage()
await page.goto("https://www.amazon.in/")
await page.locator('//input[@id="twotabsearchtextbox"]').fill("Mobiles")
await page.locator('//input[@id="nav-search-submit-button"]').click()
await page.getByText('Motorola G57 Power 5G (Fluidity, 8GB RAM, 128GB Storage)| Snapdragon 6s Gen 4 Processor | 6.72" FHD+ Display | 50MP LYT-600 + 8MP Ultrawide | 8MP Selfie Camera | 7000mAh Battery, 33W TurboPower | IP64').click()
await page.waitForTimeout(4000)
})