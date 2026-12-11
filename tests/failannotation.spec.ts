import {test} from '@playwright/test'

test("Sample1",async({page})=>{
    await page.goto("https://www.amazon.in/")
})
test("Sample222",async({page})=>{
    await page.goto("https://www.amazon.in/")
    console.log("title executed");
    
})
test.fail("Sample",async({page})=>{
    await page.goto("wweererer")
})
