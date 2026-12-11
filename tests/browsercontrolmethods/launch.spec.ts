import { test,webkit } from "@playwright/test"; 
test("title",async ({browserName})=>{ 
let browser=await webkit.launch(); 
let context=await browser.newContext(); 
let page=await context.newPage(); 
await page.goto("https://www.amazon.in/"); 
console.log(browserName); 
})
// import { test,chromium } from '@playwright/test'; 
// test("title",async ({browserName})=>{ 
// let browser=await chromium.launch(); 
// let context=await browser.newContext(); 
// let page=await context.newPage(); 
// await page.goto("https://www.amazon.in/"); 
// console.log(browserName); 
// })
// import { test, chromium } from "@playwright/test";
// test("title", async () => {
//   let browser = await chromium.launch({
//     headless: false
//   });
//   let context = await browser.newContext();
//   let page = await context.newPage();
//   await page.goto("https://www.facebook.com/");
//   console.log(await page.title());
//   await browser.close();
// });
// import { test, chromium } from "@playwright/test";
// test("title", async () => {
//   let browser = await chromium.launch({
//     headless: false
//   });
//   let context = await browser.newContext();
//   let page = await context.newPage();
//   await page.goto("https://www.facebook.com/");
//   console.log(await page.title());
//   await browser.close();
// });

