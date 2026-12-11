import {test} from '@playwright/test';
test("url",async({page})=>{
     await page.goto("https://www.flipkart.com/")
     let url=await page.url();
     console.log(url); 
})