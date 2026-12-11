import {test} from "@playwright/test"
test("close", async({browser})=>{
let context=await browser.newContext();
let page=await context.newPage();
await page.goto("https://www.instagram.com/")
await browser.close();
})
// import {test} from "@playwright/test"
// test("close", async({browser})=>{
// let context=await browser.newContext()
// let page=await context.newPage()
// await page.goto("https://www.google.com/")
// let date=new Date().getTime()
// await page.waitForTimeout(2000);
// await page.screenshot({path:`Screenshot/google_${date}.png`})
// await browser.close()
// })
// import { test } from "@playwright/test";
// test("close", async ({ browser }) => {
//     let context = await browser.newContext();
//     let page = await context.newPage();
//     // Google
//     await page.goto("https://www.google.com/");
//     let date1 = new Date().getTime();
//     await page.waitForTimeout(2000);
//     await page.screenshot({
//         path: `Screenshot/google_${date1}.png`
//     });
//     // Facebook
//     await page.goto("https://www.facebook.com/");
//     let date2 = new Date().getTime();
//     await page.waitForTimeout(2000);
//     await page.screenshot({
//         path: `Screenshot/facebook_${date2}.png`
//     });
//     await browser.close();
// });