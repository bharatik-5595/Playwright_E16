import{test} from '@playwright/test';
test("lastfailedtest",async ({page})=>{
    await page.goto("abcgefgh")
    console.log("fail");
})