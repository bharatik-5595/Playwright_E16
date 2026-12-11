import {expect,test} from "@playwright/test"
test("Auto Retrying Assertions practice", async({page})=>{
await page.goto("https://www.saucedemo.com/")
// toHaveURL() Check the page URL
await expect(page).toHaveURL("https://www.saucedemo.com/")
// tobeVisible()
const textfield = page.getByPlaceholder("Username");
await textfield.fill("standard_user");
await expect(textfield).toBeVisible();
// // tobeHidden()
// const textfield1 = await page.locator('//input[@id="password"]')
// await textfield1.fill("secret_sauce")
// await expect(textfield1).toBeHidden()
// tohaveTitle
await expect(page).toHaveTitle("Swag Labs", {timeout:2000})
// toHaveValue()
await textfield.fill("T-Shirt(Red)")
await expect(textfield).toHaveValue("T-Shirt(Red)")
// toHaveText()
const itemname = page.locator('.inventory_item_name').first()
expect(itemname).toHaveText("Sauce Labs Backpack")
})
test("Non-retying assertions practice", async({page})=>{
await page.goto("https://demo.playwright.dev/todomvc/.")
let title=await page.title()
expect(title).toBe("TodoMVC")
let url= page.url()
expect(url).toBe("https://todomvc.com/examples/react-redux/dist/")
expect(url).toMatch("TodoMVC")
expect(url).toContain("https://todomvc.com/")
let links = await page.locator("a").count()
expect(links).toBeGreaterThan(20)
})
test("Negating Assertions", async({page})=>{
await page.goto("https://todomvc.com/")
await expect(page).not.toHaveURL("https://google.com'")
let title=await page.title()
expect(title).not.toBe("TodoMVC")
})
test("practice soft assertions on TodoMVC", async ({ page }) => {
  await page.goto("https://todomvc.com/");
  await expect.soft(page).toHaveTitle(/TodoMVC/);
  await expect.soft(page.getByRole("heading", { name: "todos" }))
    .toBeVisible();
  // The test continues after a soft assertion failure.
  await page.getByPlaceholder("What needs to be done?")
    .fill("Practice soft assertions");
  await page.keyboard.press("Enter");
  await expect.soft(page.getByText("Practice soft assertions"))
    .toBeVisible();
  // Make the test fail if any soft assertion failed.
  expect(test.info().errors).toHaveLength(0);
});

test.only("practice assertions with custom messages", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");

  const heading = page.getByRole("heading", { name: "todos" });

  await expect(
    heading,
    "The TodoMVC heading should be visible"
  ).toBeVisible();

  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("Practice custom messages");
  await input.press("Enter");

  await expect(
    page.getByText("Practice custom messages"),
    "The new todo should appear in the list"
  ).toBeVisible();
});