import {test} from "@playwright/test"
// test("keyboard actions", async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
//using keyboard type()
// await page.locator("#name").click()
// await page.keyboard.type("pooja")
// await page.waitForTimeout(3000)
//using with locator
// await page.locator("#name").type("hello")
// await page.waitForTimeout(3000)
//insert text ()
// await page.locator("#name").click()
// await page.keyboard.insertText("pooja")
// await page.waitForTimeout(2000)
//press---It presses the key as well as releases the key
// await page.keyboard.press("Tab")
// await page.keyboard.type("pooja@gmail.com")
// await page.waitForTimeout(2000)
// await page.keyboard.press("Control+A")
// await page.waitForTimeout(2000)
// await page.keyboard.press("Control+C")
// await page.waitForTimeout(2000)
// await page.keyboard.press("Control+V")
// await page.waitForTimeout(2000)
// using down() and up()
// await page.locator("#name").click()
// await page.keyboard.type("hello")
// await page.waitForTimeout(3000)
// await page.keyboard.down("Space")
// await page.keyboard.up("Space")
// await page.keyboard.down("W")
// await page.keyboard.up("W")
// await page.waitForTimeout(3000)
test("keyboard scrolling", async({page})=>{
await page.goto("https://www.amazon.in/") 
await page.waitForTimeout(3000)
await page.keyboard.press("ArrowDown")
await page.waitForTimeout(3000)
await page.keyboard.press("ArrowUp")
await page.waitForTimeout(3000)
// scrolling down
for (let i=1; i<=15; i++){
await page.keyboard.press("ArrowDown")
}
// scrolling up
for (let j=1; j<=15; j++){
await page.keyboard.press("ArrowUp")
}
await page.waitForTimeout(3000)
})
test("keyboard actions", async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator('//input[@name="email"]').fill("Bharati")
await page.keyboard.press("Control+A");
await page.keyboard.press("Control+C");
await page.keyboard.press("Tab"); // move to password field
await page.keyboard.press("Control+V");
await page.waitForTimeout(3000);
})
test("scrolling actions", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.waitForTimeout(3000);
await page.locator('//a[text()="Facebook"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(3000);
})
test("drop down actions", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
await page.locator('//select[@id="country_code"]').click()
await page.waitForTimeout(3000)
for (let i=0; i<3; i++){
await page.keyboard.press("ArrowDown")
}
await page.waitForTimeout(3000)
})
test.only("drop down actions 1", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
await page.locator('//select[@id="select3"]').click()
await page.waitForTimeout(3000)
for (let i=0; i<7; i++){
await page.keyboard.press("ArrowDown")
}
await page.waitForTimeout(3000)
await page.locator('//select[@id="select5"]').click()
await page.waitForTimeout(3000)
for (let i=0; i<10; i++){
await page.keyboard.press("ArrowDown")
}
await page.waitForTimeout(3000)
await page.locator('(//select[@class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"])[3]').click()
await page.waitForTimeout(3000)
for (let i=0; i<10; i++){
await page.keyboard.press("ArrowDown")
}
await page.waitForTimeout(3000)
})


