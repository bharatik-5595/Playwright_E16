import { test, expect } from "@playwright/test";
test("practice exercises", async ({ browser}) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.locator('#login-button').click();
    await expect(page).toHaveTitle("Swag Labs");
    await browser.close();
});
test("Textbox and Button Operations", async({page})=>{
await page.goto("https://demoqa.com/text-box")
await page.getByPlaceholder("Full Name").fill("Anand Singh")
await page.getByPlaceholder("name@example.com").fill("Anand.Singh@gmail.com")
await page.getByPlaceholder("Current Address").fill("WZ,123")
await page.locator('//textarea[@id="permanentAddress"]').fill("WZ,123")
await page.locator('//button[text()="Submit"]').click()
})
test.only("Dropdown Handling", async({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.locator("#oldSelectMenu").selectOption({label:'Purple'})
let cars = page.locator("#cars")
await page.locator("#cars").selectOption(["Volvo", "Saab", "Opel", "Audi"])
await page.locator("#cars").selectOption(["Volvo",  "Opel", "Audi"])
await expect(page.locator("#cars")).toHaveValues((["volvo",  "opel", "audi"]))
})