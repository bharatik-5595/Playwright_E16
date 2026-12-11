import {test} from "@playwright/test"
import LoginPage from "../../Pages/OrangeHRM.spec.ts"
test("LoginTestCasePOM", async({page})=>{
    // creating object of pom class
    let loginPage = new LoginPage(page)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await loginPage.username.fill("Admin")
    await page.waitForTimeout(2000)
    await loginPage.password.fill("admin123")
    await page.waitForTimeout(2000)
    await loginPage.loginButton.click()
    await page.waitForTimeout(2000)
})
test.only("Logintest+pommethod", async({page})=>{
   // creating object of pom class
   let loginPage = new LoginPage(page)
   await loginPage.loginMethod("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", "Admin", "admin123")
})