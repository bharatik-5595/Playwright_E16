import {test,expect} from "@playwright/test"
test("handling windows", async({page})=>{
await page.goto("https://demoqa.com/browser-windows")
// wait for page to open
let newPagePromise = page.waitForEvent("popup")
// click on new tab button
await page.locator("#tabButton").click()
// get the newly opened page
let newPage = await newPagePromise;
// wait for the page to load
await newPage.waitForLoadState()
// verify heading
await expect(newPage.locator("#sampleHeading")).toHaveText("This is a sample page")  
})
test("handling windows 1", async({page})=>{
await page.goto("https://the-internet.herokuapp.com/windows")
// wait for page to open
let newPagePromise = page.waitForEvent("popup")
// click on new tab button
await page.locator('//a[text()="Click Here"]').click()
// get the newly opened page
let newPage = await newPagePromise;
// wait for the page to load
await newPage.waitForLoadState()
// verify heading
await expect(newPage.locator('//h3[text()="New Window"]')).toHaveText("New Window")  
})
test.only("Multiple Windows", async({page,context})=>{
await page.goto("https://demoqa.com/browser-windows") 
let windowPromise = context.waitForEvent('page')
// Click on new window
await page.locator("#windowButton").click()
let windowPage = await windowPromise
let tabPromise = context.waitForEvent('page')
// Click on tab
await page.locator("#tabButton").click()
let tabPage = await tabPromise;
// wait for pages to load
await windowPage.waitForLoadState()
await tabPage.waitForLoadState()
// get all opened pages
let allpages = context.pages()
console.log('total opened window:', allpages.length);
// Verify first new window
await expect(windowPage.locator("#sampleHeading")).toHaveText("This is a sample page")
// Verify the second new tab
await expect(tabPage.locator("#sampleHeading")).toHaveText("This is a sample page")
// switch to first new window
await windowPage.bringToFront()
// switch to second new tab
await tabPage.bringToFront()
})   
