import {test} from "@playwright/test"
test("get attribute method", async({page})=>{
await page.goto("https://www.instagram.com/")
let value=await page.locator("#_R_ojadeslcldcpbn6b5ipamH1_").getAttribute("aria-invalid")
console.log(value);
})