import {test} from "@playwright/test"
test("practice exercises", async({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.waitForTimeout(2000)
//Selecting by label
await page.locator('//div[@class="css-1dimb5e-singleValue"]').selectOption({label:"Group 1, option 2"})
await page.waitForTimeout(3000)
//Selecting by value
await page.locator("#selectOne").selectOption({value:"Mrs."})
await page.waitForTimeout(3000)
//select by index value
await page.locator('//select[@id="oldSelectMenu"]').selectOption({index:4})
await page.waitForTimeout(3000)
await page.locator('(//div[@class="css-19bb58m"])[1]')
await page.waitForTimeout(3000)
await page.keyboard.press("ArrowDown");
await page.waitForTimeout(3000)
await page.keyboard.press("ArrowUp");
await page.waitForTimeout(3000)
await page.keyboard.press("Enter");
await page.waitForTimeout(3000);
await page.locator("#cars").selectOption([{value:"Volvo"},
{value:"Saab"},
{value:"Opel"},
{value:"Audi"}
])
await page.waitForTimeout(3000);
//delselect the option
await page.locator("#select-mutiple-native").selectOption(["Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"])
await page.locator("#select-mutiple-native").selectOption(["Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"])
await page.waitForTimeout(3000);
//deselect all
await page.locator("#select-mutiple-native").selectOption([])
await page.waitForTimeout(3000);
})
test("custom dropdown", async({page})=>{
await page.goto("https://demoqa.com/select-menu")
await page.locator("#selectone").click()
await page.getByText("Mr.", {exact:true}).click()
await page.waitForTimeout(3000);
})
test("auto suggestions", async({page})=>{
await page.goto("https://www.google.com/")
await page.locator("[name='q']").fill("bang")
let suggestions=await page.locator("[role='option']").all()
for (let suggestion of suggestions){
  let text=await suggestion.textContent()
  if (text?.includes("Bengaluru — City in Karnataka"))
    await suggestion.click()
}
await page.waitForTimeout(3000)
})
test.only('Select and deselect options', async ({ page }) => {

  await page.goto('https://demoqa.com/select-menu');

  const multiSelect = page.locator('#cars');

  // Select multiple options
  await multiSelect.selectOption(['volvo', 'saab', 'audi']);

  await page.waitForTimeout(2000);

  // Deselect Audi by selecting only Volvo and Saab
  await multiSelect.selectOption(['volvo', 'saab']);

  await page.waitForTimeout(2000);
//deselect all
await multiSelect.selectOption([])
await page.waitForTimeout(2000);
});