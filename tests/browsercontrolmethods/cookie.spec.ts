import {test} from "@playwright/test"
test("cookie",async({browser})=>{
let context=await browser.newContext();
let page= await context.newPage();
console.log(await context.cookies());
await page.goto("https://www.instagram.com/");
let cook=await context.cookies();
console.log(cook);
})
// import { test } from "@playwright/test";
// test("cookie", async ({ browser }) => {
//   let context = await browser.newContext();
//   let page = await context.newPage();
//   await page.goto("https://www.python.org/downloads/");
//   await context.addCookies([
//     {
//       name: "userType",
//       value: "premium",
//       domain: "python.org",
//       path: "/"
//     }
//   ]);
//   let cookies = await context.cookies();
//   console.log(cookies);
// });
// import { test } from "@playwright/test";
// test("cookie", async ({ browser }) => {
//   const context = await browser.newContext();
//   await context.addCookies([{
//     name: "usertype",
//     value: "premium",
//     domain: "instagram.com",
//     path: "/"
//   }]);
//   const page = await context.newPage();
//   await page.goto("https://www.instagram.com/");
//   const cookies = await context.cookies();
//   console.log(cookies);
// });
