import {test} from "@playwright/test"
test("xpath by last function", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator('(//input[@value="Add to cart"])[last()]').click()
await page.waitForTimeout(2000)
let url= await page.url()
console.log(url);
if (url==="https://demowebshop.tricentis.com/simple-computer"){
console.log("last product page is visible");
}
else{
console.log("last product page is not visible");
}
})