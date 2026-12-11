// import {test} from "@playwright/test"
// test("getbyrole method", async({browser})=>{
// let context=await browser.newContext()
// let page=await context.newPage()
// await page.goto("https://demowebshop.tricentis.com/")
// await page.locator('//input[@id="small-searchterms"]').fill("Computers")
// await page.getByRole("button",{name:"Search"}).click()
// })

import {test} from "@playwright/test"
test("practice exercise",async({browser})=>{
let context=await browser.newContext()
let page=await context.newPage()
await page.goto("https://www.instagram.com/")
await page.getByRole("textbox", {name:"Mobile number, username or email"}).fill("Admin")
await page.getByRole("textbox", {name:"Password"}).fill("admin@123")
await page.locator('//div[@class="x1ja2u2z x78zum5 x2lah0s x1n2onr6 xl56j7k x6s0dn4 xozqiw3 x1q0g3np x972fbf x10w94by x1qhh985 x14e42zd x9f619 xtvsq51 xqbgfmv xbe3n85 x7a1id4 x1d9i5bo x1xila8y x1bumbmr xc8cyl1 xti2d7y"]').click()
})
