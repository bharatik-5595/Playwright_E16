import {test, expect} from "@playwright/test"
test("single frame", async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
// await page.locator("[name='mytext1']").fill("hello")
// approach 1
// let frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
// await frame1!.locator("[name='mytext1']").fill("hello")
// approach 2
let frame2 = page.frameLocator("[src='frame_2.html']")
await frame2!.locator("[name='mytext2']").fill("pooja")
await page.waitForTimeout(3000)
// approach 3
let frame1 = page.locator("[src='frame_1.html']").contentFrame()
await frame1!.locator("[name='mytext1']").fill("hello")
await page.waitForTimeout(3000)
})
test.only("nested frames", async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
let parentframe = page.frameLocator('//frame[@src="frame_3.html"]')
let innerframe = parentframe.frameLocator("//iframe")
let radiobutton = innerframe.locator("(//div[@class='AB7Lab Id5V1'])[2])")
await radiobutton.check();
await page.waitForTimeout(3000);
await expect(radiobutton).toBeChecked()
})