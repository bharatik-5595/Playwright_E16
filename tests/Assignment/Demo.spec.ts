import {test, expect} from "@playwright/test"
test("single frame", async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/")
// approach 1
const frame1 = page.frameLocator('frame[src="frame_1.html"]')
await frame1!.locator('input[name="mytext1"]').fill("Deepika")
const frame2 = page.frameLocator('frame[src="frame_2.html"]');
await frame2!.locator('input[name="mytext2"]').fill('Playwright');
const frame3 = page.frameLocator('frame[src="frame_3.html"]')
await frame3!.locator('input[name="mytext3"]').fill("JavaScript")
const frame4 = page.frameLocator('frame[src="frame_4.html"]');
await frame4!.locator('input[name="mytext4"]').fill('TypeScript');
// approach 2
const frame5 = page.frame({url: /frame_1/});
await frame5!.locator('input[name="mytext1"]').fill('Deepika');
const frame6 = page.frame({url: /frame_2/});
await frame6!.locator('input[name="mytext2"]').fill('Playwright');
const frame7 = page.frame({url: /frame_3/});
await frame7!.locator('input[name="mytext3"]').fill('JavaScript');
const frame8 = page.frame({url: /frame_4/});
await frame8!.locator('input[name="mytext4"]').fill('TypeScript');
// approach 3
const frame9 = await page.locator("frame[src='frame_1.html']").contentFrame();
await frame9!.locator("[name='mytext1']").fill("Bharati");
const frame10 = await page.locator("frame[src='frame_2.html']").contentFrame();
await frame10!.locator("[name='mytext2']").fill("Playwright");
const frame11 = await page.locator("frame[src='frame_3.html']").contentFrame();
await frame11!.locator("[name='mytext3']").fill("JavaScript");
const frame12 = await page.locator("frame[src='frame_4.html']").contentFrame();
await frame12!.locator("[name='mytext4']").fill("TypeScript");
})