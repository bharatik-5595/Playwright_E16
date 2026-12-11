import {test, expect} from "@playwright/test"
import fs from 'fs'
let jsonpath = "C:/Users/Deepika Katyal/OneDrive/Desktop/Playwright/TestData/Singledata.json"
let data = JSON.parse(fs.readFileSync(jsonpath,'utf-8'))
test("single data", async()=>{
     console.log(data.url);
     console.log(data.username);
     console.log(data.password);   
})
test.only("opensource-demo Login with Single data", async({page})=>{
await page.goto(data.url)
await page.fill('//input[@name="username" and @placeholder="Username"]', data.username)
await page.waitForTimeout(2000)
await page.fill('//input[@name="password" and @placeholder="Password"]', data.password)
await page.waitForTimeout(2000)
await page.click('//button[@type="submit"]')
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
await page.waitForTimeout(2000)
})
