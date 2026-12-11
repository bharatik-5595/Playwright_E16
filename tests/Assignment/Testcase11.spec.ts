import {test} from "@playwright/test"
test("wait for navigation", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.fill("#user-name", "standard_user")
await page.fill("#password", "secret_sauce")
await Promise.all([
    page.waitForNavigation(),
    page.locator("#login-button").click()
])
})
test("wait for Load State", async({page})=>{
await page.goto("https://www.saucedemo.com/")
// await page.waitForLoadState("load")
// await page.waitForLoadState("domcontentloaded")
await page.waitForLoadState("networkidle")
console.log("Page fully loaded");
})
test("wait for Event", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.fill("textarea#writeArea", "I am studying playwright")
let [downloadFile] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("button#downloadButton").click()
])
console.log(await downloadFile.path());
console.log("File downlaoded successfully");
})
test("wait for Function", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.waitForFunction(()=>{
       return document.readyState=="complete"
    // return document.readyState=="interactive"
    // return document.readyState=="loading"
})
await page.locator("input#twotabsearchtextbox").fill("Mobiles")
})
test.only("wait for Function 1", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.waitForFunction(()=>{
     return document.readyState == "complete"
})
await page.locator("input#user-name").fill("standard_user")
await page.locator("input#password").fill("secret_sauce")
await page.locator("input#login-button").click()
})
