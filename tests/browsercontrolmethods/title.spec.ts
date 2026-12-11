import {test} from '@playwright/test';
test("title",async({page})=>{
     await page.goto("https://www.instagram.com/")
     let title=await page.title()
     console.log(title);
})