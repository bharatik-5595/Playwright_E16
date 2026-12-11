import {expect, test} from "@playwright/test"
test("Auto retrying Assertions", async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page/")
// tohave URL() only exact match not partial match
await expect(page).toHaveURL("https://en.wikipedia.org/wiki/Main_Page")
// tohave title() only exact match not partial match
await expect(page).toHaveTitle("Wikipedia, the free encyclopedia",{timeout:2000})
// tobeVisible
let textfield=page.locator("[name='search']").first()
expect(textfield).toBeVisible()
// tohaveValue()-->Accepts an argument representing the expected value present in the input field
await textfield.fill("mobiles")
await expect(textfield).toHaveValue("mobiles")
// tohaveScreenshot --checks whether the actual screenshot watches the expected screenshot
await expect(page).toHaveScreenshot("ss.png")
})
test("Non-retying assertions", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
// toBe() --only exact match, no partial match(case sensitive, spaces also matter)
let title= await page.title()
expect(title).toBe("DemoApps | Qspiders | Text Box")
let url= page.url()
expect(url).toBe("https://demoapps.qspiders.com/ui?scenario=1")
let text = await page.locator('//h1[text()="Register"]').textContent()
expect(text).toBe("Register")
// toMatch() partial match using a regular expression -->passes if "demoapps" appear anuwhere in the url
expect(url).toMatch("demoapps")
// toContain() Checks if the expected text is present in the actual text, it passes if "demoapps" appears anuwhere in the url
expect(url).toContain("demoapps")
// tobeGreaterThan --Checks if the actual number is greater than expected number, passes if number is greater than 10
let links = await page.locator("a").count()
expect(links).toBeGreaterThan(10)
// tobeTruthy--> Checks if the actual number is truthy(not empty, null, undefined, false, 0)
let status= "hii"
expect(status).toBeTruthy()
// tobeundefined
let name="pooja"
expect(name).toBeUndefined()
})
test('Negating Assertions', async ({ page }) => {

  await page.goto('https://demoapps.qspiders.com/ui?scenario=1');

  await expect(page).not.toHaveURL('https://google.com');

  const title = await page.title();

  expect(title).not.toBe('DemoApps | Qspiders | Text Box');
});
test("Soft Assertions", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await expect.soft(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1")
let tf = page.getByPlaceholder("Enter your name", {exact:true})
await expect.soft(tf).toBeVisible({timeout:5000})
})
test("example of custom assertion messages", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await expect(page, 'page title is incorrect, Expected titile should be Example Domain').toHaveTitle
let tf = page.getByPlaceholder("Enter your name", {exact:true})
await expect.soft(tf).toBeVisible({timeout:5000})
let url= page.url()
expect(url, 'url does not match the expected value').toBe("https://example.com")
})
