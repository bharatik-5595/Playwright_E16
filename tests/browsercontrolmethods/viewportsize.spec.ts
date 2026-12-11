import {test} from '@playwright/test';
test("viewportsize",async({page})=>{
    await page.goto("https://www.lenskart.com/")
    let size=await page.viewportSize();
    console.log(size);
})
// import { test } from '@playwright/test';
// test("viewportsize", async ({ page }) => {
//     await page.goto("https://example.com");
//     let size = page.viewportSize();
//     console.log(size);
// });
// import { test } from '@playwright/test';
// test("viewportsize", async ({ browser }) => {
//     const context = await browser.newContext({
//         viewport: { width: 375, height: 667 }
//     });
//     const page = await context.newPage();
//     await page.goto("https://www.facebook.com/");
//     const size = page.viewportSize();
//     console.log(size);
// });