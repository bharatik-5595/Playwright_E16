import {test} from "@playwright/test"
import LoginPage from "../../Pages/SwagLabs.spec.ts"
test("LoginTestCasePOM", async({page})=>{
    // creating object of pom class
    let loginPage = new LoginPage(page)
    await page.goto("https://www.saucedemo.com/")
    await loginPage.username.fill("standard_user")
    await page.waitForTimeout(2000)
    await loginPage.password.fill("secret_sauce")
    await page.waitForTimeout(2000)
    await loginPage.loginButton.click()
    await page.waitForTimeout(2000)
})
test.only("Logintest+pommethod", async({page})=>{
   // creating object of pom class
   let loginPage = new LoginPage(page)
   await loginPage.loginMethod("https://www.saucedemo.com/", "standard_user", "secret_sauce")
})