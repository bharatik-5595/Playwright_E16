import {test, expect} from "@playwright/test"
import fs from 'fs'
// let jsonpath = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/TestData/Singledata.json"
// let jsonpath = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/TestData/MutipleData.json"
let jsonpath = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/TestData/ValidandInvalidData.json"
let data = JSON.parse(fs.readFileSync(jsonpath,'utf-8'))
// test("single dat",async()=>{
//     console.log(data.url);
//     console.log(data.username);
//     console.log(data.password);
// })
// test.only("Sauce Demo Login with Single data", async({page})=>{
// await page.goto(data.url)
// await page.fill("#user-name", data.username)
// await page.waitForTimeout(2000)
// await page.fill("#password", data.password)
// await page.waitForTimeout(2000)
// await page.click("#login-button")
// await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
// await page.waitForTimeout(2000)
// })
// test.describe("multiple data", () => {
//   for (let d of data) {
//     test(`multiple data - ${d.username}`, async ({ page }) => {
//       console.log(d.url);
//       console.log(d.username);
//       console.log(d.password);
//     });
//   }
// })
// test.describe("saucedemo login with multiple data", () =>{
//     for (let{url, username, password} of data){
//     test(`Login with ${username}`, async({page})=>{
//         await page.goto(url)
//         // Login form
//         await page.locator("#user-name").fill(username)
//         await page.waitForTimeout(2000)
//         await page.locator("#password").fill(password)
//         await page.waitForTimeout(2000)
//         await page.locator("#login-button").click()
//         await page.waitForTimeout(2000)
//         await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
//     })
//     }
// })
test.describe("saucedemo with valid and invalid data", ()=>{
// ----- Valid Data
for (let {url, username, password} of data.valid){
    test(`valid login - ${username}`, async({page})=>{
        await page.goto(url)
        await page.locator("#user-name").fill(username)
        await page.waitForTimeout(2000)
        await page.locator("#password").fill(password)
        await page.waitForTimeout(2000)
        await page.locator("#login-button").click()
        await page.waitForTimeout(2000)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })
}
// -------------- Invalid Data
for (let {url, username, password} of data.invalid){
    test(`Invalid login - ${username}`, async({page})=>{
        await page.goto(url)
        await page.locator("#user-name").fill(username)
        await page.waitForTimeout(2000)
        await page.locator("#password").fill(password)
        await page.waitForTimeout(2000)
        await page.locator("#login-button").click()
        await page.waitForTimeout(2000)   
})
}
})