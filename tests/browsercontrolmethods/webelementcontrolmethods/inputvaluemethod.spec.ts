import {test} from "@playwright/test"
test("input value method", async({page})=>{
await page.goto("https://www.instagram.com/accounts/login/?hl=en")
await page.getByLabel("Mobile number, username or email").fill("Admin")
let variable=await page.getByLabel("Mobile number, username or email").inputValue()
console.log(variable);
await page.locator('//input[@name="pass"]').fill("Admin@123")
let variable1=await page.locator('//input[@name="pass"]').inputValue()
console.log(variable1);
})