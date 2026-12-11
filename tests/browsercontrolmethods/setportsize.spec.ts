// import {test} from '@playwright/test';
// test("setportsize",async({page})=>{
//      console.log(await page.viewportSize());
//     await page.goto("https://www.w3schools.com/")
//     await page.setViewportSize({width:1000, height:500})
//     console.log(await page.viewportSize());
// })

import { test } from '@playwright/test';
test("setViewportSize", async ({ page }) => {
    await page.goto("https://www.lenskart.com/");
    await page.setViewportSize({
        width: 1280,
        height: 720
    });
    console.log(await page.viewportSize());
});

