// import {test} from "@playwright/test"
// test.describe("SauceDemo Login Tests", () =>{
//     test("Valid login with standard_user", async({page})=>{
//         await page.goto("https://www.saucedemo.com/")
//         await page.locator('#user-name').fill("standard_user")
//         await page.locator('#password').fill("secret_sauce")
//         await page.locator('#login-button').click()
//     })
//     test("Login with locked_out_user", async({page})=>{
//     await page.goto("https://www.saucedemo.com/")
//     await page.locator('#user-name').fill("locked_out_user")
//     await page.locator('#password').fill("secret_sauce")
//     await page.locator('#login-button').click()
//     })
//     test.skip("Login with problem_user", async({page})=>{
//     await page.goto("https://www.saucedemo.com/")
//     await page.locator('#user-name').fill("problem_user")
//     await page.locator('#password').fill("secret_sauce")
//     await page.locator('#login-button').click()  
//     })
//     test.fixme("Login with empty username", async({page})=>{
//     await page.goto("https://www.saucedemo.com/")
//     await page.locator('#user-name').fill("performance_glitch_user")
//     await page.locator('#password').fill("secret_sauce")
//     await page.locator('#login-button').click()
//     })
//     test.slow()
//     test("Valid login again - slow execution", async({page})=>{
//     await page.goto("https://www.saucedemo.com/")
//     await page.locator('#user-name').fill("error_user")
//     await page.locator('#password').fill("secret_sauce")
//     await page.locator('#login-button').click()    
//     })
   
// })
import {test} from "@playwright/test"
test("screenshot", async({page})=>{
await page.goto("https://www.amazon.in/")
let date=new Date().getTime()
await page.waitForTimeout(2000)
await page.screenshot({path:`Screenshot/amazon_${date}.png`})
})