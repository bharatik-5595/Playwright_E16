import {test, expect} from "@playwright/test"
test("handling windows", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// wait for page to open
let newPagePromise = page.waitForEvent("popup")
// click on new tab button
await page.locator('//a[text()="Facebook"]').click()
// get the newly opened page
let newPage = await newPagePromise;
// wait for the page to load
await newPage.waitForLoadState()
// verify title
console.log(await newPage.title())
console.log(newPage.url);
await expect(newPage).toHaveURL("https://www.facebook.com/nopCommerce")  
})
test.only("multiple windows", async({page, context})=>{
await page.goto("https://demowebshop.tricentis.com/")
let twitterPromise = context.waitForEvent('page')
await page.locator('//a[text()="Twitter"]').click()
let twitterPage = await twitterPromise
await twitterPage.waitForLoadState()
let youtubePromise = context.waitForEvent('page')
await page.locator('//a[text()="YouTube"]').click()
let youtubePage = await youtubePromise
await youtubePage.waitForLoadState()
let allpages = context.pages()
console.log("total pages opened:", allpages.length);
await expect(twitterPage).toHaveURL("https://x.com/nopCommerce")
await expect(youtubePage).toHaveURL("https://www.youtube.com/user/nopCommerce")
await twitterPage.bringToFront()
console.log("Twitter Title:", await twitterPage.title());
await youtubePage.bringToFront()
console.log("YouTube Title:", await youtubePage.title());
})