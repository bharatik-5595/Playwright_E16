// import {test} from "@playwright/test"
// test("practice exercises", async({page})=>{
// await page.goto("https://demowebshop.tricentis.com/")
// await page.locator('//a[text()="Register"]').textContent()
// await page.locator('//a[text()="Register"]').click()
// await page.locator('//input[@id="gender-female"]').check()
// let a=await page.locator('//input[@id="gender-female"]').isChecked()
// console.log(a);
// await page.locator('//input[@id="FirstName"]').fill("Bharati")
// let b=await page.locator('//input[@id="FirstName"]').inputValue()
// console.log(b);
// await page.locator('//input[@id="LastName"]').type("Katyal")
// let c=await page.locator('//input[@id="LastName"]').inputValue()
// console.log(c);
// await page.locator('//input[@id="Email"]').fill("Bharati.Katyal@gmail.com")
// })

// import {test} from "@playwright/test"
// test("practice exercises", async({page})=>{
// await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
// await page.getByPlaceholder("Username").fill("Admin")
// await page.getByPlaceholder("Username").waitFor()
// let ref=await page.getByPlaceholder("Username").inputValue()
// console.log(ref);
// await page.getByPlaceholder("Password").fill("admin123")
// await page.getByPlaceholder("Password").waitFor()
// let ref1=await page.getByPlaceholder("Password").inputValue()
// console.log(ref1);
// let ref2=await page.locator('//button[@type="submit"]').isEnabled()
// console.log(ref2);
// await page.locator('//button[@type="submit"]').click()
// })
// import {test} from "@playwright/test"
// test("practice exercises",async({page})=>{
// await page.goto("https://www.saucedemo.com/")
// let untf=page.getByPlaceholder("Username")
// let editable= await untf.isEditable()
// console.log(editable);
// if (editable){
// await untf.fill("standard_user")
// }
// else{
// console.log("Text field is not editable");
// }
// let lntf=page.getByPlaceholder("Password")
// let editable1=await lntf.isEditable()
// console.log(editable1);
// if (editable1){
// await lntf.fill("secret_sauce")
// }
// else {
// console.log("Text field is not editable");
// }
// let login=page.locator('//input[@id="login-button"]')
// let visible=await login.isVisible()
// console.log(visible);
// if (visible){
// await login.click()
// }
// else{
// console.log("Login is not visible");
// }
// })
import {test} from "@playwright/test"
test("practice exercises", async({page})=>{
await page.goto("https://www.google.com/")
await page.locator('//textarea[@aria-label="Search"]').fill("Playwright")
await page.waitForTimeout(2000);
const suggestions= await page.locator('//span[text()="playwright"]').allTextContents()
console.log(suggestions);
})