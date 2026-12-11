import {test, expect} from  "@playwright/test"
test.beforeEach(async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.fill('input[name="username"]', "Admin")
await page.fill('input[name="password"]', "admin123")
await page.click('button[type="submit"]')
})
test.afterEach(async({page})=>{
await page.locator("//p[text()='John DoeKumar']").click()
await page.click('//a[text()="Logout"]')
})
//-----------------------Test case 1
test("Verify Dashboard Page", async({page})=>{
//Login
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
//Click on PIM
await page.click('//span[text()="PIM"]')
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList")
//Press Add Button
await page.click('button[class="oxd-button oxd-button--medium oxd-button--secondary"]')
//Add Employee Details
await page.fill('input[name="firstName"]', "Anand")
await page.fill('input[name="middleName"]', "Kumar")
await page.fill('input[name="lastName"]', "Singh")
await page.locator("[class='oxd-input oxd-input--active']").nth(1).fill("2001");
// Click on Save Button
await page.click("[type='submit']")
// Verify employee creation
await expect(page.locator(".oxd-toast-content")).toBeVisible();
await expect(page.locator(".oxd-toast-content")).toContainText("Successfully Saved");
})