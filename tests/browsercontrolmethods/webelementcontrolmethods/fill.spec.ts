import {test} from "@playwright/test"
test("fill element method", async({page})=>{
await page.goto("https://crm.csaconnect.net/")
await page.waitForTimeout(5000)
await page.getByPlaceholder("Username").first().fill("Sample")
await page.waitForTimeout(5000)
})

// import { test } from "@playwright/test";
// test("fill element method", async ({ page }) => {
//   await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
//   await page.fill('//input[@type="text" and @id="name"]', "Admin");
//   await page.waitForTimeout(5000);
// });
