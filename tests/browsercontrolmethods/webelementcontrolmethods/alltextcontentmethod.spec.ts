import {test} from  "@playwright/test"
test("all test content", async({browser})=>{
let context= await browser.newContext()
let page=await context.newPage()
await page.goto("https://demowebshop.tricentis.com/")
let text=await page.locator('//h2[@class="product-title"]').allTextContents()
// console.log(text);
// for(let i=0; i<text.length;i++)
// console.log(text[i]);
for (let arr of text)
console.log(arr);
})