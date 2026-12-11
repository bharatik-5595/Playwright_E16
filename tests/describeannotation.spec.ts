import {test} from '@playwright/test';
test.describe("Login Module", async()=>{
    test("Valid cred", async({page})=>{
        await page.goto("https://www.amazon.in/")
    })
test.fail("Invalid cred",async({page})=>{
    await page.goto("wesdtrfygvhb")
})
});