import {test} from "@playwright/test"
test("screenshot", async({page})=>{
await page.goto("https://www.flipkart.com/")
let date=new Date().getTime()
await page.waitForTimeout(2000);
await page.screenshot({path:`Screenshot/flipkart_${date}.png`})
})
// import{test} from "@playwright/test"
// test("screenshot", async({page})=>{
//     await page.goto("https://www.facebook.com/")
//     let date=new Date().getTime()
//     await page.waitForTimeout(2000)
//     await page.screenshot({path:`Screenshot/facebook_${date}.png`})
//     fullPage: true
// })
// import { test, chromium } from "@playwright/test";
// test("screenshot", async ({ browserName }) => {
//     let browser = await chromium.launch();
//     let context = await browser.newContext();
//     let page = await context.newPage();
//     await page.goto("https://www.google.com/");
//     let date = new Date().getTime();
//     await page.waitForTimeout(2000);
//     await page.screenshot({path: `Screenshot/google_${date}.png`});
//     console.log(browserName);
//     await browser.close();
// });