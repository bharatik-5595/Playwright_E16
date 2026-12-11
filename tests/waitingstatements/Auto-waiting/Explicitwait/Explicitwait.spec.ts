import {test, expect} from "@playwright/test"
test("explicitswaits", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator('input#user-name').fill("standard_user")
await page.locator('input#password').fill("secret_sauce")
await page.locator('input#login-button').click()
await expect(page.getByText("Products")).toBeVisible()
})
test("elementwaits", async({page})=>{
await page.goto("https://www.amazon.in/")
let tf=page.locator('input#twotabsearchtextbox')
await tf.waitFor({state:"attached"})
await tf.fill("shoes")
await page.locator('[role="gridcell"]', {hasText: "for woman"}).waitFor({state:"visible",timeout:2000})
let a= await page.locator('[role="gridcell"]').allTextContents()
console.log(a);
})
test("wait for element state", async({page})=>{
// visible state
// await page.locator('[role="gridcell"]', {hasText: "for woman"}).waitFor({state:"visible",timeout:2000})
// hidden state
// await page.locator('[role="gridcell"]', {hasText: "for woman"}).waitFor({state:"hidden",timeout:2000})
// attached
// await page.locator('[role="gridcell"]', {hasText: "for woman"}).waitFor({state:"attached",timeout:2000})
// detached
await page.locator('[role="gridcell"]', {hasText: "for woman"}).waitFor({state:"detached",timeout:2000})
let a= await page.locator('[role="gridcell"]').allTextContents()
console.log(a);
})
test("wait for selector", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.waitForSelector('input#twotabsearchtextbox',{state:"visible"})
await page.locator('input#twotabsearchtextbox').fill("shoes")
await page.locator('[role="gridcell"]', {hasText: "for woman"}).waitFor({state:"visible",timeout:2000})
let a= await page.locator('[role="gridcell"]').allTextContents()
console.log(a); 
})
test("wait for navigation", async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await Promise.all([
        page.waitForNavigation(),
        page.click("#nav-cart-count")
    ]);
});
test("waitforloadstate", async({page})=>{
    await page.goto("https://www.amazon.in/");
    page.click("#nav-cart-count")
    //load
    await page.waitForLoadState("load")
    // await page.waitForLoadState("domcontentloaded")
    // await page.waitForLoadState("networkidle", {timeout:2000})
})
test("Download file", async ({ page }) => {

  await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");

  await page.fill("#writeArea", "I am downloading the file");

  const [downloadFile] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#downloadButton").click()
  ]);

  console.log(await downloadFile.path());
  console.log("File downloaded successfully");
});
test.only("waitforFunction", async({page})=>{
await page.goto("https://www.amazon.in/")
await page.waitForFunction(()=>{
    return document.readyState=='complete'
})
await page.locator("input#twotabsearchtextbox").fill("shoes")
})