import { test, expect } from "@playwright/test"
test("single frame", async({page})=>{
await page.goto("https://demo.automationtesting.in/Frames.html")
// approach 1
// let iframe = page.frame({url:"https://demo.automationtesting.in/SingleFrame.html"})
// await iframe!.locator('//input[@type="text"]').first().fill("hello")
// approach 2
let iframe1 = page.frameLocator("#singleframe")
await iframe1!.locator('//input[@type="text"]').first().fill("mark")
// approach 3
let iframe2 = page.locator("[src='SingleFrame.html']").contentFrame()
await iframe2!.locator('//input[@type="text"]').first().fill("thomas")
await page.waitForTimeout(3000)
})


