// import {test} from "@playwright/test"
// test("standared dropdown", async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
// await page.waitForTimeout(2000)
// //Selecting by value
// await page.locator("#country_code").selectOption({value:'+92'})
// await page.waitForTimeout(3000)
// //Selecting by label
// await page.locator("#country_code").selectOption({label:'+44'})
// await page.waitForTimeout(3000)
// //select by index value
// await page.locator("#country_code").selectOption({index:0})
// await page.waitForTimeout(3000)
// // To fetch the options
// let options = await page.locator("#country_code").allInnerTexts()
// console.log(options);
// // To fetch the selected option
// let selectValue= await page.locator("#country_code").inputValue()
// console.log(selectValue);
// // To fetch the visible text
// let selectedText= await page.locator("#country_code").textContent()
// console.log(selectedText);
// })
// test.only("MultiSelectDropdown", async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
// await page.waitForTimeout(3000)
// //Selecting by value
// await page.locator("#select-multiple-native").selectOption([
//     {value:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"},
//     {value:"Mens Casual Premium Slim Fit T-Shirts "},
//     {value:"Mens Cotton Jacket"}])
// await page.waitForTimeout(3000)
// //Select by label
// await page.locator("#select-multiple-native").selectOption([
// {label:"MBJ Women's Solid Sh..."},
// {label:"Opna Women's Short S..."},
// {label:"DANVOUY Womens T Shi..."}])
// await page.waitForTimeout(3000)
// })
/////////////////////////////////////////////////////////////////////////////////
import {test} from "@playwright/test"
test("drop down exercises", async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByPlaceholder("Username").fill("Admin")
await page.getByPlaceholder("Password").fill("admin123")
await page.locator('//button[@type="submit"]').click()
})
test("Handling Custom dropdown", async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList")
// Click the custom dropdown
await page.locator("//div[@class='oxd-select-text-input']").first().click()
await page.getByText("Full-Time Contract", {exact:true}).click()
await page.locator('//label[normalize-space()="Include"]/following::div[@class="oxd-select-text-input"][1]').click()
await page.getByText("Current Employees Only").click()
await page.locator('//label[normalize-space()="Job Title"]/following::div[@class="oxd-select-text-input"][1]').click()
await page.getByText("Automaton Tester").click()
await page.locator('//label[normalize-space()="Sub Unit"]/following::div[@class="oxd-select-text-input"][1]').click()
await page.getByText("Technical Support").click()
})
test.only("Handling Custom dropdown 1",async({page})=>{
await page.goto("https://www.saucedemo.com/")  
await page.getByPlaceholder("Username").fill("standard_user")
await page.getByPlaceholder("Password").fill("secret_sauce")
await page.locator('//input[@type="submit"]').click()
await page.locator('//select[@class="product_sort_container"]').selectOption({value:"hilo"})

})