import {test} from "@playwright/test"
test("practice exercises", async({page})=>{
test.slow()
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.fill('input#username', "student")
await page.type('input#password', "Password123")
await page.click('//button[text()="Submit"]')
let url=await page.url()
if (url==="https://practicetestautomation.com/logged-in-successfully/"){
console.log("Login successfully");
await page.waitForTimeout(5000)
await page.click('//a[text()="Log out"]')
}
else{
console.log("Login failed");
}
})