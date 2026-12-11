import {test} from "@playwright/test"
import LoginPage from "../Pages/LoginPage.spec"
import data from "../TestData/testData/LoginTestData.json"
test("LoginTestCasePOM", async({page})=>{
    // creating object of pom class
    let loginPage = new LoginPage(page)
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await loginPage.username.fill("student")
    await page.waitForTimeout(2000)
    await loginPage.password.fill("Password123")
    await page.waitForTimeout(2000)
    await loginPage.loginButton.click()
    await page.waitForTimeout(2000)
})
test("Logintest+pommethod", async({page})=>{
   // creating object of pom class
   let loginPage = new LoginPage(page)
   await loginPage.loginMethod("https://practicetestautomation.com/practice-test-login/", "student", "Password@123")
})
test("Pom+ddt login", async({page})=>{
   // creating object of pom class
   let loginPage = new LoginPage(page)
   let url = data.url
   let username = data.username
   let password = data.password
   await page.goto(url)
   await loginPage.username.fill(username)
   await loginPage.password.fill(password)
   await loginPage.loginButton.click()
})
test.only("LoginTestCase+ddt+PomMethods", async({page})=>{
       // creating object of pom class
       let loginPage = new LoginPage(page)
       let url = data.url
       let username = data.username
       let password = data.password
    await loginPage.loginMethod(url,username, password)
})